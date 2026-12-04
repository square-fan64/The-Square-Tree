addLayer("s", {
    name: "square", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "S", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00FFFF",
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "squares", // Name of prestige currency
    baseResource: "particle", // Name of resource prestige is based on
    baseAmount() {return player.particles}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "s", description: "S: Reset for SQUARES!", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){return true}
})
    layerShown(){return true},
    upgrades: {
        11: {
            title: "Square of Genericness",
            description: "Gain 1 point every second.",
            cost: new Decimal(1),
            // Optional: include the 3 lines below ONLY if it should cost "particles" (base points) instead of "squares":
            // currencyDisplayName: "particles",
            // currencyInternalName: "points",
            // currencyLocation() { return player },
addLayer("a", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "yellow",
    resource: "achievement power",
    row: "side",
    tooltip() { // Optional: shows achievement count when hovering over the side icon
        return ("Achievements")
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "First Square!",
            done() { return player.s.points.gte(1) }, // Condition to unlock
            tooltip: "Get 1 square.", // Text shown on hover
            onComplete() { player.a.points = player.a.points.add(1) }, // Optional: grants +1 achievement point
        },
        12: {
            name: "Where are you going with those?!",
            done() { return player.particles.gte(20) },
            tooltip: "Get your first 20 particles.",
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
        },
    },
})
