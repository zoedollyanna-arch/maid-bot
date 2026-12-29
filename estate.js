// ── The server's own channels and roles, by ID ──────────────────────────────
// IDs survive renames, so restyling a name never breaks the butler.

const CHANNELS = {
	WELCOME: "1585194535049367613", // welcome-home
	COURTYARD: "1585194852033765377", // the-courtyard (daily tending)
	KARLEE: "1587258812795068447", // karlee-highrise-activity (Second Life activity log)
};

// Channels deleted on 2026-12-23, and the ones that replaced them. Saved
// settings and environment variables may still hold the old IDs.
const REPLACED_CHANNELS = {
	"1461354800833626122": CHANNELS.WELCOME,
	"1461354238902014124": CHANNELS.COURTYARD,
};

const currentChannelId = (id) => REPLACED_CHANNELS[id] || id;

// Karlee posts used to share a channel that is gone, so an old setting means "use the log channel".
const karleeChannelId = (id) => (id && !REPLACED_CHANNELS[id] ? id : CHANNELS.KARLEE);

const FAMILY_ROLES = {
	head: { id: "1461368228742959176", env: "ROLE_HEAD", name: "Head of Household" },
	kid: { id: "1461366443646914766", env: "ROLE_KIDS", name: "Kids" },
	sibling: { id: "1461367248139583644", env: "ROLE_SIBLINGS", name: "Siblings" },
	kin: { id: "1462558147691417773", env: "ROLE_KIN", name: "Kin" },
};

const VISITOR_ROLE_ID = "1573304596170936381";

function isFamilyRole(role, type) {
	const family = FAMILY_ROLES[type];
	return role.id === family.id || role.name === (process.env[family.env] || family.name);
}

module.exports = { CHANNELS, FAMILY_ROLES, VISITOR_ROLE_ID, currentChannelId, karleeChannelId, isFamilyRole };
