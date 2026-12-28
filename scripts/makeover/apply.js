// Applies plan.js to the live server.
//   node scripts/makeover/apply.js            dry run: checks everything, changes nothing
//   node scripts/makeover/apply.js --apply    backs up, applies, then verifies
// Only names, role colors, category placement and order change. It is safe to run again:
// anything already done is skipped.
const { Routes } = require("discord.js");
const { snapshot, makeRest, save } = require("./backup");
const plan = require("./plan");

const APPLY = process.argv.includes("--apply");
const REASON = { reason: "Miami penthouse makeover" };
const byId = (list) => new Map(list.map((item) => [item.id, item]));

function overwriteKey(channel) {
	return JSON.stringify([...(channel.permission_overwrites || [])].sort((a, b) => a.id.localeCompare(b.id)).map((o) => [o.id, o.type, o.allow, o.deny]));
}

async function blockers(rest, before) {
	const channels = byId(before.channels);
	const roles = byId(before.roles);
	const problems = [];
	for (const item of [...plan.categories, ...plan.channels]) if (!channels.has(item.id)) problems.push(`Channel is gone: ${item.was}`);

	const top = Math.max(...before.bot.member.roles.map((id) => roles.get(id)?.position ?? 0));
	const locked = plan.roles.filter((r) => roles.has(r.id) && roles.get(r.id).position >= top);
	if (locked.length) problems.push(`The butler's role sits below ${locked.length} roles it must restyle (${locked.map((r) => r.to.split("・")[1]).join(", ")}). Drag it above them in Server Settings > Roles.`);

	const removing = new Set(plan.remove.map((r) => r.id));
	const moving = new Set(plan.channels.map((c) => c.id));
	for (const item of plan.remove) {
		const channel = channels.get(item.id);
		if (!channel) continue;
		if (channel.type === 4) {
			const left = before.channels.filter((c) => c.parent_id === item.id && !moving.has(c.id) && !removing.has(c.id));
			if (left.length) problems.push(`${item.was} still holds ${left.map((c) => c.name).join(", ")}`);
		} else {
			const messages = await rest.get(Routes.channelMessages(item.id), { query: new URLSearchParams({ limit: "1" }) });
			if (messages.length) problems.push(`${item.was} now has messages, so it will not be deleted`);
		}
	}
	return problems;
}

function verify(before, after) {
	const issues = [];
	const nowChannels = byId(after.channels);
	const nowRoles = byId(after.roles);
	const removed = new Set(plan.remove.map((r) => r.id));
	const wanted = new Map([...plan.categories, ...plan.channels].map((c) => [c.id, c]));
	for (const old of before.channels) {
		const now = nowChannels.get(old.id);
		if (removed.has(old.id)) { if (now) issues.push(`${old.name} was not removed`); continue; }
		if (!now) { issues.push(`${old.name} is missing`); continue; }
		const want = wanted.get(old.id);
		if (now.type !== old.type) issues.push(`${now.name}: type changed`);
		if (overwriteKey(now) !== overwriteKey(old)) issues.push(`${now.name}: permissions changed`);
		if ((now.topic ?? null) !== (old.topic ?? null)) issues.push(`${now.name}: topic changed`);
		if (now.name !== (want ? want.to : old.name)) issues.push(`Expected name "${want ? want.to : old.name}", Discord has "${now.name}"`);
		if (want?.parent && now.parent_id !== want.parent) issues.push(`${now.name}: wrong category`);
	}
	for (const old of before.roles) {
		const now = nowRoles.get(old.id);
		if (!now) { issues.push(`Role ${old.name} is missing`); continue; }
		const want = plan.roles.find((r) => r.id === old.id);
		if (now.permissions !== old.permissions) issues.push(`Role ${now.name}: permissions changed`);
		if (now.name !== (want ? want.to : old.name) || now.color !== (want ? want.color : old.color)) issues.push(`Role ${old.name}: name or color not as planned`);
	}
	return issues;
}

async function main() {
	const rest = makeRest();
	const guildId = process.env.DISCORD_GUILD_ID;
	const before = await snapshot(rest, guildId);
	const channels = byId(before.channels);
	const roles = byId(before.roles);
	const problems = await blockers(rest, before);

	if (problems.length) console.log("Must be fixed first:\n - " + problems.join("\n - "));
	if (!APPLY) { console.log(problems.length ? "\nDry run only. Nothing changed." : "Ready to apply. Nothing changed."); return; }
	if (problems.length) { process.exitCode = 1; return; }

	console.log("Backup:", save(before));

	if (before.guild.name !== plan.serverName.to) await rest.patch(Routes.guild(guildId), { body: { name: plan.serverName.to }, ...REASON });
	for (const item of [...plan.categories, ...plan.channels]) {
		if (channels.get(item.id).name === item.to) continue;
		await rest.patch(Routes.channel(item.id), { body: { name: item.to }, ...REASON });
		console.log("renamed ", item.to);
	}
	// lock_permissions: false keeps each channel's own permissions when it changes category.
	await rest.patch(Routes.guildChannels(guildId), { body: plan.categories.map((c, i) => ({ id: c.id, position: i })), ...REASON });
	for (const [i, c] of plan.channels.entries()) {
		await rest.patch(Routes.guildChannels(guildId), { body: [{ id: c.id, position: i, parent_id: c.parent, lock_permissions: false }], ...REASON });
	}
	console.log("placed and ordered all channels");
	for (const r of plan.roles) {
		const old = roles.get(r.id);
		if (!old) { console.log("role is gone, skipped:", r.to); continue; }
		if (old.name === r.to && old.color === r.color) continue;
		await rest.patch(Routes.guildRole(guildId, r.id), { body: { name: r.to, color: r.color }, ...REASON });
		console.log("restyled", r.to);
	}
	for (const item of plan.remove) {
		const channel = channels.get(item.id);
		if (!channel) continue;
		if (channel.type !== 4) {
			const messages = await rest.get(Routes.channelMessages(item.id), { query: new URLSearchParams({ limit: "1" }) });
			if (messages.length) { console.log("kept, it has messages:", item.was); continue; }
		}
		await rest.delete(Routes.channel(item.id), REASON);
		console.log("removed ", item.was);
	}

	const issues = verify(before, await snapshot(rest, guildId));
	console.log(issues.length ? "Check these:\n - " + issues.join("\n - ") : "Verified: names, colors and layout match the plan. Permissions, topics and types are unchanged.");
	if (issues.length) process.exitCode = 1;
}

module.exports = { verify };
if (require.main === module) main().catch((e) => { console.error("Stopped:", e.message); process.exit(1); });
