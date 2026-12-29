// ── Karlee Highrise activity log ────────────────────────────────────────────
// Turns one Second Life event into one cute embed. Scripts that send the extra
// fields (event, who, name, by...) get the full version. Older copies of the
// scripts only send a sentence, so readLegacy() pulls the names out of it.
const { PALETTE, EstateEmbed } = require("./theme");

const MUVA_AVATAR = "2e5c52b8-a985-4021-a557-69b9e1bac4b6";
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const LINE = "‧₊˚ ⋅ ୨ৎ ⋅ ˚₊‧";

const MUVA_HOME = [
	"The marble is shining, the champagne is cold, and everybody better act right.",
	"Lights up, posture straight, dishes done. The lady of the house has landed.",
	"The palms are swaying a little harder. You know exactly why.",
	"Hide the mess and look busy. Muva just walked in.",
];

const CHORES = {
	dishes: { emoji: "🫧", did: "did the dishes", line: "Every cup is gleaming and the sink is sparkling." },
	trash: { emoji: "🎀", did: "took out the trash", line: "Pink tie and all, straight to the dumpster." },
	sweep: { emoji: "🧹", did: "swept the floors", line: "Not a crumb left on the marble." },
	mop: { emoji: "🪣", did: "mopped the floors", line: "Clean, dry and shiny enough to check your lashes in." },
	laundry: { emoji: "🧺", did: "finished the laundry", line: "Warm, folded and ready to put away." },
};

const ARRIVALS = {
	Owner: "The owner is home.",
	Admin: "One of our house admins just pulled up.",
	Guest: "On the list, as always. Come on up.",
	"Temp Guest": "Here for a visit. Make them comfortable.",
	Visitor: "Not on the list yet, so they're waiting at the front desk.",
	Banned: "This one is **not** welcome here.",
};

// What an owner or admin did to someone's access.
const ACCESS = {
	"Add as Guest": { emoji: "💌", title: "added to the guest list", line: "has a permanent spot on the guest list.", color: PALETTE.BLUSH },
	"Temp Guest": { emoji: "🥂", title: "visitor pass given", line: "can stay until they leave.", color: PALETTE.CHAMPAGNE },
	"Add Admin": { emoji: "🔑", title: "new house admin", line: "got keys to the place.", color: PALETTE.CHAMPAGNE },
	"Remove admin": { emoji: "🗝️", title: "admin keys returned", line: "is no longer a house admin.", color: PALETTE.SUNSET },
	Revoke: { emoji: "🚪", title: "guest access removed", line: "is off the guest list.", color: PALETTE.SUNSET },
	Ban: { emoji: "🚫", title: "banned from karlee", line: "is not allowed back.", color: PALETTE.SUNSET },
	"Block home": { emoji: "🚫", title: "blocked from the house", line: "can't use anything in the house.", color: PALETTE.SUNSET },
	Unban: { emoji: "🕊️", title: "ban lifted", line: "can visit again.", color: PALETTE.OCEAN },
	Eject: { emoji: "👋", title: "shown the door", line: "was escorted out.", color: PALETTE.SUNSET },
};

const COMMANDS = {
	Arm: { emoji: "🔒", title: "security is on", line: "Anyone who isn't on the list gets 10 seconds to leave." },
	Disarm: { emoji: "🔓", title: "security is off", line: "The doors are open and nobody gets put out." },
	"All off": { emoji: "🌙", title: "everything switched off", line: "Lights out across the tower." },
	"Sky center": { emoji: "☁️", title: "sky center", line: "The tower's sky center was used." },
};

function readLegacy(event) {
	if (event.event) return event;
	const text = event.description || "";
	let m;
	if (event.title === "Parcel Arrival" && (m = /^(.+) arrived - (.+)$/.exec(text))) return { ...event, event: "arrival", name: m[1], role: m[2] };
	if (event.title === "Temp Guest Expired" && (m = /^(.+) departed the parcel\.$/.exec(text))) return { ...event, event: "expired", name: m[1] };
	if (event.title === "Chore Completed" && (m = /^(.+) completed (\w+) duty \(assigned: (.*)\)\.$/.exec(text))) return { ...event, event: "chore_done", name: m[1], chore: m[2], assigned: m[3] };
	if (event.title === "Chore Assignment" && (m = /^(.+) is assigned to (\w+) duty\.$/.exec(text))) return { ...event, event: "chore_assigned", name: m[1], chore: m[2] };
	if (event.title === "Security Command" && (m = /^(.+) requested (.+)$/.exec(text))) return { ...event, event: m[2], by: m[1] };
	if (event.title === "Security Active") return { ...event, event: "online" };
	if (event.title === "Security Paused") return { ...event, event: "offline" };
	if (event.title === "Estate Security Update") {
		if ((m = /^(.+?) - (Arm|Disarm|All off|Sky center) requested\.$/.exec(text))) return { ...event, event: m[2], by: m[1] };
		if ((m = /^(.+?) - Eject requested for (.+)\.$/.exec(text))) return { ...event, event: "Eject", by: m[1], name: m[2] };
		if ((m = /^(.+?) - (.+) has temporary house access until departure\.$/.exec(text))) return { ...event, event: "Temp Guest", by: m[1], name: m[2] };
		if ((m = /^(.+?) - (Add as Guest|Add Admin|Remove admin|Revoke|Ban|Block home|Unban) - (.+?)\./.exec(text))) return { ...event, event: m[2], by: m[1], name: m[3] };
	}
	return event;
}

// "Karlee Resident" -> "Karlee". A bare UUID means the script couldn't read the name.
function cleanName(name) {
	if (!name || UUID.test(name)) return "";
	return name.replace(/ Resident$/, "").replace(/([\\*_~`|>\[\]()])/g, "\\$1");
}

// Second Life can't name someone who already left, so keep names from earlier events.
function rememberName(names, id, name) {
	if (!UUID.test(id || "") || !cleanName(name)) return;
	delete names[id];
	names[id] = name;
	const ids = Object.keys(names);
	if (ids.length > 300) delete names[ids[0]];
}

function person(names, id, name) {
	const known = cleanName(name) || cleanName(names[id]) || "someone";
	return UUID.test(id || "") ? `[**${known}**](https://world.secondlife.com/resident/${id})` : `**${known}**`;
}

function buildKarleeLogEmbed(rawEvent, names = {}) {
	const e = readLegacy(rawEvent);
	const who = (e.who || (UUID.test(e.name || "") ? e.name : "")).toLowerCase();
	const byId = (e.byId || "").toLowerCase();
	rememberName(names, who, e.name);
	rememberName(names, byId, e.by);
	const name = person(names, who, e.name);
	const by = e.by || byId ? person(names, byId, e.by) : null;
	const isMuva = who === MUVA_AVATAR;

	const embed = new EstateEmbed().setFooter({ text: "Karlee Highrise • Activity Log ♡" }).setTimestamp();
	const show = (title, color, text, fields = []) => {
		embed.setTitle(title).setColor(color).setDescription(text);
		if (fields.length) embed.addFields(fields.map(([label, value]) => ({ name: label, value, inline: true })));
		return embed;
	};

	if (e.event === "arrival") {
		if (isMuva) return show("🎀 Muva's home!", PALETTE.BLUSH, `${LINE}\n**everybody say hi to muva** 💋\n\n*${MUVA_HOME[Math.floor(Math.random() * MUVA_HOME.length)]}*\n${LINE}`);
		const visitor = e.role === "Visitor" || e.role === "Banned";
		return show(visitor ? "🛎️ Someone's at the door" : "🐚 Someone just arrived", visitor ? PALETTE.SUNSET : PALETTE.OCEAN, `${name} is at Karlee Highrise.\n*${Object.hasOwn(ARRIVALS, e.role || "") ? ARRIVALS[e.role] : "Welcome in."}*`, e.role ? [["♡ access", e.role.toLowerCase()]] : []);
	}
	if (e.event === "departure" || e.event === "expired") {
		if (isMuva) return show("👜 Muva stepped out", PALETTE.CHAMPAGNE, "Muva left the building. *Behave yourselves until muva's back.*");
		return show("🌴 Someone headed out", PALETTE.IVORY, `${name} left Karlee Highrise.${e.event === "expired" ? "\n*Their visitor pass ended when they left.*" : ""}`);
	}
	if (e.event === "chore_done") {
		const chore = Object.hasOwn(CHORES, e.chore || "") ? CHORES[e.chore] : { emoji: "✨", did: `finished ${e.chore || "a chore"}`, line: "Thank you for helping out." };
		const fields = [["♡ done by", name]];
		if (e.assigned) fields.push(["♡ on the chart", cleanName(e.assigned) || "Anyone"]);
		return show(`${chore.emoji} Chore done`, PALETTE.OCEAN, `${name} ${chore.did}!\n*${chore.line}*`, fields);
	}
	if (e.event === "chore_assigned") {
		return show("📋 Chore chart updated", PALETTE.CHAMPAGNE, `${person(names, "", e.name)} is on **${e.chore || "chore"}** duty.`);
	}
	if (Object.hasOwn(ACCESS, e.event)) {
		const access = ACCESS[e.event];
		return show(`${access.emoji} ${access.title}`, access.color, `${name} ${access.line}`, [["♡ who", name], ...(by ? [["♡ done by", by]] : [])]);
	}
	if (Object.hasOwn(COMMANDS, e.event)) {
		const command = COMMANDS[e.event];
		return show(`${command.emoji} ${command.title}`, PALETTE.CHAMPAGNE, `*${command.line}*`, by ? [["♡ done by", by]] : []);
	}
	if (e.event === "online") return show("🛡️ Security is watching the door", PALETTE.OCEAN, "*Arrivals and guest changes will show up here.*");
	if (e.event === "offline") return show("💤 Security is paused", PALETTE.SUNSET, "*The tower isn't logging arrivals right now.*");
	return show(e.title, e.color ?? PALETTE.BLUSH, e.description || " ");
}

module.exports = { buildKarleeLogEmbed, MUVA_AVATAR };
