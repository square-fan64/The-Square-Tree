addLayer("s", {
    name: "square",
    symbol: "S",
    position: 0,
	tabFormat: [
    "main-display",
    "prestige-button",
    "blank",
    ["infobox", "yawn"],
    "blank",
    "upgrades",
],
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#00FFFF",
	    componentStyles: {
        "prestige-button"() {
            return {
                "border-radius": "0px",
                "border": "4px solid #ffffff",
                "box-shadow": "6px 6px 0px rgba(255, 255, 255, 0.35)",
                "width": "155px",
                "height": "155px",
                "font-family": "monospace",
                "font-weight": "bold",
            }
        },
			        "upgrade"() {
            return {
                "border-radius": "0px",
                "border": "3px solid #ffffff",
                "box-shadow": "4px 4px 0px rgba(255, 255, 255, 0.3)",
                "font-family": "monospace",
            }

    },
    },
    requires: new Decimal(10),
    resource: "squares",
    baseResource: "points",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.5,
       gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("s", 14)) mult = mult.times(upgradeEffect("s", 14))
        if (player.n && player.n.unlocked && tmp.n && tmp.n.treeEffect) mult = mult.times(tmp.n.treeEffect)
        return mult
    },

     gainExp() {
        return new Decimal(1)
    },
    passiveGeneration() {
        return hasMilestone("l3a", 0) ? 0.1 : 0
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
		16: {
			title: "Square of Returns",
			description: "×3 Point gain. Meh.",
			cost: new Decimal(250),
unlocked() { return hasMilestone("sq", 0) }
		},
			
    },
	infoboxes: {
    yawn: {
        title: "Squares",
        body() { return `Square: "Ahh, another day, FIRST DAY OF BEING A CELESTIAL!"<br>*Square gets set up for ♫ Science! ♫*<br>Square: "Now, I'm sure the others are waiting! No time to lose!"` },
        // Optional:
        // unlocked() { return true },
        // titleStyle: { "color": "#00FFFF" },
        // bodyStyle: { "background-color": "#111111" },
    },
},

})
// 1. Change "s" to "p" on your Prestige layer (around line 83)
addLayer("p", {
    name: "prestige", // optional, only used in a few places, If absent it just uses the layer id.
	tabFormat: [
    "main-display",
    "prestige-button",
    "blank",
    ["infobox", "lore"],
    "blank",
	["infobox", "yes"],
    "upgrades",
	"blank",
	"buyables"
],
    symbol: "P", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#3293A8", // Teal-ish.    #
	componentStyles: {
        "prestige-button"() {
            return {
                "border-radius": "25px",
                "border": "3px solid #ffffff",
                "box-shadow": "0 0 15px #31aeb0",
                "font-weight": "bold",
                "letter-spacing": "0.5px",
                "min-height": "110px",
                "width": "220px",
            }
        },
    },


    requires: new Decimal(25), // Can be a function that takes requirement increases into account
    resource: "prestige points", // Name of prestige currency
    baseResource: "squares", // Name of resource prestige is based on
    baseAmount() { return player.s.points }, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5,   
	gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("sq", 12)) mult = mult.times(upgradeEffect("sq", 12))
		if (player.l3a && player.l3a.unlocked && tmp.l3a && tmp.l3a.powerEffect) mult = mult.times(tmp.l3a.powerEffect)
        return mult
    },

    gainExp() {
        return new Decimal(1)
    },
    row: 1, // Places it in the second row (below squares)
    branches: ["s"], // Draws a connecting line to the square layer
    hotkeys: [
        { key: "p", description: "P: Reset for prestige points", onPress() { if (canReset(this.layer)) doReset(this.layer) } },
    ],
    layerShown() { return hasUpgrade("s", 15) || player.p.unlocked },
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
            }
		},
		21: {
			title: "How to NOT make a Booster layer.",
			description: "Warning: Contains a reference :P. Unlock Boosters. IN A DIFFERENT TYPE.",
			cost: new Decimal(50),
			onPurchase() {
				player.b.unlocked = true },
			unlocked() { return hasUpgrade("p", 13)
        },
      },
		22: {
			title: "Why do I feel like Leafy will appear...",
			description: "Unlock Saplings!",
			cost: new Decimal(250),
			onPurchase() {
			   player.n.unlocked = true },
			unlocked() { return hasUpgrade("p", 13)
					   }
		},
	},
		infoboxes: {
    lore: {
        title: "Prestige",
        body() { return `Square: "Wait, what are you doing here, Atomic?"<br>Atomic: "Oh you know, just daily science─"<br>*Square interupts atomic.*<br>Square: "No time! I've got layers to do!"<br>Atomic: "Well, since you want to be PART of the Celestial Team, I've bult my lab, and your desk with it!."<br>Square: "Gee, well thanks! I'll try set that up."` },
        // Optional:
        // unlocked() { return true },
        // titleStyle: { "color": "#00FFFF" },
        // bodyStyle: { "background-color": "#111111" },
    },
    yes: {
		title: "Path UNLOCKED.",
		body() { return `Square: "And Square does it again!!!"<br>*Square just goes through the path.*` },
		unlocked() { return hasUpgrade("p", 13) },
},
		},
    buyables: {
        11: {
            title: "Deep Forestry",
		    unlocked() { return player.n.trees.gte(1) || getBuyableAmount(this.layer, this.id).gte(1) },
            cost(x) { return new Decimal(1e4).times(Decimal.pow(10, x)) },
            display() {
                return `Delays the Tree softcap by +2 trees per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: +${formatWhole(buyableEffect(this.layer, this.id))} trees\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} prestige points`
            },
            canAfford() { return player.p.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.p.points = player.p.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return x.times(2) },
        },
        12: {
            title: "Arborist's Plan",
			unlocked() { return player.n.trees.gte(1) || getBuyableAmount(this.layer, this.id).gte(1) },
            cost(x) { return new Decimal(1e5).times(Decimal.pow(25, x)) },
            display() {
                return `Increases softcapped tree exponent by +0.05 per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: +${format(buyableEffect(this.layer, this.id))}\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} prestige points`
            },
            canAfford() { return player.p.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.p.points = player.p.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return x.times(0.05) },
            purchaseLimit: 8, // Caps exponent boost at +0.40 (so 0.50 -> 0.90 max)
        },
        13: {
            title: "Botanical Research",
		    unlocked() { return player.n.trees.gte(1) || getBuyableAmount(this.layer, this.id).gte(1) },
            cost(x) { return new Decimal(5e4).times(Decimal.pow(15, x)) },
            display() {
                return `Doubles leaf generation per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: x${format(buyableEffect(this.layer, this.id))}\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} prestige points`
            },
            canAfford() { return player.p.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.p.points = player.p.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(2, x) },
        },
    },
})
addLayer("n", {
    name: "nature",
    symbol: "N",
    position: 0,
    tabFormat: [
        "main-display",
		"blank",
		["infobox", "one"],
        "prestige-button",
        "blank",
        ["display-text", function() {
            return `Your <b>${formatWhole(player.n.points)}</b> saplings are generating <b>+${format(tmp.n.leafGain)}</b> leaves/sec.`
        }],
        "blank",
        ["bar", "leafBar"],
        "blank",
        ["display-text", function() {
            return `You have <h2 style="color: #228B22; text-shadow: 0px 0px 10px #228B22">${formatWhole(player.n.trees)}</h2> trees, boosting Square gain by <b>${format(tmp.n.treeEffect)}x</b>.`
        }],
        "blank",
        "upgrades",
    ],
    startData() { return {
        unlocked: false,
        points: new Decimal(0), // This is now Saplings!
        leaves: new Decimal(0),
        trees: new Decimal(0),
    }},
    color: "#228B22",
    requires: new Decimal(100), // Squares required for your 1st sapling
    resource: "saplings",
    baseResource: "prestige points",
    baseAmount() { return player.p.points },
	branches: ["p"],
	    componentStyles: {
        "prestige-button"() {
            return {
                "border-radius": "30px 4px 30px 4px",
                "border": "3px solid #a8e6a3",
                "box-shadow": "0 4px 12px rgba(76, 175, 80, 0.45)",
                "min-height": "115px",
                "width": "225px",
                "font-weight": "bold",
            }
        },
    },

    type: "static",
	canBuyMax() {
    return hasMilestone("l3a", 1)
},

    exponent: 1.25, // Static cost scaling (100 * 100^(saplings^1.5) — adjust to taste!)
    base: 1.5, // Cost multiplier per sapling (e.g., 100, 500, 2500...)
    gainMult() {
        let mult = new Decimal(1) // Divides static requirement when > 1
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },

    // --- SAPLINGS -> LEAVES -> TREES ---
    leafGain() {
        if (!player.n.unlocked || player.n.points.lte(0)) return new Decimal(0)
        let gain = player.n.points
        if (hasUpgrade("n", 11)) gain = gain.times(2)
        if (hasUpgrade("n", 12)) gain = gain.times(upgradeEffect("n", 12))
        if (player.l3a && player.l3a.unlocked && tmp.l3a && tmp.l3a.powerEffect) gain = gain.times(tmp.l3a.powerEffect)
	gain = gain.times(buyableEffect("p", 13)) // Hooks up Botanical Research

        // --- LEAVES SOFTCAP ---
        let leafSoftcapStart = new Decimal(1e4) // Softcaps leaves/sec past 10,000
        if (gain.gt(leafSoftcapStart)) {
            gain = leafSoftcapStart.times(gain.div(leafSoftcapStart).pow(0.5))
        }

        return gain
    },

    leafCap() {
        let cap = new Decimal(10).times(Decimal.pow(1.5, player.n.trees))
        if (hasUpgrade("n", 13)) cap = cap.div(upgradeEffect("n", 13))
        return cap
    },
    // DELETE THE OLD treeEffect() THAT WAS HERE!

    bars: {
        leafBar: {
            direction: RIGHT,
            width: 300,
            height: 30,
            progress() { return player.n.leaves.div(tmp.n.leafCap) },
            display() {
                return `${format(player.n.leaves)} / ${format(tmp.n.leafCap)} Leaves`
            },
            fillStyle: {'background-color': "#32CD32"},
        },
    },
    update(diff) {
        if (!player.n.unlocked) return
        player.n.leaves = player.n.leaves.add(tmp.n.leafGain.times(diff))

        if (player.n.leaves.gte(tmp.n.leafCap)) {
            if (hasUpgrade("n", 14)) {
                while (player.n.leaves.gte(tmp.n.leafCap)) {
                    player.n.leaves = player.n.leaves.sub(tmp.n.leafCap)
                    player.n.trees = player.n.trees.add(1)
                }
            } else {
                player.n.leaves = new Decimal(0)
                player.n.trees = player.n.trees.add(1)
            }
        }
    },  
	treeEffect() {
        // Starts at 10 trees, extended by Buyable 11 (+2 per level)
        let softcapStart = new Decimal(10).add(buyableEffect("p", 11))
        // Starts at ^0.5, increased by Buyable 12 (+0.05 per level)
        let softcapExp = new Decimal(0.5).add(buyableEffect("p", 12))
        let effTrees = player.n.trees

        if (effTrees.gt(softcapStart)) {
            effTrees = softcapStart.add(effTrees.sub(softcapStart).pow(softcapExp))
        }

        return Decimal.pow(1.2, effTrees)
    },

    row: 2,
    hotkeys: [
        {key: "n", description: "N: Reset for Saplings", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){ return hasUpgrade("p", 22) || player.n.unlocked },
    upgrades: {
        11: {
            title: "Fertile Soil",
            description: "Saplings produce 2x more leaves.",
            cost: new Decimal(2), // Costs 2 saplings
        },
        12: {
            title: "Forest Ecosystem",
            description: "Trees boost sapling leaf production.",
            cost: new Decimal(3),
            effect() {
                return player.n.trees.add(1).pow(0.75)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Pruning",
            description: "Reduce the leaf requirement for trees based on saplings.",
            cost: new Decimal(5),
            effect() {
                return player.n.points.add(1).pow(0.3)
            },
            effectDisplay() { return "/" + format(upgradeEffect(this.layer, this.id)) },
        },
        14: {
            title: "Overgrowth",
            description: "Grow multiple trees per tick instead of resetting excess leaves to 0.",
            cost: new Decimal(8),
        },
    },
	infoboxes: {
	    one: {
        title: "Nature",
        unlocked() { return player.n ? player.n.points.gte(1) : false },
        body() { return '<i>*Square sees a bunch of grass spawn from just one sapling, which turns into a tree.*</i><br><br><b>Square:</b> "Woah!"<br><b>Atomic:</b> "You can thank Aleph for that."<br><b>Square:</b> "Okay, WHO NOW???"<br><b>Atomic:</b> "The Celestial of Swarms. I\'ve heard she\'s really into nature."<br><i>*Square facepalms. He\'d better get to the sapling making.*</i>' },
        // Optional:
        // unlocked() { return true },
        // titleStyle: { "color": "#00FFFF" },
        // bodyStyle: { "background-color": "#111111" },
    },
	},
			  
})
addLayer("l3a", {
    name: "Layer A",
    symbol: "α",
    position: 0,    
	componentStyles: {
        "prestige-button"() {
            return {
                "border-radius": "8px",
                "border": "3px solid #ffffff",
                "outline": "2px solid rgba(255, 255, 255, 0.45)",
                "outline-offset": "3px",
                "box-shadow": "0 0 16px rgba(255, 255, 255, 0.35)",
                "min-height": "115px",
                "width": "220px",
                "font-weight": "bold",
                "letter-spacing": "1px",
                "text-transform": "uppercase",
            }
        },
		"upgrade"() {
            return {
                "border-radius": "6px",
                "border": "2px solid #ffffff",
                "outline": "1px solid rgba(255, 255, 255, 0.45)",
                "outline-offset": "2px",
            }
        },
    },


    row: 3,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        power: new Decimal(0),
        gen1: new Decimal(0),
        gen2: new Decimal(0),
    }},
    color: "#808080",
    requires: new Decimal(5), // 10 saplings needed to reset for Alpha points
    resource: "alpha points",
    baseResource: "saplings",
    baseAmount() { return player.n ? player.n.points : new Decimal(0) },
    type: "normal",
    exponent: 1.5, // Higher exponent (>1) gives better Alpha point scaling from small static numbers like saplings
    gainMult() {
        let mult = new Decimal(1)
        if (player.l3b && player.l3b.unlocked && tmp.l3b && tmp.l3b.powerEffect) mult = mult.times(tmp.l3b.powerEffect)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    branches: ["n"],
    layerShown() { return (player.n && player.n.unlocked) || (player.l3a && player.l3a.unlocked) },
    powerEffect() {
        return player.l3a.power.add(1).pow(0.45)
    },
    update(diff) {
        if (!player.l3a.unlocked) return
        let g1Total = getBuyableAmount("l3a", 11).add(player.l3a.gen1)
        let g2Total = getBuyableAmount("l3a", 12).add(player.l3a.gen2)
        let g3Total = getBuyableAmount("l3a", 13)

        player.l3a.power = player.l3a.power.add(g1Total.times(buyableEffect("l3a", 11)).times(diff))
        player.l3a.gen1 = player.l3a.gen1.add(g2Total.times(buyableEffect("l3a", 12)).times(diff))
        player.l3a.gen2 = player.l3a.gen2.add(g3Total.times(buyableEffect("l3a", 13)).times(diff))
    },
    tabFormat: [
        "main-display",
		"blank",
		["infobox", "hey"],
        "prestige-button",
        "blank",
        ["display-text", function() {
            return `You have <h2 style="color: #4BDC13">${format(player.l3a.power)}</h2> alpha power, boosting Leaf & Prestige gain by <b>${format(tmp.l3a.powerEffect)}x</b>.`
        }],
        "blank",
		"milestones",
		"blank",
        "buyables",
    ], 
	infoboxes: {
	hey: {
            title: "What the...!?",
            unlocked() { return player.l3a.points.gte(5) },
            body() { return '<i>*Square walks past the settings button again. A tiny pair of eyes peers out from between the gear teeth, frantically waving.*</i><br><br><b>???:</b> "Square, I\'m serious! I tripped over a line of Hept\'s spaghetti code and actually fell inside the settings menu! It\'s super cramped in here!"<br><b>Square:</b> "Sounds like a skill issue."<br><i>*Square calmly walks away while the gear icon aggressively wobbles.*</i><br><b>??? (muffled):</b> "Square!! At least turn the music volume down, it\'s echoing in here!!"' },
        },
	},
    buyables: {
        11: {
            title: "Alpha Generator I",
            cost(x) { return Decimal.pow(2, x) },
            display() {
                let total = getBuyableAmount(this.layer, this.id).add(player.l3a.gen1)
                return `Produces Alpha Power.\n\n` +
                `Amount: ${formatWhole(getBuyableAmount(this.layer, this.id))} (+${format(player.l3a.gen1)})\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} alpha points`
            },
            canAfford() { return player.l3a.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3a.points = player.l3a.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x) },
        },
        12: {
            title: "Alpha Generator II",
            cost(x) { return new Decimal(10).times(Decimal.pow(4, x)) },
            display() {
                let total = getBuyableAmount(this.layer, this.id).add(player.l3a.gen2)
                return `Produces Alpha Generator I.\n\n` +
                `Amount: ${formatWhole(getBuyableAmount(this.layer, this.id))} (+${format(player.l3a.gen2)})\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} alpha points`
            },
            canAfford() { return player.l3a.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3a.points = player.l3a.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x).times(0.2) },
        },
        13: {
            title: "Alpha Generator III",
            cost(x) { return new Decimal(100).times(Decimal.pow(10, x)) },
            display() {
                let total = getBuyableAmount(this.layer, this.id)
                return `Produces Alpha Generator II.\n\n` +
                `Amount: ${formatWhole(total)}\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} alpha points`
            },
            canAfford() { return player.l3a.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3a.points = player.l3a.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x).times(0.1) },
        },
    },
    doReset(resettingLayer) {
        if (resettingLayer == "l3b" || layers[resettingLayer].row > this.row) {
            layerDataReset(this.layer)
        }
    },
	milestones: {
    0: {
        requirementDescription: "1 Alpha Point",
        effectDescription: "Automatically generate Square gain per second.",
        done() { return player.l3a.points.gte(1) },
    },
		   1: {
        requirementDescription: "5 Alpha Points",
        effectDescription: "You can actually bulk buy Saplings now!",
        done() { return player.l3a.points.gte(5) },
    },
},
})

addLayer("l3b", {
    name: "Layer B",
    symbol: "β",
    position: 1,
	    componentStyles: {
        "prestige-button"() {
            return {
                "border-radius": "14px",
                "border": "5px double #ffffff",
                "box-shadow": "inset 0 0 14px rgba(255, 255, 255, 0.3), 0 6px 0 rgba(255, 255, 255, 0.25)",
                "min-height": "120px",
                "width": "230px",
                "font-weight": "bold",
                "letter-spacing": "0.8px",
            }
        },
    },


    row: 3,
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        power: new Decimal(0),
        gen1: new Decimal(0),
        gen2: new Decimal(0),
    }},
    color: "#998266",
    requires: new Decimal(75),
    resource: "beta points",
    baseResource: "alpha points",
    baseAmount() { return player.l3a ? player.l3a.points : new Decimal(0) },
    type: "normal",
    exponent: 0.3,
    gainMult() {
        let mult = new Decimal(1)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    branches: ["l3a"],
    layerShown() { return (player.l3a && player.l3a.unlocked) || (player.l3b && player.l3b.unlocked) },
    powerEffect() {
        return player.l3b.power.add(1).pow(0.35)
    },
    update(diff) {
        if (!player.l3b.unlocked) return
        let g1Total = getBuyableAmount("l3b", 11).add(player.l3b.gen1)
        let g2Total = getBuyableAmount("l3b", 12).add(player.l3b.gen2)
        let g3Total = getBuyableAmount("l3b", 13)

        player.l3b.power = player.l3b.power.add(g1Total.times(buyableEffect("l3b", 11)).times(diff))
        player.l3b.gen1 = player.l3b.gen1.add(g2Total.times(buyableEffect("l3b", 12)).times(diff))
        player.l3b.gen2 = player.l3b.gen2.add(g3Total.times(buyableEffect("l3b", 13)).times(diff))
    },
    tabFormat: [
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", function() {
            return `You have <h2 style="color: #3399FF">${format(player.l3b.power)}</h2> beta power, boosting Alpha Point gain by <b>${format(tmp.l3b.powerEffect)}x</b>.`
        }],
        "blank",
        "buyables",
    ],
    buyables: {
        11: {
            title: "Beta Generator I",
            cost(x) { return Decimal.pow(2, x) },
            display() {
                let total = getBuyableAmount(this.layer, this.id).add(player.l3b.gen1)
                return `Produces Beta Power.\n\n` +
                `Amount: ${formatWhole(getBuyableAmount(this.layer, this.id))} (+${format(player.l3b.gen1)})\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} beta points`
            },
            canAfford() { return player.l3b.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3b.points = player.l3b.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x) },
        },
        12: {
            title: "Beta Generator II",
            cost(x) { return new Decimal(10).times(Decimal.pow(4, x)) },
            display() {
                let total = getBuyableAmount(this.layer, this.id).add(player.l3b.gen2)
                return `Produces Beta Generator I.\n\n` +
                `Amount: ${formatWhole(getBuyableAmount(this.layer, this.id))} (+${format(player.l3b.gen2)})\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} beta points`
            },
            canAfford() { return player.l3b.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3b.points = player.l3b.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x).times(0.2) },
        },
        13: {
            title: "Beta Generator III",
            cost(x) { return new Decimal(100).times(Decimal.pow(10, x)) },
            display() {
                let total = getBuyableAmount(this.layer, this.id)
                return `Produces Beta Generator II.\n\n` +
                `Amount: ${formatWhole(total)}\n` +
                `Production: +${format(total.times(buyableEffect(this.layer, this.id)))}/s\n` +
                `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} beta points`
            },
            canAfford() { return player.l3b.points.gte(tmp[this.layer].buyables[this.id].cost) },
            buy() {
                player.l3b.points = player.l3b.points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) { return Decimal.pow(1.5, x).times(0.1) },
        },
    },
	    onPrestige(gain) {
        doReset("l3a", true)
    },
})
addLayer("emo", {
    name: "Emotion Stances",
    symbol: "🔺",
    position: 1,
    row: 5,
    branches: ["jocus"],
    color: "#ff66cc",
    resource: "Emotional Energy",
    baseResource: "Fun Points",
    baseAmount() { return player.jocus ? player.jocus.points : new Decimal(0) },
    requires: new Decimal(1000),
    type: "normal",
    exponent: 0.5,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
            stance: 0, // 0 = Neutral, 1 = Happy, 2 = Angry, 3 = Sad
        }
    },
    layerShown() {
        if (!player.jocus || !player.emo) return false
        return hasUpgrade("jocus", 14) || player.emo.unlocked
    },
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("emo", 11)) mult = mult.times(2)
        if (hasUpgrade("emo", 12)) mult = mult.times(upgradeEffect("emo", 12))
        return mult
    },

    clickables: {
        // Top vertex of the triangle: HAPPY
        11: {
            title: "HAPPY 😊",
            display() {
                let active = player.emo && player.emo.stance === 1 ? "\n[ACTIVE]" : ""
                return `▲ Boosts Fun Points by <b>${format(this.effect())}x</b>\n▼ Cuts Points by <b>/10</b>${active}`
            },
            effect() {
                if (!player.emo) return new Decimal(1)
                let exp = hasUpgrade("emo", 13) ? 0.85 : 0.6
                return player.emo.points.plus(1).pow(exp)
            },
            canClick() { return player.emo && player.emo.unlocked },
            onClick() { player.emo.stance = (player.emo.stance === 1) ? 0 : 1 },
            style() {
                return {
                    "background-color": (player.emo && player.emo.stance === 1) ? "#ffd700" : "#555555",
                    "width": "150px",
                    "min-height": "110px",
                }
            },
        },
        // Bottom-left vertex: ANGRY
        21: {
            title: "ANGRY 😡",
            display() {
                let active = player.emo && player.emo.stance === 2 ? "\n[ACTIVE]" : ""
                return `▲ Boosts Points by <b>${format(this.effect())}x</b>\n▼ Cuts Lines of Code by <b>/10</b>${active}`
            },
            effect() {
                if (!player.emo) return new Decimal(1)
                let exp = hasUpgrade("emo", 13) ? 2.0 : 1.5
                return player.emo.points.plus(1).pow(exp)
            },
            canClick() { return player.emo && player.emo.unlocked },
            onClick() { player.emo.stance = (player.emo.stance === 2) ? 0 : 2 },
            style() {
                return {
                    "background-color": (player.emo && player.emo.stance === 2) ? "#ff4444" : "#555555",
                    "width": "150px",
                    "min-height": "110px",
                }
            },
        },
        // Bottom-right vertex: SAD
        22: {
            title: "SAD 😢",
            display() {
                let active = player.emo && player.emo.stance === 3 ? "\n[ACTIVE]" : ""
                return `▲ Boosts Lines of Code by <b>${format(this.effect())}x</b>\n▼ Cuts Fun Points by <b>/10</b>${active}`
            },
            effect() {
                if (!player.emo) return new Decimal(1)
                let exp = hasUpgrade("emo", 13) ? 2.5 : 1.75
                return player.emo.points.plus(1).log10().plus(1).pow(exp)
            },
            canClick() { return player.emo && player.emo.unlocked },
            onClick() { player.emo.stance = (player.emo.stance === 3) ? 0 : 3 },
            style() {
                return {
                    "background-color": (player.emo && player.emo.stance === 3) ? "#4499ff" : "#555555",
                    "width": "150px",
                    "min-height": "110px",
                }
            },
        },
    },
    upgrades: {
        11: {
            title: "Mood Swing",
            description: "Double Emotional Energy gain.",
            cost: new Decimal(5),
        },
        12: {
            title: "Emotional Overflow",
            description: "Fun Points boost Emotional Energy gain.",
            cost: new Decimal(25),
            effect() {
                if (!player.jocus) return new Decimal(1)
                return player.jocus.points.plus(1).log10().plus(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "ECSTATIC / FURIOUS / MISERABLE",
            description: "Tier-2 Emotions! Strengthen all 3 Mood Triangle boosts.",
            cost: new Decimal(150),
        },
        14: {
            title: "Emotional Mastery",
            description: "Remove the /10 downside from all Mood Triangle stances.",
            cost: new Decimal(1000),
        },
    },
    tabFormat: [
        ["display-text", () => `<h2>The Mood Triangle</h2>`],
        "blank",
        ["infobox", "triangle"],
        "blank",
        "main-display",
        "prestige-button",
        "blank",
        ["display-text", () => {
            let names = ["Neutral 😐", "HAPPY 😊", "ANGRY 😡", "SAD 😢"]
            let current = player.emo ? names[player.emo.stance] : "Neutral 😐"
            return `Current Emotion: <b>${current}</b><br><span style="font-size:12px; color:#aaa;">HAPPY ➔ beats ➔ ANGRY ➔ beats ➔ SAD ➔ beats ➔ HAPPY</span>`
        }],
        "blank",
		["infobox", "triangle"],
        // Triangle layout: Row 1 has HAPPY centered on top; Row 2 has ANGRY & SAD on the bottom corners
        ["row", [["clickable", 11]]],
        ["display-text", () => `<div style="font-family: monospace; line-height: 1.1; color: #ff66cc;">/ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \\<br>▼ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ▲</div>`],
        ["row", [["clickable", 21], ["display-text", () => `<span style="padding: 0 12px; color: #ff66cc;">➔</span>`], ["clickable", 22]]],
        "blank",
        "upgrades",
    ],
	    infoboxes: {
        triangle: {
            title: "The Mood Triangle",
            body() {
                return `
                <b>Jocus:</b> "Welcome to the Mood Triangle! Pick an emotion—every vibe has a strength AND a weakness!"<br>
                <b>Square:</b> "Happy beats Angry, Angry beats Sad, Sad beats Happy... wait, how does that affect our stats?!"<br>
                <b>Atomic:</b> "Each stance supercharges one resource while cutting another. Switch wisely!"<br><br>
                <i>*Suddenly, the glowing emotion symbols flicker, draining into pale grayscale as a calm figure floats down from the void.*</i><br><br>
                <b>???:</b> "...Noise. Chaos. Clashing colors. You speak loudly for a guest in another's domain, Jocus."<br>
                <b>Jocus:</b> "Well well well, look what the BALANCER cat brought in."<br>
                <b>Hept:</b> "Wait—my scanner can't read any RGB values off them at all. It's completely desaturated... Achroma?!"<br>
                <b>Achroma:</b> "Names carry weight, Hept."<br>
                <b>Square:</b> "Hold on, are you here to help us get out of this trapdoor or side with Jocus?!"<br>
                <b>Achroma:</b> "I'll make peace to this. Maybe SET out the triangle right, and there'll be an escape hole."<br>
                <b>Atomic:</b> "You heard them! Let's figure out these stances and break out of here!"
                `
            },
        },
    },

})
addLayer("root", {
    name: "root",
    symbol: "RT",
    position: 0,
    row: 6,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
	    componentStyles: {
        "prestige-button"() {
            return {
                "background": "linear-gradient(180deg, #031a0e, #003319)",
                "color": "#00ff88",
                "border": "2px solid #00ff88",
                "border-radius": "4px",
                "box-shadow": "0 0 16px rgba(0, 255, 136, 0.55), inset 0 0 10px rgba(0, 255, 136, 0.25)",
                "text-shadow": "0 0 6px #00ff88",
                "font-family": "'Courier New', Courier, monospace",
                "font-weight": "bold",
                "min-height": "120px",
                "width": "240px",
            }
        },
        "infobox"() {
            return {
                "background": "#040d08",
                "color": "#b8ffd9",
                "border": "2px solid #00ff88",
                "border-radius": "4px",
                "box-shadow": "0 0 14px rgba(0, 255, 136, 0.3)",
                "font-family": "'Courier New', Courier, monospace",
            }
        },
        "milestone"() {
            return {
                "background": "#06140c",
                "color": "#ccffe5",
                "border": "1px solid #00cc6a",
                "border-radius": "3px",
                "box-shadow": "0 0 8px rgba(0, 255, 136, 0.2)",
                "font-family": "'Courier New', Courier, monospace",
            }
        },
        "buyable"() {
            return {
                "background": "linear-gradient(180deg, #05170e, #0a2919)",
                "color": "#e6fff2",
                "border": "2px dashed #00ff88",
                "border-radius": "4px",
                "box-shadow": "0 0 12px rgba(0, 255, 136, 0.4), inset 0 0 8px rgba(0, 255, 136, 0.15)",
                "font-family": "'Courier New', Courier, monospace",
                "min-height": "125px",
                "width": "195px",
            }
        },
        "upgrade"() {
            return {
                "background": "#05140c",
                "color": "#d6ffea",
                "border": "2px solid #00e676",
                "border-radius": "4px",
                "box-shadow": "0 0 10px rgba(0, 230, 118, 0.35)",
                "font-family": "'Courier New', Courier, monospace",
                "min-height": "120px",
                "width": "150px",
            }
        },
    },

    color: "#00ff88",
    requires: new Decimal("1e100"),
    resource: "Root Access",
    baseResource: "points",
    baseAmount() { return player.points },
    type: "normal",
    exponent: 0.05, // Low exponent prevents runaway prestige gain
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("root", 13)) mult = mult.times(upgradeEffect("root", 13))
		if (hasUpgrade("space", 22)) mult = mult.times(upgradeEffect("space", 22))
        if (hasChallenge("space", 12)) mult = mult.times(10)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    softcap: new Decimal(100), // Softcaps Root Access gain past 100
    softcapPower: 0.25,
    layerShown() { return (player.root && player.root.unlocked) || player.points.gte("1e90") },

    infoboxes: {
        breach: {
            title: "ROOT_ACCESS_GRANTED",
            body() {
                return `
                <b>Hept:</b> "Found it. Jocus locked the UI layer, not the kernel."<br>
                <b>Atomic:</b> "Wait—you can rewrite the game's math from here!?"<br>
                <b>Square:</b> "Let's patch those softcaps and get out of this void."<br>
                <b>Jocus:</b> "HEY! No fair editing the source code mid-run!! >:("
                `
            },
        },
    },

    milestones: {
        0: {
            requirementDescription: "1 Root Access",
            effectDescription: "Keep Jocus's 'Annihilation' upgrade on Row 6 resets.",
            done() { return player.root.points.gte(1) },
        },
        1: {
            requirementDescription: "3 Root Access",
            effectDescription: "Keep all Jocus and Emo upgrades on Row 6 resets.",
            done() { return player.root.points.gte(3) },
        },
        2: {
            requirementDescription: "10 Root Access",
            effectDescription: "Passively generate 5% of Root Access gain per second.",
            done() { return player.root.points.gte(10) },
        },
    },

    passiveGeneration() {
        return hasMilestone("root", 2) ? 0.05 : 0
    },

    buyables: {
        11: {
            title: "Patch 01: Booster Exponent",
            cost(x) {
                return new Decimal(2).times(new Decimal(2.5).pow(x)).floor()
            },
            display() {
                return `Slightly raise Booster Power's base exponent.<br>
                Current: ^${format(buyableEffect(this.layer, this.id))}<br>
                Cost: ${format(this.cost())} Root Access`
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                // +0.02 per level, capped at ^0.60 (up from ^0.50)
                return new Decimal(0.5).add(x.times(0.02))
            },
            purchaseLimit: 5,
        },
        12: {
            title: "Patch 02: Stance Bypass",
            cost(x) {
                return new Decimal(3).times(new Decimal(3).pow(x)).floor()
            },
            display() {
                return `Reduce Emo Stance 3's division penalty.<br>
                Current Divisor: /${format(buyableEffect(this.layer, this.id))}<br>
                Cost: ${format(this.cost())} Root Access`
            },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                // Shrinks /10 down to /1 over 4 levels
                return new Decimal(10).div(new Decimal(1.78).pow(x)).max(1)
            },
            purchaseLimit: 4,
        },
    },


    upgrades: {
        11: {
            title: "sudo patch --safe",
            description: "Root Access logarithmically boosts Point and Fun Point gain.",
            cost: new Decimal(1),
            effect() {
                // Log10 scaling capped at 1,000x so it never explodes
                return player.root.points.plus(1).log10().plus(1).pow(2).min(1000)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Clean Compile",
            description: "Multiply Hept's Lines of Code gain by 10x.",
            cost: new Decimal(4),
        },
        13: {
            title: "Throttled Kernel",
            description: "Fun Points slightly boost Root Access gain (capped at 5x).",
            cost: new Decimal(12),
            effect() {
                if (!player.jocus) return new Decimal(1)
                return player.jocus.points.plus(1).log10().div(4).plus(1).min(5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
    },

    tabFormat: [
        ["display-text", () => `<h2>Root — System Kernel</h2>`],
        "blank",
        ["infobox", "breach"],
        "blank",
        "main-display",
        "prestige-button",
        "blank",
        "milestones",
        "blank",
        ["display-text", () => `<h3>Live Formula Patches</h3>`],
        "buyables",
        "blank",
        "upgrades",
    ],
})
addLayer("space", {
    name: "space",
    symbol: "SP",
    position: 0,
    row: 7,
    startData() { return {
        unlocked: false,
        points: new Decimal(0), // Space Points (IP)
        spaceifies: new Decimal(0), // Spaceifies (Infinities)
        broken: false, // Break Space (Break Infinity)
        autoTimer: 0,
        autoRoot: false,
        autoJocus: false,
    }},
	    componentStyles: {
        "prestige-button"() {
            return {
                "background": "linear-gradient(135deg, #2b0057, #5900b3, #9900cc, #0077b6)",
                "color": "#ffffff",
                "border": "3px solid #e0aaff",
                "border-radius": "14px",
                "box-shadow": "0 0 18px rgba(184, 77, 255, 0.75), -4px 0 12px rgba(0, 240, 255, 0.45), 4px 0 12px rgba(255, 0, 170, 0.45)",
                "text-shadow": "0 0 6px #ffffff",
                "min-height": "120px",
                "width": "240px",
                "font-weight": "bold",
                "letter-spacing": "0.5px",
            }
        },
        "upgrade"() {
            return {
                "background": "linear-gradient(145deg, #1b0633, #2d0b59, #102a43)",
                "color": "#f3e8ff",
                "border": "2px solid #c77dff",
                "border-radius": "10px",
                "box-shadow": "0 0 10px rgba(184, 77, 255, 0.4), inset 0 0 8px rgba(0, 229, 255, 0.25)",
                "min-height": "120px",
                "width": "140px",
            }
        },
        "buyable"() {
            return {
                "background": "linear-gradient(135deg, #1a0033, #3c096c, #005f73)",
                "color": "#ffffff",
                "border": "2px solid #72efdd",
                "border-radius": "12px",
                "box-shadow": "0 0 14px rgba(114, 239, 221, 0.45), 0 0 22px rgba(184, 77, 255, 0.35)",
                "min-height": "120px",
                "width": "180px",
            }
        },
        "clickable"() {
            return {
                "background": "linear-gradient(135deg, #3a0ca3, #7209b7, #f72585)",
                "color": "#ffffff",
                "border": "2px solid #ff9ebb",
                "border-radius": "10px",
                "box-shadow": "0 0 14px rgba(247, 37, 133, 0.55), 0 0 20px rgba(76, 201, 240, 0.4)",
                "font-weight": "bold",
                "min-height": "95px",
                "width": "175px",
            }
        },
        "challenge"() {
            return {
                "background": "linear-gradient(160deg, #140526, #240046, #0b132b)",
                "color": "#e0aaff",
                "border": "3px double #4cc9f0",
                "border-radius": "14px",
                "box-shadow": "0 0 16px rgba(76, 201, 240, 0.4), inset 0 0 12px rgba(184, 77, 255, 0.35)",
            }
        },
        "microtabs"() {
            return {
                "border": "2px solid #9d4edd",
                "border-radius": "12px",
                "box-shadow": "0 0 15px rgba(157, 78, 221, 0.3)",
                "padding": "10px",
            }
        },
        "tab-button"() {
            return {
                "background": "linear-gradient(90deg, #240046, #3c096c)",
                "color": "#ffffff",
                "border": "2px solid #e0aaff",
                "border-radius": "8px",
                "box-shadow": "0 0 8px rgba(184, 77, 255, 0.5)",
                "font-weight": "bold",
            }
        },
    },

    color: "#b84dff",
    requires: new Decimal("1.79e308"),
    resource: "Spaceify Points",
    baseResource: "points",
    baseAmount() { return player.points },
    type: "custom",
    gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("space", 43)) mult = mult.times(upgradeEffect("space", 43))
        if (hasBuyable("space", 11)) mult = mult.times(buyableEffect("space", 11))
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    getResetGain() {
        if (!player || !player.space) return new Decimal(0)
        if (player.points.lt("1.79e308")) return new Decimal(0)
        let mult = tmp.space ? tmp.space.gainMult : new Decimal(1)
        if (!player.space.broken) return new Decimal(1).times(mult).floor()
        let exp = player.points.log10().div(308).sub(0.75)
        return Decimal.pow(10, exp).times(mult).floor()
    },
    getNextAt() {
        if (!player || !player.space || !player.space.broken) return new Decimal("1.79e308")
        let mult = tmp.space ? tmp.space.gainMult : new Decimal(1)
        let gain = getResetGain("space").plus(1).div(mult)
        let exp = gain.max(1).log10().plus(0.75).times(308)
        return Decimal.pow(10, exp)
    },
    canReset() {
        return player.points.gte("1.79e308")
    },
    prestigeNotify() {
        return canReset("space")
    },
 onPrestige(gain) {
    player.space.spaceifies = player.space.spaceifies.plus(1)
    if (hasUpgrade("space", 23)) {
        player.points = player.points.max("1e10")
        if (player.hept) player.hept.points = player.hept.points.max(100)
    }
},
layerShown() { return (player.space && player.space.unlocked) || player.points.gte("1e300") },
    update(diff) {
        // Upgrade 32: Passive Spaceifies (1 every 5 seconds)
        if (hasUpgrade("space", 32)) {
            player.space.autoTimer += diff
            if (player.space.autoTimer >= 5) {
                let gained = Math.floor(player.space.autoTimer / 5)
                player.space.spaceifies = player.space.spaceifies.plus(gained)
                player.space.autoTimer %= 5
            }
        }

        // Upgrade 41: Kernel Autopilot (100% of Root Access gain per second)
        if (hasUpgrade("space", 41) && player.root && tmp.root && tmp.root.canReset) {
            let rootGain = getResetGain("root")
            if (rootGain.gt(0)) {
                player.root.points = player.root.points.add(rootGain.times(diff))
            }
        }

        // Clickable 21 (SC1 Reward): Auto-Root
        if (hasChallenge("space", 11) && player.space.autoRoot && player.root) {
            for (let id of) {
                if (!hasUpgrade("root", id) && canAffordUpgrade("root", id)) {
                    buyUpg("root", id)
                }
            }
            for (let id of) {
                if (tmp.root.buyables[id].canAfford && getBuyableAmount("root", id).lt(layers.root.buyables[id].purchaseLimit)) {
                    layers.root.buyables[id].buy()
                }
            }
        }

        // Clickable 22 (SC2 Reward): Auto-Jocus
        if (hasChallenge("space", 12) && player.space.autoJocus) {
            if (player.jocus) {
                for (let id of) {
                    if (!hasUpgrade("jocus", id) && canAffordUpgrade("jocus", id)) {
                        buyUpg("jocus", id)
                    }
                }
            }
            if (player.emo) {
                for (let id of) {
                    if (!hasUpgrade("emo", id) && canAffordUpgrade("emo", id)) {
                        buyUpg("emo", id)
                    }
                }
            }
        }
    },


    // AD-style 4x3 Infinity Upgrade Grid (Unlocks downward by column)
    upgrades: {
        // --- ROW 1 ---
        11: {
            title: "Space Time",
            description: "Points gain a multiplier based on time played.",
            cost: new Decimal(1),
            effect() {
                return new Decimal(player.timePlayed).div(60).plus(1).pow(1.5).min(1e6)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Spatial Synergy",
            description: "Spaceifies boost Point gain.",
            cost: new Decimal(1),
            effect() {
                return player.space.spaceifies.plus(1).pow(2).min(1e5)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        13: {
            title: "Void Persistence",
            description: "Keep Jocus and Emo upgrades on Spaceify.",
            cost: new Decimal(2),
        },

        // --- ROW 2 ---
        21: {
            title: "Root Preservation",
            description: "Keep Root Access milestones on Spaceify.",
            cost: new Decimal(3),
            unlocked() { return hasUpgrade("space", 11) },
        },
        22: {
            title: "Unspent Power",
            description: "Unspent Space Points boost Root Access gain.",
            cost: new Decimal(5),
            unlocked() { return hasUpgrade("space", 12) },
            effect() {
                return player.space.points.plus(1).log10().plus(1).pow(2).min(1000)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        23: {
            title: "Starting Spark",
            description: "Start every Spaceify with 1e10 Points and 100 Lines of Code.",
            cost: new Decimal(8),
            unlocked() { return hasUpgrade("space", 13) },
        },

        // --- ROW 3 ---
        31: {
            title: "Booster Overdrive",
            description: "Booster Power boosts Point gain stronger (^1.15).",
            cost: new Decimal(12),
            unlocked() { return hasUpgrade("space", 21) },
        },
        32: {
            title: "Passive Spaceifies",
            description: "Passively gain 1 Spaceify every 5 seconds.",
            cost: new Decimal(20),
            unlocked() { return hasUpgrade("space", 22) },
        },
        33: {
            title: "Stance Mastery",
            description: "All Emo Stance bonuses are 1.5x stronger.",
            cost: new Decimal(30),
            unlocked() { return hasUpgrade("space", 23) },
        },

        // --- ROW 4 ---
        41: {
            title: "Kernel Autopilot",
            description: "Passively generate 100% of Root Access gain per second.",
            cost: new Decimal(50),
            unlocked() { return hasUpgrade("space", 31) },
        },
        42: {
            title: "Celestial Echo",
            description: "Total Space Upgrades bought boost Point gain.",
            cost: new Decimal(75),
            unlocked() { return hasUpgrade("space", 32) },
            effect() {
                return Decimal.pow(3, player.space.upgrades.length)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        43: {
            title: "Space Multiplier",
            description: "Double Space Point gain from all Spaceifies.",
            cost: new Decimal(100),
            unlocked() { return hasUpgrade("space", 33) },
            effect() { return new Decimal(2) },
            effectDisplay() { return "2x" },
        },
    },
    // AD's Repeatable 2x IP Buyable (unlocks after Break Space)
    buyables: {
        11: {
            title: "2x Space Points",
            cost(x) {
                return new Decimal(10).pow(x.plus(1))
            },
            display() {
                return `Double Space Point gain from all sources.<br>
                Current: ${format(buyableEffect(this.layer, this.id))}x<br>
                Cost: ${format(this.cost())} Space Points`
            },
            unlocked() { return player.space.broken },
            canAfford() { return player.space.points.gte(this.cost()) },
            buy() {
                player.space.points = player.space.points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                return Decimal.pow(2, x)
            },
        },
    },

    // Break Space + Autobuyer Toggles
    clickables: {
        11: {
            title() { return player.space.broken ? "SPACE IS BROKEN" : "BREAK SPACE" },
            display() {
                return player.space.broken
                    ? "The 1.79e308 ceiling is shattered! Points and Space Points scale freely."
                    : "Requires all 12 Space Upgrades above."
            },
            canClick() { return !player.space.broken && player.space.upgrades.length >= 12 },
            onClick() { player.space.broken = true },
        },
        21: {
            title() { return `Auto-Root: ${player.space.autoRoot ? "ON" : "OFF"}` },
            display: "Automatically buy Root Access upgrades & patches.",
            unlocked() { return hasChallenge("space", 11) },
            canClick: true,
            onClick() { player.space.autoRoot = !player.space.autoRoot },
        },
        22: {
            title() { return `Auto-Jocus: ${player.space.autoJocus ? "ON" : "OFF"}` },
            display: "Automatically buy Jocus & Emo upgrades.",
            unlocked() { return hasChallenge("space", 12) },
            canClick: true,
            onClick() { player.space.autoJocus = !player.space.autoJocus },
        },
    },

    // AD-style Space Challenges (Infinity Challenges)
    challenges: {
        11: {
            name: "SC1: Gravity Well",
            challengeDescription: "Point gain is raised to ^0.5, and Emo stances are disabled.",
            goalDescription: "1.79e308 Points",
            rewardDescription: "Unlock Auto-Root and boost Point gain by 1,000x.",
            goal: new Decimal("1.79e308"),
            currencyDisplayName: "points",
            currencyInternalName: "points",
            canComplete() { return player.points.gte("1.79e308") },
            unlocked() { return player.space.broken },
        },
        12: {
            name: "SC2: Void Interference",
            challengeDescription: "Booster Power and Lines of Code are divided by 1e20.",
            goalDescription: "1.79e308 Points",
            rewardDescription: "Unlock Auto-Jocus and multiply Root Access gain by 10x.",
            goal: new Decimal("1.79e308"),
            currencyDisplayName: "points",
            currencyInternalName: "points",
            canComplete() { return player.points.gte("1.79e308") },
            unlocked() { return hasChallenge("space", 11) },
        },
    },

    // Subtabs just like Antimatter Dimensions!
    microtabs: {
        stuff: {
            "Upgrades": {
                content: [
                    "blank",
                    ["display-text", () => `<h3>Space Upgrades (4x3)</h3>`],
                    "upgrades",
                    "blank",
                    "buyables",
                    "blank",
                    ["clickable", 11],
                ],
            },
            "Autobuyers": {
                unlocked() { return hasChallenge("space", 11) },
                content: [
                    "blank",
                    ["display-text", () => `<h3>Space Autobuyers</h3>`],
                    ["row", [["clickable", 21], ["clickable", 22]]],
                ],
            },
            "Challenges": {
                unlocked() { return player.space.broken },
                content: [
                    "blank",
                    ["display-text", () => `<h3>Space Challenges</h3>`],
                    "challenges",
                ],
            },
        },
    },

    tabFormat: [
        ["display-text", () => `You have <b>${formatWhole(player.space.points)}</b> Spaceify Points and <b>${formatWhole(player.space.spaceifies)}</b> Spaceifies.`],
        "blank",
        "prestige-button",
        "blank",
        ["microtabs", "stuff"],
    ],
})

// --------------NON-RESSETABLE------------------------------------------------
addLayer("h", {
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    color: "white",
    resource: "achievement power",
    row: "side",
	branches: ["s"],
	type: "none",
    tooltip() {
        return ("The Hub")
    },
    achievementPopups: true,
    achievements: {
        11: {
            name: "First Square!",
            done() { return player.s.points.gte(1) },
            tooltip: "Get 1 square.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        12: {
            name: "Where are you going with those?!",
            done() { return player.points.gte(20) },
            tooltip: "Get your first 20 points.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        13: {
            name: "I'm having Dejá Vú.",
            done() { return player.p.points.gte(1) },
            tooltip: "Prestige ONCE.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        14: {
            name: "10 ISN'T a lot.",
            done() { return player.p.points.gte(10) },
            tooltip: "Get 10 unspent prestige points.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        15: {
            name: "WE ARE WE ARE TE─",
            done() { return player.s.points.gte(1e4) },
            tooltip: "Get 1e4 Squares. Don't question the title if I were you.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        16: {
            name: "Is BOOSTERS okay???",
            done() { return player.b.points.gte(1) },
            tooltip: "Drain all your PP for 1 BOOSTER POWER",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        17: {
            name: "lemme cook",
            done() { return player.p.points.gte(50) },
            tooltip: "Gain 50 prestige points respectively",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        18: {
            name: "Looks like Saplings will appear.",
            done() { return player.n.points.gte(1) },
            tooltip: "Unlock Saplings.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        19: {
            name: "Look, Aleph! I planted a tree!",
            done() { return player.n.trees.gte(1) },
            tooltip: "Plant 1 Tree (It only needs 10 leaves.)",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
        21: {
            name: "I square-ify you :3",
            done() { return player.n.points.gte(3) },
            tooltip: "Gain 3 Saplings... Unspent.",
            onComplete() { player.h.points = player.h.points.add(1) },
        },
		22: {
			name: "I regeret this early...",
			done() { return player.l3a.points.gte(1) },
			tooltip: "Gain 1 Alpha. I remember The Generator Tree...",
			onComplete() { player.h.points = player.h.points.add(1) },

    },
	},

         microtabs: {
        stuff: {
            "Achievements": {
                content: [
                    "blank",
                    ["display-text", function() { return "Achievements: " + player.h.achievements.length + "/" + (Object.keys(tmp.h.achievements).length - 2) }],
                    "blank",
                    "blank",
                    "achievements",
                ],
            },
            "Statistics": {
                        content: [
                            "blank",
                            ["display-text", "See all stuff here!"],
                            "blank",
                            ["display-text", function() { return "Total Time Played: " + formatTime(player.timePlayed) }],
                            "blank",
                            ["bar", "prestigeProgress"],
                            "blank",
                            ["bar", "spaceifyProgress"],
                            "blank",

                    ["display-text", function() {
                        let p = player.points
                        if (p.lte(0)) return "If every point were a Planck volume, you wouldn't have anything yet."
                        if (p.gte("1e100000")) {
                            let secs = Decimal.div(p.log10(), 3)
                            return "If you wrote 3 numbers a second, it would take you " + formatTime(secs) + " to write down your point amount."
                        }
                        if (p.lt("2.82e9")) return "If every point were " + format(Decimal.div("2.82e9", p)) + " cubic attometers, you would have enough to make a proton."
                        if (p.lt("2.82e18")) return "If every point were " + format(Decimal.div("2.82e18", p)) + " cubic zeptometers, you would have enough to make a proton."
                        if (p.lt("2.82e27")) return "If every point were " + format(Decimal.div("2.82e27", p)) + " cubic yoctometers, you would have enough to make a proton."
                        if (p.lt("6.68e59")) return "If every point were " + format(Decimal.div("6.68e59", p)) + " Planck volumes, you would have enough to make a proton."

                        const tiers = [
                            ["2.37e62", "6.68e59", "protons"],
                            ["1.71e75", "2.37e62", "nuclei"],
                            ["1.18e84", "1.71e75", "Hydrogen atoms"],
                            ["2.13e88", "1.18e84", "viruses"],
                            ["1.47e94", "2.13e88", "red blood cells"],
                            ["1.18e97", "1.47e94", "grains of sand"],
                            ["8.42e98", "1.18e97", "grains of rice"],
                            ["1.78e101", "8.42e98", "teaspoons"],
                            ["2.37e104", "1.78e101", "bottles of wine"],
                            ["5.92e107", "2.37e104", "fridge-freezers"],
                            ["6.16e110", "5.92e107", "Olympic-sized swimming pools"],
                            ["7.81e112", "6.16e110", "Great Pyramids of Giza"],
                            ["1.18e117", "7.81e112", "Great Walls of China"],
                            ["1.07e122", "1.18e117", "large asteroids"],
                            ["2.56e125", "1.07e122", "dwarf planets"],
                            ["3.62e128", "2.56e125", "Earths"],
                            ["3.34e131", "3.62e128", "Jupiters"],
                            ["1.18e137", "3.34e131", "Suns"],
                            ["1.89e141", "1.18e137", "red giant stars"],
                            ["4.02e149", "1.89e141", "hypergiant stars"],
                            ["4.02e152", "4.02e149", "nebulas"],
                            ["7.81e159", "4.02e152", "Oort clouds"],
                            ["7.81e165", "7.81e159", "Local Bubbles"],
                            ["1.18e173", "7.81e165", "galaxies"],
                            ["2.37e177", "1.18e173", "Local Groups"],
                            ["8.05e184", "2.37e177", "Sculptor Voids"],
                            ["2.37e217", "8.05e184", "observable universes"],
                            ["4.26e412", "2.37e217", "Normal Dimensions"],
                        ]

                        for (let [limit, divisor, name] of tiers) {
                            if (p.lt(limit)) {
                                return "If every point were a Planck volume, you would have enough to make " + format(p.div(divisor)) + " " + name + "."
                            }
                        }
                        return "If every point were a Planck volume, you would have enough to make " + format(p.div("4.26e412")) + " Infinity Dimensions."
                    }],
                ],
            },
        },
    }, // <--- Make sure there is a comma after the closing brace of microtabs!
bars: {
        prestigeProgress: {
    direction: RIGHT,
    width: 300,
    height: 30,
progress() {
    return player.s.points.div(25).min(1)
},

    display() {
        return "Prestige Progress: " + format(player.s.points) + " / 25"
    },
    fillStyle: {
        "background-color": "#0088FF" // Changed to blue
    },
    baseStyle: { "background-color": "#222222" },
    textStyle: { "color": "#FFFFFF" }, // Fixed "colour" -> "color" (white reads better on blue)
     },
	        spaceifyProgress: {
            direction: RIGHT,
            width: 300,
            height: 30,
            progress() {
                return player.points.max(1).log10().div(308.25).min(1)
            },
            display() {
                return "Spaceify Progress: " + format(player.points) + " / 1.79e308"
            },
            fillStyle: {
                "background-color": "#3B0066" // Dark purple
            },
            baseStyle: { "background-color": "#111111" }, // Slightly darker track for contrast
            textStyle: { "color": "#FFFFFF" },
        },
},
    tabFormat: [
        ["microtabs", "stuff"],
    ],
})
addLayer("sq", {
    name: "Square, Celestial of Squares",
    symbol: "⯀",
    position: 1,
	tooltip() {
		return ("Square, Celestial of Science")
	},
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    infoboxes: {
        guide: {
            title: "Square, Celestial of Science (1). // CREDIT TO ICECREAMDUDES FOR THE FEATURE OF CELESTIALS //",
            body() { return "This celestial HAS been helping Atomic, and would research on all things he found. Quite obvious since... he has a science badge. :P" },
        },
    },    
	tabFormat: [
        "main-display",
        "blank",
        ["infobox", "guide"],
        "blank",
        "milestones",
        "blank",
        "upgrades",
        "blank",
        "challenges",
    ],

    color: "#00FFFF",
    resource: "square power",    
	gainMult() {
        let mult = new Decimal(1)
        if (hasUpgrade("sq", 12)) mult = mult.times(upgradeEffect("sq", 12))
        return mult
    },

    type: "none",
	    componentStyles: {
        "upgrade"() {
            return {
                "border-radius": "2px",
                "border": "4px double #ffffff",
                "outline": "1px solid rgba(255, 255, 255, 0.45)",
                "outline-offset": "-5px",
                "font-family": "monospace",
            }
        },
    },

    row: 4,
    branches: ["s"],
    layerShown() { return hasUpgrade("p", 13) || (player.sq && player.sq.unlocked) },
    update(diff) {
    if (!player.sq.unlocked && hasUpgrade("p", 13)) {
        player.sq.unlocked = true
    }
    let gen = new Decimal(0)
    if (hasMilestone("sq", 1)) gen = gen.add(1)
    if (hasUpgrade("sq", 11)) gen = gen.add(1)
    player.sq.points = player.sq.points.add(gen.times(tmp.sq.gainMult).times(diff))
},
    milestones: {
        0: {
            requirementDescription: "10 Prestige Points",
            effectDescription: "Unlock SOME Square upgrades",
            done() { return player.p.points.gte(10) }
        },
        1: {
            requirementDescription: "1e4 Squares",
            effectDescription: "Generate 1 square power per second.",
            done() { return player.s.points.gte(10000) },
            unlocked() { return hasMilestone("sq", 0) }
        },
    },
    upgrades: {
        11: {
            title: "Seriously?",
            description: "Okay, +1/s. How do we know? I'm crazy.",
            cost: new Decimal(30)
        },
		12: {
			title: "PRESTIGE POINTS BOOST SQUARE POWER (whyyy)",
			description: "Prestige Points boost Square Power.",
			cost: new Decimal(75),
			effect() {
               return player.p.points.add(1).pow(0.5) },
			effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" }

        },
	},
    challenges: {
    11: {
    name: "Square's Rooters",
    challengeDescription: "Entering resets all pre-Hept layers. Point gain is rooted by ^0.75. Reach the goal to finish.",
    goalDescription: "Only just ONE THOUSAND points.",
    rewardDescription: "Boosts point gain based on Square Power. Boost lines of code by x5.", // Updated text
    rewardEffect() {
        let eff = player.sq.points.add(1).pow(0.75) // Adjust formula as needed
        return eff
    },
    rewardDisplay() {
        return format(challengeEffect(this.layer, this.id)) + "x"
    },
    canComplete() { return player.points.gte(1e3) },
    // ... rest of your challenge code
            unlocked() { return hasUpgrade("hept", 12) },            
			onEnter() {
                player.points = new Decimal(10)
                for (let layer in layers) {
                    if (typeof layers[layer].row === "number" && layers[layer].row >= 0 && layers[layer].row < 4) {
                        layerDataReset(layer)
                    }
                }
            },
            onExit() {
                player.points = new Decimal(10)
                for (let layer in layers) {
                    if (typeof layers[layer].row === "number" && layers[layer].row >= 0 && layers[layer].row < 4) {
                        layerDataReset(layer)
                    }
                }
            },
        },
    },
    doReset(resettingLayer) {
        if (resettingLayer == "p" || resettingLayer == "s") return;
        layerDataReset("sq", ["unlocked", "milestones", "upgrades"])
    }
})

addLayer("b", {
    name: "Boosters",
    symbol: "B",

    position: 1,
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#6e64c4",
    resource: "booster power",
    type: "none",
    row: 1,
    branches: ["p"],
    layerShown() {
        return hasUpgrade("p", 21) || (player.b && player.b.unlocked)
    },
    update(diff) {
        if (!player.b.unlocked && hasUpgrade("p", 21)) {
            player.b.unlocked = true
        }
    },
	    tabFormat: [
        ["infobox", "objection"],
        "main-display",
        "blank",
        "clickables",
        "blank",
        "buyables",
    ],
    infoboxes: {
        objection: {
            title: "A strange machine",
            body() {
                return `*Square finds something solid. It must be another machine, but different.*<br>
                Square: "Atomic!! What is this?"<br>
                Atomic: "Interesting... It looks like it's designed to amplify your Prestige energy."<br>
                Square: "So if I feed my Prestige Points into it, I get Booster Power?"<br>
                Atomic: "Exactly. Let's power it up and see what it can do!"`
            },
        },
    },

    clickables: {
        11: {
            title: "Convert Prestige Points",
            display() {
                return `Convert all your Prestige Points into <b>${formatWhole(getBoosterPowerGain())}</b> booster power.`
            },
            canClick() {
                return getBoosterPowerGain().gte(1)
            },
            onClick() {
                let gain = getBoosterPowerGain()
                player.p.points = new Decimal(0)
                player.b.points = player.b.points.add(gain)
            },
        },
    },
    buyables: {
        11: {
            title: "Booster I",
            cost(x) {
                return new Decimal(10).times(Decimal.pow(3, x))
            },
            display() {
                return `Multiplies Square gain by x2.5 per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: x${format(buyableEffect(this.layer, this.id))}\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} booster power`
            },
            canAfford() {
                return player[this.layer].points.gte(tmp[this.layer].buyables[this.id].cost)
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                return Decimal.pow(2.5, x)
            },
        },
        12: {
            title: "Booster II",
            cost(x) {
                return new Decimal(50).times(Decimal.pow(4, x))
            },
            display() {
                return `Multiplies Prestige Points by x2 per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: x${format(buyableEffect(this.layer, this.id))}\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} booster power`
            },
            canAfford() {
                return player[this.layer].points.gte(tmp[this.layer].buyables[this.id].cost)
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                return Decimal.pow(2, x)
            },
        },
        13: {
            title: "Booster III",
            cost(x) {
                return new Decimal(250).times(Decimal.pow(5, x))
            },
            display() {
                return `Multiplies Booster Power conversion by x1.75 per level.\n\n` +
                    `Level: ${formatWhole(getBuyableAmount(this.layer, this.id))}\n` +
                    `Effect: x${format(buyableEffect(this.layer, this.id))}\n` +
                    `Cost: ${format(tmp[this.layer].buyables[this.id].cost)} booster power`
            },
            canAfford() {
                return player[this.layer].points.gte(tmp[this.layer].buyables[this.id].cost)
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(tmp[this.layer].buyables[this.id].cost)
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                return Decimal.pow(1.75, x)
            },
        },
    },
	doReset(resettingLayer) {
    if (layers[resettingLayer].row <= this.row) return
    layerDataReset(this.layer)
},
})


addLayer("dev", {
    name: "Dev Tools",
    symbol: "~",
    position: 0,
    row: "side",
    color: "#ff4444",
    startData() { return {
        unlocked: true,
        points: new Decimal(0),
    }},
    type: "none",
    layerShown() { return player.devMode },
    tabFormat: [
        ["display-text", function() { return "Dev Speed: " + format(player.devSpeed || 1) + "x" }],
        "blank",
        "clickables",
    ],
    clickables: {
        11: {
            title: "Speed: 1x",
            canClick() { return true },
            onClick() { player.devSpeed = 1 },
        },
        12: {
            title: "Speed: 10x",
            canClick() { return true },
            onClick() { player.devSpeed = 10 },
        },
        13: {
            title: "Speed: 100x",
            canClick() { return true },
            onClick() { player.devSpeed = 100 },
        },
        21: {
            title: "x10 Points",
            canClick() { return true },
            onClick() { player.points = player.points.times(10) },
        },
        22: {
            title: "x10 Prestige",
            canClick() { return true },
            onClick() { player.p.points = player.p.points.times(10) },
        },
        23: {
            title: "Unlock Boosters",
            canClick() { return true },
            onClick() { player.b.unlocked = true },
        },
    },
})
addLayer("atomic", {
    name: "Atomic",
    symbol: "※",
    position: 1,
    row: "side",
    color: "#510080",
    resource: "atomic energy",
    type: "none",
    tooltip() { return "Atomic, Celestial of OTHER Science" },
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
        selectedCelestial: "sq",
    }},
    infoboxes: {
        guide: {
            title: "Atomic, Celestial of Science",
            body() { return "Keeping track of every element. Using her tech, she can detect celestials anywhere." },
        },
    },
    microtabs: {
        stuff: {
            "Lab": {
                content: [
                    "blank",
                    ["infobox", "guide"],
                    "blank",
                    "milestones",
                    "blank",
                    "upgrades",
                ],
            },
            "Hall of Celestials": {
                content: [
                    "blank",
                    ["display-text", function() {
                        let count = 1 + (player.sq.unlocked ? 1 : 0)
                        return `<h2 style="color: #b366ff; text-shadow: 0 0 10px #510080;">Hall of Celestials</h2>` +
                               `<div style="color: #cccccc; margin-top: 4px;">Celestials Detected: <b>${count} / 4</b></div>`
                    }],
                    "blank",
                    ["row", [
                        ["clickable", 11],
                        "blank",
                        ["clickable", 12],
						"blank",
						["clickable", 13],
						"blank",
						["clickable", 14],
                    ]],
                    "blank",
                    ["display-text", function() {
                        let sel = player.atomic.selectedCelestial

                        if (sel === "sq") {
                            return player.sq.unlocked
                                ? `<div style="border: 2px solid #00FFFF; padding: 14px; border-radius: 10px; max-width: 440px; background: #07191f; box-shadow: 0 0 15px rgba(0,255,255,0.25);">
                                    <b style="color: #00FFFF; font-size: 17px;">⯀ Square — Celestial of Science</b><br>
                                    <span style="color: #80ffff; font-size: 12px;">STATUS: ACTIVE • ROW 4</span><br><br>
                                    Atomic's lab partner. Armed with a science badge, he researches basic geometry and square power.
                                   </div>`
                                : `<div style="border: 1px solid #444; padding: 14px; border-radius: 10px; max-width: 440px; background: #111; color: #777;">
                                    <b style="font-size: 16px;">??? — Undetected Celestial</b><br><br>
                                    <i>Unlock Requirement:</i> Buy Prestige Upgrade 13 ("Oh dear, this again.").
                                   </div>`
                        }

                        if (sel === "atomic") {
                            return `<div style="border: 2px solid #b366ff; padding: 14px; border-radius: 10px; max-width: 440px; background: #160724; box-shadow: 0 0 15px rgba(179,102,255,0.25);">
                                <b style="color: #d999ff; font-size: 17px;">※ Atomic — Celestial of OTHER Science</b><br>
                                <span style="color: #b366ff; font-size: 12px;">STATUS: ACTIVE • SIDE ROW</span><br><br>
                                Keeper of the periodic elements and builder of the Celestial Lab. Uses her tech to detect Celestials anywhere.
                            </div>` }
                              if (sel === "hept") {
                        if (player.hept && player.hept.unlocked) {
                            return `<div style="border: 2px solid #a6a6a6; padding: 14px; border-radius: 10px; max-width: 440px; background: #1e1e1e; box-shadow: 0 0 15px rgba(180,180,180,0.25);">
                                <b style="color: #d9d9d9; font-size: 17px;">&gt;_ Hept — Celestial of Code</b><br>
                                <span style="color: #a6a6a6; font-size: 12px;">STATUS: ACTIVE • ROW 4</span><br><br>
                                Thanks to Lai'tela, there is now a legendary coder who takes care of the system.
                            </div>`
                        }
                        return `<div style="border: 1px solid #555; padding: 14px; border-radius: 10px; max-width: 440px; background: #141414; color: #888;">
                            <b style="font-size: 16px;">??? — Undetected Celestial</b><br><br>
                            <i>Unlock Requirement:</i> Something to do with 'Omega Layers'
                        </div>`
                    }
					if (sel === "jocus") {
                    if (player.jocus && player.jocus.unlocked) {
                        return `<div style="border: 2px solid #ffdd33; padding: 14px; border-radius: 10px; max-width: 440px; background: #262000; box-shadow: 0 0 15px rgba(255,221,51,0.25);">
                            <b style="color: #ffdd33; font-size: 17px;">☺ Jocus — Celestial of Fun</b><br>
                            <span style="color: #ffe666; font-size: 12px;">STATUS: ANOMALY • ROW 5</span><br><br>
                            A chaotic prankster who pranks people and makes traps. Works with Cante.
                        </div>`
                    }
                    return `<div style="border: 1px solid #555; padding: 14px; border-radius: 10px; max-width: 440px; background: #141414; color: #888;">
                        <b style="font-size: 16px;">??? — Undetected Celestial</b><br><br>
                        <i>Unlock Requirement:</i> Something to do with a hidden button and 'Hept's Reality'...
                    </div>`
                }

                    return ""
                }],
                ],
            },
        },
    },
    clickables: {
        11: {
            title() { return player.sq.unlocked ? "⯀<br>Square" : "???<br>Locked" },
            display() { return player.sq.unlocked ? "Celestial of Science" : "Undetected" },
            canClick() { return true },
            onClick() { player.atomic.selectedCelestial = "sq" },
            style() {
                let active = player.atomic.selectedCelestial === "sq"
                return {
                    "background-color": player.sq.unlocked ? "#003333" : "#181818",
                    "color": player.sq.unlocked ? "#00FFFF" : "#666666",
                    "border": active ? "2px solid #FFFFFF" : "1px solid #00FFFF",
                    "border-radius": "12px",
                    "width": "135px",
                    "height": "75px",
                    "box-shadow": player.sq.unlocked ? "0 0 10px rgba(0,255,255,0.4)" : "none",
                }
            },
        },
        12: {
            title: "※<br>Atomic",
            display: "OTHER Science",
            canClick() { return true },
            onClick() { player.atomic.selectedCelestial = "atomic" },
            style() {
                let active = player.atomic.selectedCelestial === "atomic"
                return {
                    "background-color": "#2a0044",
                    "color": "#d999ff",
                    "border": active ? "2px solid #FFFFFF" : "1px solid #b366ff",
                    "border-radius": "12px",
                    "width": "135px",
                    "height": "75px",
                    "box-shadow": "0 0 10px rgba(179,102,255,0.5)",
                }
            },
        }, 
        13: {
            title() { return (player.hept && player.hept.unlocked) ? "&gt;_<br>Hept" : "???<br>Locked" },
            display() { return (player.hept && player.hept.unlocked) ? "Celestial of Code" : "Undetected" },
            canClick() { return true },
            onClick() { player.atomic.selectedCelestial = "hept" },
            style() {
                let unlocked = player.hept && player.hept.unlocked
                let active = player.atomic.selectedCelestial === "hept"
                return {
                    "background-color": unlocked ? "#2b2b2b" : "#181818",
                    "color": unlocked ? "#d9d9d9" : "#666666",
                    "border": active ? "2px solid #FFFFFF" : "1px solid #a6a6a6",
                    "border-radius": "12px",
                    "width": "135px",
                    "height": "75px",
                    "box-shadow": unlocked ? "0 0 10px rgba(180,180,180,0.4)" : "none",
                }
            },
        },
		        14: {
            title() { return (player.jocus && player.jocus.unlocked) ? "☺<br>Jocus" : "???<br>Locked" },
            display() { return (player.jocus && player.jocus.unlocked) ? "Celestial of Fun" : "Undetected" },
            canClick() { return true },
            onClick() { player.atomic.selectedCelestial = "jocus" },
            style() {
                let unlocked = player.jocus && player.jocus.unlocked
                let active = player.atomic.selectedCelestial === "jocus"
                return {
                    "background-color": unlocked ? "#332b00" : "#181818",
                    "color": unlocked ? "#ffdd33" : "#666666",
                    "border": active ? "2px solid #FFFFFF" : "1px solid #ffdd33",
                    "border-radius": "12px",
                    "width": "135px",
                    "height": "75px",
                    "box-shadow": unlocked ? "0 0 10px rgba(255,221,51,0.4)" : "none",
                }
            },
        },


    },
    tabFormat: [
        "main-display",
        "blank",
        ["microtabs", "stuff"],
    ],
    layerShown() { return player.n.points.gte(1) || player.atomic.unlocked },
    update(diff) {
        if (!player.atomic.unlocked && player.n.points.gte(1)) {
            player.atomic.unlocked = true
        }
    },
})
	addLayer("hept", {
    name: "Hept",
    symbol: ">_",
    position: 1,
    row: 4,
	branches: ["l3b"],
    startData() {
        return {
            unlocked: false,
            points: new Decimal(0),
        }
    },
    color: "#a6a6a6",
    resource: "lines of code",
    type: "none",
layerShown() { return player.hept && player.hept.unlocked },
update(diff) {
    if (!player.hept) return
    let pastRow3 = (player.l3b && player.l3b.points.gte(100))
    if (!player.hept.unlocked && pastRow3) {
        player.hept.unlocked = true
    }
    if (player.hept.unlocked) {
        let gain = new Decimal(0.1)
        if (hasUpgrade("hept", 11)) gain = gain.times(upgradeEffect("hept", 11))
        if (hasChallenge("sq", 11)) gain = gain.times(5)
        if (hasUpgrade("jocus", 13)) gain = gain.times(upgradeEffect("jocus", 13))
        if (hasUpgrade("root", 12)) gain = gain.times(10)
        if (inChallenge("space", 12)) gain = gain.div(1e20)
        if (player.emo && player.emo.stance === 3) {
            let eff = clickableEffect("emo", 22)
            if (hasUpgrade("space", 33)) eff = eff.times(1.5)
            gain = gain.times(eff)
        }
        if (player.emo && player.emo.stance === 2 && !hasUpgrade("emo", 14)) gain = gain.div(10)
        player.hept.points = player.hept.points.add(gain.times(diff))
    }
},
challenges: {
        11: {
            name: "Hept's Reality",
            challengeDescription: "Something's off about this. >:P",
            goalDescription: "1e15 points",
            rewardDescription: "???",
            canComplete: function() { return player.points.gte("1e15") },
            unlocked() { return hasUpgrade("hept", 13) },
        },
    },

    upgrades: {
        11: {
            title: "Syntax Highlighter",
            description: "Triple lines of code generation.",
            cost: new Decimal(10),
            effect() { return new Decimal(3) },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        12: {
            title: "Compile Reality",
            description: "Unlock Square's Reality in Square's Celestial layer.",
            cost: new Decimal(50),
        },
		13: {
			title: "owowowo",
			description: "<i>Title by col45654</i><br> x2 Lines of Code gain, and unlock a new tab.",
			cost: new Decimal(1000),
		},
    },
    tabFormat: {
		"Main": {
		content: [
        ["display-text", () => `<h2>Hept — Celestial of Code</h2>`],
        "blank",
        "main-display",
        "blank",
        ["display-text", () => `<div style="border: 1px solid #a6a6a6; padding: 12px; width: 420px; text-align: left; font-family: monospace; color: #33ff33;">
            > system_status: ONLINE<br>
            > compiling lines of code...<br>
            ${hasUpgrade("hept", 12) ? "> ALERT: Square's Reality unlocked in Square (⯀)." : "Try asking Hept REALLY nicely for a challenge."}
        </div>`],
        "blank",
        "upgrades",
			],
			},
		"Console": {
			content: [
			"challenges",
				],
		},
	},
})
addLayer("jocus", {
    name: "Jocus",
    symbol: "☺",
    position: 0,
    row: 5,
    branches: ["hept"],
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#ffff00",
    resource: "fun points",
    type: "none",
    layerShown() { 
        if (!player.hept) return false
        return inChallenge("hept", 11) || hasChallenge("hept", 11) 
    },
    update(diff) {

			        if (hasUpgrade("jocus", 15)) {
            const preJocusLayers = ["s", "p", "b", "n", "l3a", "l3b"] // replace with your exact pre-row-5 layer IDs
            for (const id of preJocusLayers) {
                if (player[id] && tmp[id] && tmp[id].canReset) {
                    let resetGain = getResetGain(id)
                    if (resetGain.gt(0)) {
                        player[id].points = player[id].points.add(resetGain.times(diff))
                    }
                }
            }
        }

    if (inChallenge("hept", 11) || hasChallenge("hept", 11)) {
        if (!player.jocus.unlocked) player.jocus.unlocked = true
        let gain = new Decimal(1)
        if (hasUpgrade("jocus", 11)) gain = gain.times(3)
        if (hasUpgrade("root", 11)) gain = gain.times(upgradeEffect("root", 11))
        if (player.emo && player.emo.stance === 1) {
            let eff = clickableEffect("emo", 11)
            if (hasUpgrade("space", 33)) eff = eff.times(1.5)
            gain = gain.times(eff)
        }
        if (player.emo && player.emo.stance === 3 && !hasUpgrade("emo", 14)) {
            let div = hasBuyable("root", 12) ? buyableEffect("root", 12) : new Decimal(10)
            gain = gain.div(div)
        }
        player.jocus.points = player.jocus.points.add(gain.times(diff)) // <-- FIXED: runs after all multipliers/divisors
    }


        }
    },
    infoboxes: {
        haha: {
            title: "HAHAHAHA!",
            body() {
                return `
                <b>Square:</b> "There must be something we missed, but what?"<br>
                <b>Atomic:</b> "Wait—check the top-left corner of the screen. Why is the Options gear glowing?"<br>
                <b>Hept:</b> "Hold on, let me inspect the source code... wait. That's not part of my repository!"<br><br>
                <i>*A giant trapdoor opens beneath Square, Hept, and Atomic.*</i><br><br>
                <b>Hept:</b> <i>"Ohh dang."</i><br>
                <b>Atomic:</b> "NOT AGAIN—"<br>
                <i>*They all scream and fall straight down into the void.*</i><br><br>
                <i>*They seem to be surrounded by emotion symbols.*</i><br><br>
                <b>Jocus:</b> "HAHAHAHA! GOTCHA!! :D"<br>
                <b>Jocus:</b> "I've been hiding inside that secret Options button this ENTIRE time! Seriously, none of you checked the UI code?! Even for you three.. well four if you count that meditating celestial, people who FELL for my trap, that was way too easy!"<br>
                <b>Square:</b> "You again!? Have you LOST your mind or something!?"<br>
                <b>Atomic:</b> "We won't fall for you manipulating us into different emotions, Jocus!"<br>
                <b>Jocus:</b> "Don't care. I'll manipulate you in smash bros, anyways."<br>
                <b>Hept:</b> "We can't get back unless we fight our way out, guys! Come on! And also rescue that celestial too."
                `
            },
        },
    },

    upgrades: {
        11: {
            title: "Wrong Game, Right Vibe",
            description: "<i>Crossover from Celestial Incremental!</i><br>Triple Fun Point generation.",
            cost: new Decimal(10),
        },
        12: {
            title: "Reality Bending",
            description: "Power Point gain by ^1.33333333...",
            cost: new Decimal(30),
        },
        13: {
            title: "Cross-Dimensional Compile",
            description: "Fun Points boost Hept's Lines of Code generation.",
            cost: new Decimal(100),
            effect() {
                if (!player.jocus) return new Decimal(1)
                return player.jocus.points.plus(1).log10().plus(1)
            },
            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
        },
        14: {
            title: "Pure Chaos",
            description: "Fun Points boost Point generation.",
            cost: new Decimal(300),
            effect() {
                if (!player.jocus) return new Decimal(1)
                return player.jocus.points.plus(1).pow(2)
            },
			            effectDisplay() { return format(upgradeEffect(this.layer, this.id)) + "x" },
		},
		15: {
			title: "Annihilation",
			description: "Automate every single gain before this very row.",
			cost: new Decimal(1000),
        },
    },
    tabFormat: [
        ["display-text", () => `<h2>Jocus — Celestial of Fun</h2>`],
        ["display-text", () => `<i style="color: #ff66cc;">[Crossover Guest from Celestial Incremental]</i>`],
		"blank",
		["infobox", "haha"],
        "blank",
        "main-display",
        "blank",
        "upgrades",
    ],
    doReset(resettingLayer) {
        if (layers[resettingLayer].row <= 4) return
        layerDataReset("jocus", ["unlocked"])
    },

})
//------------------------------SUB-CURRENCY--------------------------------

function getBoosterPowerGain() {
    if (player.p.points.lt(100)) return new Decimal(0)
    let gain = player.p.points.div(100).pow(0.5)
    // Apply Booster III effect (buyable 13 in layer "b")
    gain = gain.times(buyableEffect("b", 13))
    return gain.floor()
}
