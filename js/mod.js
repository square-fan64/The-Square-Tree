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
	num: "0.2",
	name: "Square's arrival",
}

let changelog = `<h1>Changelog:</h1><br>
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

function getStartPoints(){
    return new Decimal(modInfo.initialStartPoints)
}

// Determines if it should show points/sec
function canGenPoints(){
	return true
}

// Calculate points/sec!
function getPointGen() {
	if(!canGenPoints())
		return new Decimal(0)

	let gain = new Decimal(0)
	if (hasUpgrade('s', 11)) gain = gain.add(1)
	if (hasUpgrade('s', 12)) gain = gain.times(upgradeEffect('s', 12))
	if (hasUpgrade('s', 13)) gain = gain.times(1.5)
	if (hasUpgrade('s', 15)) gain = gain.times(upgradeEffect('s', 15))
	if (hasUpgrade('s', 16)) gain = gain.times(3)
	if (hasUpgrade('p', 11)) gain = gain.times(2)
	if (hasUpgrade('p', 12)) gain = gain.times(upgradeEffect('p', 12))
	if (hasUpgrade('sq', 11)) gain = gain.add(1)
	return gain
}

// You can add non-layer related variables that should to into "player" and be saved here, along with default values
function addedPlayerData() { return {
    bestPoints: new Decimal(0),
    totalPoints: new Decimal(0),
	devMode: false,
}
}

// Display extra things at the top of the page
var displayThings = [
	function() { return "Best points: " + format(player.bestPoints) },
	function() { return "Total points: " + format(player.totalPoints) },
]    // Inside update(diff):



// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new Decimal("1e10000000"))
}



// Less important things beyond this point!

// Style for the background, can be a function
var backgroundStyle = {

}

// You can change this if you have things that can be messed up by long tick lengths
function maxTickLength() {
	return(3600) // Default is 1 hour which is just arbitrarily large
}

// Use this if you need to undo inflation from an older version. If the version is older than the version that fixed the issue,
// you can cap their current resources with this.
function fixOldSave(oldVersion) {
}


// Add this at the very bottom of js/mod.js:
document.addEventListener("keydown", function(e) {
    if (typeof player !== "undefined" && player && (e.key === "~" || e.code === "Backquote")) {
        player.devMode = !player.devMode
    }
})
