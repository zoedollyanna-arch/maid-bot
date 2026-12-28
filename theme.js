// ── Miami penthouse look for every butler embed ─────────────────────────────
// Change the palette or the title/footer decoration here and it changes everywhere.
const { EmbedBuilder } = require("discord.js");

const PALETTE = {
	BLUSH: 0xe8b5c8, // Beverly blush
	CHAMPAGNE: 0xe6c69c, // Champagne luxury
	IVORY: 0xf5eadb, // Penthouse ivory
	OCEAN: 0xa8c9c1, // Ocean breeze
	SUNSET: 0xdda18e, // Miami sunset
	ESPRESSO: 0x795548, // Espresso
};

// Colors the Second Life scripts still send, mapped to the new palette.
const LEGACY_COLORS = {
	"#f9e2af": PALETTE.CHAMPAGNE,
	"#f5c2e7": PALETTE.BLUSH,
	"#89dceb": PALETTE.OCEAN,
};

const LEADING_EMOJI = /^(♡|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier}|\u200D\p{Extended_Pictographic})*)\s*/u;

// "🫖 The Tea Cart" -> "𓇼 ｡˚ 🫖・the tea cart"
function styleTitle(title) {
	const match = title.match(LEADING_EMOJI);
	const emoji = match ? match[1] : "🐚";
	const text = match ? title.slice(match[0].length) : title;
	return `𓇼 ｡˚ ${emoji}・${text.toLowerCase()}`;
}

// "Jwett Estates • Head Butler" -> "୨ৎ jwett estates ・ head butler"
function styleFooter(text) {
	return `୨ৎ ${text.replace(/\s*•\s*/g, " ・ ").toLowerCase()}`;
}

function refreshColor(color) {
	return LEGACY_COLORS[String(color).toLowerCase()] ?? color;
}

class EstateEmbed extends EmbedBuilder {
	setTitle(title) {
		return super.setTitle(title ? styleTitle(title) : title);
	}
	setFooter(footer) {
		return super.setFooter(footer ? { ...footer, text: styleFooter(footer.text) } : footer);
	}
}

module.exports = { PALETTE, EstateEmbed, styleTitle, styleFooter, refreshColor };
