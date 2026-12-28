// The approved design. Everything the makeover touches is listed here, nothing else is.
const P = "𓇼｡˚"; // Discord turns spaces in text channel names into hyphens, so the prefix is written without them.
const name = (emoji, text) => `${P}${emoji}・${text}`;
const CAT = { oceanfront: "1585193226946748466", closedDoors: "1585193728912396371", penthouse: "1585193888174575749" };

module.exports = {
	serverName: { from: "ᴊᴡᴇᴛᴛ ᴇꜱᴛᴀᴛᴇꜱ", to: "the jwett residences" },

	// was = the name before the "loading" placeholders, from the audit log
	categories: [
		{ id: CAT.oceanfront, was: "Main Entrance", to: "୨ৎ ━━━ oceanfront living" },
		{ id: CAT.closedDoors, was: "Living Room", to: "୨ৎ ━━━ behind closed doors" },
		{ id: CAT.penthouse, was: "The Homeowner", to: "୨ৎ ━━━ penthouse access" },
	],

	// Listed in final order.
	channels: [
		{ id: "1585194535049367613", was: "welcome-home", to: name("🐚", "welcome-home"), parent: CAT.oceanfront },
		{ id: "1585194852033765377", was: "the-courtyard", to: name("🌴", "the-courtyard"), parent: CAT.oceanfront },
		{ id: "1585195202899873832", was: "bta", to: name("☕", "bta"), parent: CAT.closedDoors },
		{ id: "1585197233664434334", was: "the-groupchat", to: name("💋", "the-groupchat"), parent: CAT.closedDoors },
		{ id: "1585195914853883994", was: "photo-and-video-edits", to: name("📸", "photo-and-video-edits"), parent: CAT.closedDoors },
		{ id: "1585195552365346847", was: "work-in-progress", to: name("💎", "the-vault"), parent: CAT.closedDoors, repurposed: true },
		{ id: "1585196424365088818", was: "work and chill", to: name("🥂", "work & chill"), parent: CAT.penthouse },
		{ id: "1585198442395738152", was: "muva's den", to: name("🎀", "muva's den"), parent: CAT.penthouse },
		{ id: "1585197799975161876", was: "watch party", to: name("🐙", "no bald monk allowed"), parent: CAT.penthouse, repurposed: true },
	],

	// Channels are deleted only if they still hold no messages. Categories only once empty.
	remove: [
		{ id: "1585198061162987650", was: "no-bald-monks-allowed (text)" },
		{ id: "1585193370140287066", was: "Creative Studio (category)" },
	],

	roles: [
		{ id: "1461368228742959176", to: "🎀・muva", color: 0xe6c69c, shade: "champagne luxury" },
		{ id: "1461366443646914766", to: "🧸・muva's babies", color: 0xe8b5c8, shade: "beverly blush" },
		{ id: "1584246191057674321", to: "🍼・jwett gbabies", color: 0xf5eadb, shade: "penthouse ivory" },
		{ id: "1461367248139583644", to: "💋・built-in besties", color: 0xa8c9c1, shade: "ocean breeze" },
		{ id: "1574442395041267835", to: "🥹・my creators", color: 0xdda18e, shade: "miami sunset" },
		{ id: "1462558147691417773", to: "🫂・kinfolk", color: 0xd98ba6, shade: "deeper blush" },
		{ id: "1574442776467218532", to: "💍・jwett in laws", color: 0x7fb0b8, shade: "deeper ocean" },
		{ id: "1573304596170936381", to: "🐚・visiting the estate", color: 0xc9b49a, shade: "soft sand" },
		{ id: "1461357632185962641", to: "🎧・music bot", color: 0x795548, shade: "espresso" },
	],
};
