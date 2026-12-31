let modInfo = {
	name: "The Square Tree",
	id: "thesquaretree",
	author: "square-fan64",
	pointsName: "points",
	modFiles: ["layers.js", "tree.js"],

	discordName: "",
	discordLink: "",
	initialStartPoints: new Decimal (10), // Used for hard resets and new players
	offlineLimit: 1,  // In hours
}

// Set your version in num and name
let VERSION = {
	num: "0.2.4",
	name: "Oh dear, it's him!",
}

let changelog = `<h1>Changelog:</h1><br>
      <h3>v0.2.4: Oh dear, it's him!</h3><br>
	  - Added Jocus. <br>
	  - Added the first two REALITIES. <br>
	  - Yet another cutscene of infobox <br>
	  - Indexed Jocus. <br>
	  - Shutted up Fanny for apparently hating this update <br>
      <h3>v0.2.3: Hi Hept</h3><br>
	  - Added Hept. <br>
	  - Added Alpha and Beta + Generators (not to be confused with Terrible and Awful) <br>
      <h3>v0.2.2.1: Balancing</h3><br>
	  - Just rebalanced Saplings cost. <br>
      <h3>v0.2.2: L─Leafy?!</h3><br>
	  - Added Saplings. <br>
	  - Added leaf feature. Credit to icecreamdudes for that. Again! Yes, AGAIN!<br>
	  - A hint for Spaceify being added.
      <h3>v0.2.1: GIMME A BOOST</h3><br>
	  - Added Boosters <br>
	  - Added its buyables.<br>
      <h3>v0.2: The Square's Update</h3><br>
	  - Added Square, the celestial of Science... one of them. <br>
	  - Added its milestones.<br>
      <h3>v0.1</h3><br>
		- Added Prestige<br>
		- Added its upgrades.<br>

       <h3>v0.0</h3><br>
		- Added Squares<br>
		- Released the game.`

let winText = `Congratulations! You have reached the end and beaten this current version of this game.`

// If you add new functions anywhere inside of a layer, and those functions have an effect when called, add them here.
// (The ones here are examples, all official functions are already taken care of)
var doNotCallTheseFunctionsEveryTick = ["blowUpEverything"]

function getStartPoints() {
    let start = new Decimal(modInfo.initialStartPoints)
    if (hasUpgrade("space", 23)) start = start.max(1e10)
    return start
}


// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if (!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(0)

	// --- BASE & EARLY LAYER UPGRADES ---
	if (hasUpgrade('s', 11)) gain = gain.add(1)
	if (hasUpgrade('sq', 11)) gain = gain.add(1)
	if (hasUpgrade('s', 12)) gain = gain.times(upgradeEffect('s', 12))
	if (hasUpgrade('s', 13)) gain = gain.times(1.5)
	if (hasUpgrade('s', 15)) gain = gain.times(upgradeEffect('s', 15))
	if (hasUpgrade('s', 16)) gain = gain.times(3)
	if (hasUpgrade('p', 11)) gain = gain.times(2)
	if (hasUpgrade('p', 12)) gain = gain.times(upgradeEffect('p', 12))
	if (hasChallenge('sq', 11)) gain = gain.times(challengeEffect('sq', 11))
	if (hasUpgrade('jocus', 14)) gain = gain.times(upgradeEffect('jocus', 14))

	// --- BOOSTER POWER EFFECT ---
	if (player.b && player.b.points.gt(0)) {
		let bExp = hasBuyable('root', 11) ? buyableEffect('root', 11) : new Decimal(0.5)
		let bEff = player.b.points.add(1).pow(bExp)
		if (inChallenge('space', 12)) bEff = bEff.div(1e20).max(1)
		if (hasUpgrade('space', 31)) bEff = bEff.pow(1.15)
		gain = gain.times(bEff)
	}

	// --- EMO LAYER EFFECTS (Disabled in SC1: Gravity Well) ---
	if (player.emo && !inChallenge('space', 11)) {
		if (player.emo.stance === 2) {
			let stanceEff = clickableEffect('emo', 21)
			if (hasUpgrade('space', 33)) stanceEff = stanceEff.times(1.5)
			gain = gain.times(stanceEff)
		}
		if (player.emo.stance === 1 && !hasUpgrade('emo', 14)) {
			let stanceDiv = hasBuyable('root', 12) ? buyableEffect('root', 12) : new Decimal(10)
			gain = gain.div(stanceDiv)
		}
	}

	// --- ROOT & SPACE LAYER EFFECTS ---
	if (hasUpgrade('root', 11)) gain = gain.times(upgradeEffect('root', 11))
	if (hasUpgrade('space', 11)) gain = gain.times(upgradeEffect('space', 11))
	if (hasUpgrade('space', 12)) gain = gain.times(upgradeEffect('space', 12))
	if (hasUpgrade('space', 42)) gain = gain.times(upgradeEffect('space', 42))
	if (hasChallenge('space', 11)) gain = gain.times(1000)

	// --- EXPONENTS & CHALLENGE NERFS ---
	if (inChallenge('space', 11)) gain = gain.pow(0.5)
	if (hasUpgrade('jocus', 12)) gain = gain.pow(new Decimal(4).div(3))
	if (inChallenge('sq', 11)) gain = gain.pow(0.75)
	if (inChallenge('hept', 11)) gain = gain.pow(0.75)

	return gain
}



// You can add non-layer related variables that should to into "player" and be saved here, along with default values
// Update addedPlayerData() around line 77:
function addedPlayerData() { return {
    devMode: false,
    secretBtnClicks: 0,
}}

// Add this at the bottom of js/mod.js:
const SECRET_BUTTON_LINES = [
    "???",
    "Heya...",
    "so uhh, I accidently BUMPED into this button and put myself in it...",
    "It must've been WEEKS since that happened.",
    "Just hope Square would help me. :) Anyways, see ya soon!"
];

function getSecretButtonText() {
    let idx = Math.min(player.secretBtnClicks || 0, SECRET_BUTTON_LINES.length - 1);
    return SECRET_BUTTON_LINES[idx];
}

function clickSecretButton() {
    if ((player.secretBtnClicks || 0) < SECRET_BUTTON_LINES.length - 1) {
        player.secretBtnClicks++;
    }
}


var displayThings = []


// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new Decimal("1e10000000"))
}



// Less important things beyond this point!

// Style for the background, can be a function

var backgroundStyle = {}

function maxTickLength() {
    return (3600)
}

function fixOldSave(oldVersion) {
}

document.addEventListener("keydown", function(e) {
    if (typeof player !== "undefined" && player && (e.key === "~" || e.code === "Backquote")) {
        player.devMode = !player.devMode
    }
})

function update(diff) {
    // Hard cap at 1.79e308 until Space is broken
    if (player.space && !player.space.broken && player.points.gte("1.79e308")) {
        player.points = new Decimal("1.79e308")
    }

    // Auto-Root (unlocked by Space Challenge 1)
    if (player.space && player.space.autoRoot) {
        for (let id in layers.root.upgrades) buyUpgrade("root", id)
        for (let id in layers.root.buyables) buyBuyable("root", id)
    }

    // Auto-Jocus (unlocked by Space Challenge 2)
    if (player.space && player.space.autoJocus) {
        for (let id in layers.jocus.upgrades) buyUpgrade("jocus", id)
        for (let id in layers.emo.upgrades) buyUpgrade("emo", id)
    }
}


