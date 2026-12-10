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

let winText = `Congratulations! You have reached the end and beaten this game, but for now...`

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
}}
var newsList = [
    { text: "Welcome to The Square Tree!", time: 10 },
    { text: "Squares have four equal sides. Probably.", time: 12 },
    { text: "Keep grinding points for the Celestial of Science...", time: 15 },
    { text: "The 9th Celestial is a lie.", time: 8 },
    { text: "NEVER confuse Square with the fact he's Atomic, which he's NOT!", time: 16 },
    { text: "I have to say, Prestige as the 2nd layer is crazy. Total Celestial Incremental reference right there.", time: 20 },
    { text: "Tip #1: Hold S to automatically gain Squares. This can also be done with Prestige, which is P. It cannot be done with non-prestige layers.", time: 25 },
    { text: "Don't EVEN think about saying 'There's too much references', else Square's fan would go 'I HATE REFERENCES!'", time: 22 }
]

var currentNews = newsList[Math.floor(Math.random() * newsList.length)]
var newsTimer = 0
var seenNews = [currentNews]
function getNewsDuration(text) {
    // Gives 3 seconds base time + 0.12 seconds per character (minimum 8 seconds)
    return Math.max(8, 3 + text.length * 0.12)
}


function update(diff) {
	let gain = getPointGen().times(diff)
	if (gain.gt(0)) player.totalPoints = player.totalPoints.add(gain)
	if (player.points.gt(player.bestPoints)) player.bestPoints = player.points

    newsTimer += diff
    if (newsTimer >= currentNews.time) {
        newsTimer = 0
		if (seenNews.length >= newsList.length) {
			seenNews = [currentNews]
		}
		let availableNews = newsList.filter(item => !seenNews.includes(item))
		if (availableNews.length > 0) {
			currentNews = availableNews[Math.floor(Math.random() * availableNews.length)]
			seenNews.push(currentNews)
		}
	}
}

// Display extra things at the top of the page
var displayThings = [
	function() { return "Best points: " + format(player.bestPoints) },
	function() { return "Total points: " + format(player.totalPoints) },
	function() {
		return `<div class="news-box"><span class="news-text">${currentNews}</span></div>`
	}
]    // Inside update(diff):
    newsTimer += diff
    if (newsTimer >= currentNews.time) {
        newsTimer = 0
        // ... keep the rest of your news selection logic the same ...
    }



// Determines when the game "ends"
function isEndgame() {
	return player.points.gte(new Decimal("e280000000"))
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

