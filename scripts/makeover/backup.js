// READ-ONLY. Saves a full snapshot of the server's configuration (GET requests only).
// Usage: node scripts/makeover/backup.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "..");
require("dotenv").config({ quiet: true, path: [path.join(root, ".env"), path.join(root, "maid-bot.env")] });
const { REST, Routes } = require("discord.js");

async function snapshot(rest, guildId) {
	const [guild, channels, roles, me] = await Promise.all([
		rest.get(Routes.guild(guildId), { query: new URLSearchParams({ with_counts: "true" }) }),
		rest.get(Routes.guildChannels(guildId)),
		rest.get(Routes.guildRoles(guildId)),
		rest.get(Routes.user("@me")),
	]);
	const botMember = await rest.get(Routes.guildMember(guildId, me.id));
	return { takenAt: new Date().toISOString(), guild, channels, roles, bot: { id: me.id, username: me.username, member: botMember } };
}

function makeRest() {
	if (!process.env.DISCORD_TOKEN || !process.env.DISCORD_GUILD_ID) throw new Error("DISCORD_TOKEN / DISCORD_GUILD_ID missing.");
	return new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
}

function save(snap) {
	const dir = path.join(root, "backups");
	fs.mkdirSync(dir, { recursive: true });
	const file = path.join(dir, `server-${snap.takenAt.replace(/[:.]/g, "-")}.json`);
	fs.writeFileSync(file, JSON.stringify(snap, null, 2));
	return file;
}

module.exports = { snapshot, makeRest, save, root };

if (require.main === module) {
	(async () => {
		const snap = await snapshot(makeRest(), process.env.DISCORD_GUILD_ID);
		console.log("Saved", save(snap));
	})().catch((e) => { console.error("Backup failed:", e.message); process.exit(1); });
}
