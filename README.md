# 🎩 Jwett Family Estates — Head Butler Discord Bot

A Discord Head Butler bot for Jwett Family Estates, with polished manor service, estate roleplay, household management, and no unsolicited chat spam.

---

## 🌟 Key Features

### 1. 🛡️ Zero-Spam Guarantee & Anti-Spam Protection
- **No Unsolicited Silence Spam:** The old 30-minute quiet check (`"Am I dismissed, or are we ignoring each other?"`, `"The halls are quiet"`) is permanently disabled!
- **Zero Chat Disruption:** The butler **NEVER** sends uninvited text messages into chat during roleplay.
- **Explicit Mentions Only:** Text replies trigger **only** when a member explicitly `@mentions` the butler directly.
- **Subtle Emoji Reactions:** Everyday words (`tired`, `sleepy`, `hungry`, `bored`, `dirty`, `food`) receive organic emoji reactions (🍵, 💤, 🍪, 🧹, 🍽️) rather than unsolicited text messages.
- **Drama De-escalation:** Conflict keywords (`drama`, `fight`, `argue`) trigger gentle calming reminders with a 10-minute cooldown.

### 2. 🎀 Jwett Moments ♡ — Interactive Family Roleplay System
Turn your server into an interactive family RP experience where members perform actions, respond with real Discord buttons, advance branching scenes, level up closeness, and save family memories!

#### 🌸 Interactive Multi-Turn Scenes:
- **/tuckin `target` `[style]`:** Bedtime moment with warm blankets, nightlights, and favorite comfort items!
  - **Target's Turn:** `[🧸 Snuggle Closer]`, `[💋 Kiss Goodnight]`, `[📖 Ask for a Story]`, `[😴 Fall Asleep]`, `[❌ End Scene]`
  - Clicking a choice advances the scene with a custom narrative and gives the initiator follow-up options (`[💗 Stay a Little Longer]`, `[🌙 Sing a Lullaby]`, etc.)
  - Closing beat automatically saves a memory to the family album and increases relationship closeness!
  - **Permissions Guard:** Only the intended participant can click their turn's buttons!

#### 🧸 Full Suite of Roleplay Moments:
- **🎀 Affection:** `/hug`, `/kiss`, `/kissforehead`, `/cuddle`, `/holdhands`, `/carry`
- **🧸 Mommy & Baby / Parenting:** `/tuckin`, `/rock`, `/soothe`, `/feed`, `/bathtime`, `/brushhair`
- **🌙 Bedtime:** `/goodnight`, `/storytime`, `/lullaby`, `/nightmare`, `/wake`
- **🏡 Family Life:** `/cook`, `/familydinner`, `/homework`, `/knock`, `/visit`
- **💕 Emotional RP:** `/comfort`, `/cry`, `/apologize`, `/reassure`, `/checkon`
- **🥂 Estate Lifestyle:** `/spa`, `/shopping`, `/familyouting`, `/movie`, `/familymeeting`
- **🎁 Special Moments:** `/surprise`, `/gift`, `/birthday`, `/celebrate`, `/proudofyou`

#### 👑 Miami Penthouse Palette (`theme.js`):
- **Beverly blush (`#E8B5C8`):** Affection & everyday service
- **Penthouse ivory (`#F5EADB`):** Mommy & Baby
- **Espresso (`#795548`):** Bedtime, curfew & night mode
- **Miami sunset (`#DDA18E`):** Family life, incidents & mishaps
- **Ocean breeze (`#A8C9C1`):** Comfort & good results
- **Champagne luxury (`#E6C69C`):** Estate lifestyle, tending & celebrations

Server role and channel IDs live in `estate.js`, so renaming them never breaks the butler.

#### 📜 Character Profiles & Family Ties (`/rp`):
- **/rp profile `[user]`:** Displays family role, RP mood, favorite comfort item, stage/age, pronouns, family connections, total moments shared, and last recorded memory!
- **/rp setup:** Personalize your own family roleplay character card.
- **/rp relationship `set|remove` `target` `relation`:** Establish deep family bonds (e.g. *Mother, Daughter, Son, Sister, Auntie*). Relationships level up with mutual interactions (*Inseparable Souls 💕, Deeply Cherished 🌸*).
- **/rp family `[user]`:** View a member's family connections and closeness tiers.
- **/rp memories `[user]`:** Browse the Jwett Estates scrapbook of cherished family moments.

### 3. 🫖 Interactive Discord Components (Buttons & Dropdowns)
- **/tea:** Wheels out an interactive tea cart with custom blends:
  - *Chamomile & Lavender Honey*
  - *Black Earl Grey*
  - *Ceremonial Matcha Latte*
  - *Garden Peppermint*
  - *Gourmet Hot Chocolate* (Special privileges for Kids & high-standing members)
- **/snack:** Opens the manor pantry dropdown:
  - *Warm Chocolate Chip Cookies*
  - *Afternoon Scones with Clotted Cream & Jam*
  - *Chilled Fruit Plate*
  - *Cucumber Sandwiches*
  - *French Pastel Macarons* (Unlocked at Favor 10+)
- **/chores:** Spawns the interactive Manor Chore Board:
  - `[🧹 Dust Library]`, `[✨ Polish Silver]`, `[🌿 Tend Conservatory]`, `[🧺 Fold Linens]`
  - Features d20 effort checks:
    - **Natural 20:** Critical perfection (+2 Favor)!
    - **10–19:** Standard good work (+1 Favor).
    - **2–9:** Mediocre effort (0 Favor).
    - **Natural 1:** Clumsy catastrophe! Shatters porcelain heirloom (-1 Favor).

### 4. 🛎️ Roleplay Service Bell
- **/bell `[request]`:** Ring the silver service bell.
  - Custom roleplay greetings based on role (`Head of Household`, `Kids`, `Siblings`, `Kin`) and favor standing:
    - **Head of Household:** Immediate, deferential response (*"At your command, Head of Household"*).
    - **Golden Child:** Warm, affectionate greeting (*"A pleasure, dear child"*).
    - **In the Doghouse:** Scolded (*"Ring that bell again with dirty hands and see what happens"*).
    - **Kids:** Inquisitive (*"What has been spilled or misplaced this time?"*).

### 5. 📊 Favor & Standing System
- **Status Tiers:**
  - 🌟 **Golden Child (20+ Favor):** Curfew callout immunity, secret gourmet treats, priority attention.
  - ✨ **Favored Resident (10+ Favor):** Unlocks fresh pastries and afternoon tea treats.
  - ☕ **In Good Standing (0–9 Favor):** Standard courteous household accommodations.
  - ⚠️ **On Thin Ice (-1 to -9 Favor):** Under close butler scrutiny.
  - 🪣 **In the Doghouse (-10 or less Favor):** Refused luxury teas (served lukewarm tap water or stale bread crusts) until chores are completed.
- **/favor `[user]`:** Check your or another member's favor points and unlocked privileges.
- **/whoami:** View your household role, custom title, and favor standing tier.
- **/household:** View full manor standings, curfew status, active reminders, and pending incident reports.

### 6. 📜 Manor Incident Ledger
- **/incident record `user` `infraction`:** Log a household incident (e.g. `"Left wet umbrella on antique chaise"`). The butler records it with formal commentary in the ledger and announces it.
- **/incident log `[user]`:** Review recent manor infractions and their current review status.
- **/incident resolve `id` `verdict`:** (*Head of Household only*) Adjudicate incidents:
  - *Pardon* (0 favor penalty)
  - *Reprimand* (-2 favor points)
  - *Severe Penalty* (-5 favor points & chores)
  - *Exonerated* (+1 favor point for false accusation)

### 7. 🖱️ Discord User Apps (Zero-Typing Roleplay)
Right-click any member in chat -> **Apps**:
- **Serve Drink:** Opens an ephemeral menu to choose a beverage (Afternoon Tea, Hot Cocoa, Lemonade, Coffee, Spiced Cider, Ice Water) delivered directly to them by the butler with custom flavor text.
- **Tuck In:** Fluffs pillows and adjusts blankets for that member with custom role-based narration.

---

## 🏰 Second Life Estate Bridge

The bot also exposes an authenticated HTTP endpoint for Karlee Tower notifications:

```text
POST https://maid-bot-virginia.onrender.com/api/karlee/event
```

Second Life scripts send JSON like:

```json
{
  "secret": "shared-secret",
  "system": "security",
  "title": "Parcel Arrival",
  "description": "Visitor Name arrived - Visitor",
  "color": "#89dceb"
}
```

Supported `system` values are `security`, `chores`, and `estate`. `security` and `chores` events are posted as embeds to the `karlee-highrise-activity` channel (styled in `karleeLog.js`). Optional `event`, `who`, `name`, `role`, `by`, `byId`, `chore` and `assigned` fields give the full log entry; without them the bot reads the names out of `description`. `estate` events are stored for the daily morning tending report instead of being posted immediately. Set `KARLEE_API_SECRET` to the same value used by `discordSecret` in the Second Life scripts before deploying the bridge.

---

## 🚀 Setup & Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory:
   ```env
   DISCORD_TOKEN=your-bot-token
   DISCORD_CLIENT_ID=your-application-id
   DISCORD_GUILD_ID=your-server-id

   # Karlee Second Life bridge (must match the discordSecret in the .lsl scripts)
   KARLEE_API_SECRET=your-shared-secret
   # Optional, defaults to karlee-highrise-activity:
   KARLEE_DISCORD_CHANNEL_ID=
   
   # Optional custom role names:
   ROLE_HEAD="Head of Household"
   ROLE_KIDS="Kids"
   ROLE_SIBLINGS="Siblings"
   ROLE_KIN="Kin"
   ```

3. Start the bot:
   ```bash
   npm start
   ```

> **Note:** Providing `DISCORD_GUILD_ID` registers slash and context menu commands immediately to your test server. If omitted, Discord registers them globally which can take up to an hour to propagate.
