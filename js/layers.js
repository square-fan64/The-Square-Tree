addLayer("s", {
    name: "square",
    symbol: "S",
    position: 0,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00FFFF",
    requires: new Decimal(10),
    resource: "squares",
    baseResource: "points",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("s", 14)) mult = mult.times(upgradeEffect("s", 14))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 0,
    hotkeys: [
        {key: "s", description: "S: Reset for SQUARES!", onPress(){ if (canReset(this.layer)) doReset(this.layer) }},
    ],
    layerShown(){ return true },
    upgrades: {
        11: {
            title: "Square of Genericness",
            description: "Gain 1 point every second.",
            cost: new Decimal(1),
        },
        12: {
            title: "Square of Expansion",
            description: "Multiply point gain based on your squares.",
            cost: new Decimal(2),
            effect() {
                return player.s.points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Square of Boostment",
            description: "Gain ×1.5 more points",
            cost: new Decimal(5),
        },
        14: {
            title: "Square of Squares",
            description: "Boosts square gain based on your points.",
            cost: new Decimal(10),
            effect() {
                return player.points.add(1).pow(0.15)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
		15: {
             title: "Square of Replication",
             description: "Points boost their own generation. Also unlock Prestige",
             cost: new Decimal(25),
             effect() {
                 return player.points.add(1).pow(0.1)
    },
    effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
    },
},
})
addLayer("p", {
    name: "prestige",
    symbol: "P",
    position: 0,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#31AEB0",
    requires: new Decimal(100), // Cost in squares to unlock/reset
    resource: "prestige points",
    baseResource: "squares",
    baseAmount() { return player.s.points },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        let mult = new Decimal(1)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    row: 1, // Places it in the second row (below squares)
    branches: ["s"], // Draws a connecting line to the square layer
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){ if (canReset(this.layer)) doReset(this.layer) }},
    ],
    layerShown(){ return hasUpgrade("s", 15) || player.p.unlocked },
    upgrades: {
        11: {
            title: "Prestige Boost",
            description: "Double your point gain.",
            cost: new Decimal(1),
        },
		        12: {
            title: "Dejá Vú",
            description: "Prestige Points also boost points!",
            cost: new Decimal(2), // Must be capital 'D'
			tooltip: "Formula: (x+1)^0.5",
            effect() {
                return player.p.points.add(1).pow(0.5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Oh dear, this again.",
            description: "Unlock the Celestial named Square and its layer.",
            cost: new Decimal(4),
            onPurchase() {
            player.sq.unlocked = true
          },
       },
})
// --------------NON-RESSETABLE------------------------------------------------
addLayer("a", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "yellow",
    resource: "achievement power",
    row: "side",
    tooltip() {
        return ("Achievements")
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "First Square!",
            done() { return player.s.points.gte(1) },
            tooltip: "Get 1 square.",
            onComplete() { player.a.points = player.a.points.add(1) },
        },
        12: {
            name: "Where are you going with those?!",
            done() { return player.points.gte(20) },
            tooltip: "Get your first 20 points.",
            onComplete() { player.a.points = player.a.points.add(1) },
        },
		13: {
			name: "I'm having Dejá Vú.",
			done() { return player.p.points.gte(1) },
		    tooltip: "Prestige ONCE.",
		    onComplete() { player.a.points = player.a.points.add(1) },
		},
    },
	tabFormat: [
		"blank",
		["display-text", function() { return "Achievements: " + player.a.achievements.length + "/" + (Object.keys(tmp.a.achievements).length - 2) }],
		"blank", "blank",
		"achievements",
	],
})
addLayer("sq", { // Keep "sq" (or use "c") so it doesn't overwrite layer "s"!
    name: "Square, Celestial of Squares",
    symbol: "⯀",
    position: 1,
    startData() { return {
        unlocked: false, // Set to true if unlocked from the start
        points: new Decimal(0),
    }},
    infoboxes: {
        guide: {
            title: "Square, Celestial of Squares (credit to icecreamdude for the celestial feature concept)",
            body() { return "Here is how this layer works!" },
        },
    },

    tabFormat: [
        "main-display",      // Shows "You have X ???" at the top
        "blank",             // Adds a small vertical gap
        ["infobox", "guide"], // <-- Your expandable guide box
        "blank",
        "upgrades",          // Shows your upgrades below the guide
    ],

    color: "#00FFFF",
    resource: "square power",
    type: "none", // <-- Disables the prestige reset button completely
    row: 1,
    branches: ["s"], // Optional: connects to a previous layer
    layerShown() { return hasUpgrade("p", 13) || (player.sq && player.sq.unlocked) }, // Safe unlock condition

    // Generate points passively every second
    update(diff) {
        if (!player.sq.unlocked && hasUpgrade("p", 13)) {
            player.sq.unlocked = true
        }
        if (player.sq.unlocked) {
            player.sq.points = player.sq.points.add(new Decimal(1).times(diff))
        }
    },
    upgrades: {
        // Add upgrades, buyables, or milestones here
    },
	doReset(resettingLayer) {
    // Keep sq unlocked and prevent accidental resets if needed
},
})
