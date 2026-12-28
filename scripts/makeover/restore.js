// Puts names, role colors, categories and order back the way a backup file has them.
//   node scripts/makeover/restore.js backups/<file>.json            dry run
//   node scripts/makeover/restore.js backups/<file>.json --apply
// Channels deleted since the backup are recreated empty with the same settings (new ID, no messages).
const fs = require("fs");
const { Routes } = require("discord.js");
const { snapshot, makeRest, save } = require("./backup");

const file = process.argv[2];
const APPLY = process.argv.includes("--apply");

async function main() {
	if (!file || file.startsWith("--")) throw new Error("Give the backup file to restore.");
	const rest = makeRest();
	const old = JSON.parse(fs.readFileSync(file, "utf8"));
	const guildId = old.guild.id;
	if (guildId !== process.env.DISCORD_GUILD_ID) throw new Error("That backup is from another server.");
	const now = await snapshot(rest, guildId);
	const run = async (label, action) => { console.log(APPLY ? label : `would ${label}`); return APPLY ? action() : null; };
	if (APPLY) console.log("Backup of the current state:", save(now));

	if (now.guild.name !== old.guild.name) await run(`rename server to ${old.guild.name}`, () => rest.patch(Routes.guild(guildId), { body: { name: old.guild.name } }));
	const live = new Map(now.channels.map((c) => [c.id, c]));
	const idMap = new Map();
	const ordered = [...old.channels].sort((a, b) => (b.type === 4) - (a.type === 4) || a.position - b.position);
	for (const c of ordered) {
		const parent = c.parent_id ? idMap.get(c.parent_id) || c.parent_id : null;
		const current = live.get(c.id);
		if (!current) {
			const made = await run(`recreate ${c.name}`, () => rest.post(Routes.guildChannels(guildId), {
				body: { name: c.name, type: c.type, topic: c.topic, nsfw: c.nsfw, bitrate: c.bitrate, user_limit: c.user_limit, rate_limit_per_user: c.rate_limit_per_user, parent_id: parent, permission_overwrites: c.permission_overwrites },
			}));
			if (made) idMap.set(c.id, made.id);
		} else if (current.name !== c.name) {
			await run(`rename ${current.name} to ${c.name}`, () => rest.patch(Routes.channel(c.id), { body: { name: c.name } }));
		}
	}
	await run("restore categories and order", async () => {
		for (const c of ordered.filter((x) => [0, 2, 4].includes(x.type))) {
			const body = { id: idMap.get(c.id) || c.id, position: c.position };
			if (c.type !== 4) Object.assign(body, { parent_id: c.parent_id ? idMap.get(c.parent_id) || c.parent_id : null, lock_permissions: false });
			await rest.patch(Routes.guildChannels(guildId), { body: [body] });
		}
	});
	for (const r of old.roles) {
		const current = now.roles.find((x) => x.id === r.id);
		if (!current || (current.name === r.name && current.color === r.color)) continue;
		await run(`restyle ${current.name} to ${r.name}`, () => rest.patch(Routes.guildRole(guildId, r.id), { body: { name: r.name, color: r.color } }));
	}
}

main().catch((e) => { console.error("Stopped:", e.message); process.exit(1); });
