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
		16: {
			title: "Square of Returns",
			description: "×3 Point gain. Meh.",
			cost: new Decimal(250),
unlocked() { return hasMilestone("sq", 0) }
		},
			
    },
})
// 1. Change "s" to "p" on your Prestige layer (around line 83)
addLayer("p", {
    name: "prestige", // optional, only used in a few places, If absent it just uses the layer id.
    symbol: "P", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: false,
        points: new Decimal(0),
    }},
    color: "#3293A8", // Teal-ish.
    requires: new Decimal(10), // Can be a function that takes requirement increases into account
    resource: "prestige points", // Name of prestige currency
    baseResource: "squares", // Name of resource prestige is based on
    baseAmount() { return player.s.points }, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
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
            },
        },
    }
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
                "Savebank": {
                    content: [
                        "blank",
                        ["display-text", "Click a preset save below to load that point in the game."],
                        "blank",
                        "clickables",
                    ],
                },
            },
        },
        clickables: {
            11: {
                title: "v0.1: Prestige Unlocked",
                display: "Load a save right after unlocking Prestige.",
                canClick() { return true },
                onClick() {
                    importSave("eyJ0YWIiOiJvcHRpb25zLXRhYiIsIm5hdlRhYiI6InRyZWUtdGFiIiwidGltZSI6MTc5NjQ3MTgwMzA1Miwibm90aWZ5Ijp7fSwidmVyc2lvblR5cGUiOiJ0aGVzcXVhcmV0cmVlIiwidmVyc2lvbiI6IjAuMiIsInRpbWVQbGF5ZWQiOjI4MjcuNjg2NTg2NjA3MzYwNCwia2VlcEdvaW5nIjpmYWxzZSwiaGFzTmFOIjpmYWxzZSwicG9pbnRzIjoiMCIsInN1YnRhYnMiOnsiY2hhbmdlbG9nLXRhYiI6e30sImgiOnsic3R1ZmYiOiJTYXZlYmFuayJ9fSwibGFzdFNhZmVUYWIiOiJzIiwiaW5mb2JveGVzIjp7InNxIjp7Imd1aWRlIjpmYWxzZX19LCJpbmZvLXRhYiI6eyJ1bmxvY2tlZCI6dHJ1ZSwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjI4MjcuNjg2NTg2NjA3MzYwNCwiZm9yY2VUb29sdGlwIjpmYWxzZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7fSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiJ9LCJvcHRpb25zLXRhYiI6eyJ1bmxvY2tlZCI6dHJ1ZSwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjI4MjcuNjg2NTg2NjA3MzYwNCwiZm9yY2VUb29sdGlwIjpmYWxzZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7fSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiJ9LCJjaGFuZ2Vsb2ctdGFiIjp7InVubG9ja2VkIjp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6MjgyNy42ODY1ODY2MDczNjA0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sInMiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjAiLCJ0b3RhbCI6IjEiLCJiZXN0IjoiMSIsInJlc2V0VGltZSI6NTcuNjc4NjUxMzQ4OTIwODk0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sInAiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjEiLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6MjgyNy42ODY1ODY2MDczNjA0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sImgiOnsidW5sb2NrZWQiOnRydWUsInBvaW50cyI6IjEiLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMSIsInJlc2V0VGltZSI6MjgyNy42ODY1ODY2MDczNjA0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnsiMTEiOiIifSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6WyIxMSJdLCJjaGFsbGVuZ2VzIjp7fSwiZ3JpZCI6e30sInByZXZUYWIiOiIifSwic3EiOnsidW5sb2NrZWQiOmZhbHNlLCJwb2ludHMiOiIwIiwidG90YWwiOiIwIiwiYmVzdCI6IjAiLCJyZXNldFRpbWUiOjI4MjcuNjg2NTg2NjA3MzYwNCwiZm9yY2VUb29sdGlwIjpmYWxzZSwiYnV5YWJsZXMiOnt9LCJub1Jlc3BlY0NvbmZpcm0iOmZhbHNlLCJjbGlja2FibGVzIjp7fSwic3BlbnRPbkJ1eWFibGVzIjoiMCIsInVwZ3JhZGVzIjpbXSwibWlsZXN0b25lcyI6W10sImxhc3RNaWxlc3RvbmUiOm51bGwsImFjaGlldmVtZW50cyI6W10sImNoYWxsZW5nZXMiOnt9LCJncmlkIjp7fSwicHJldlRhYiI6IiIsImFjdGl2ZUNoYWxsZW5nZSI6bnVsbH0sImJsYW5rIjp7InVubG9ja2VkIjp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6MjgyNy42ODY1ODY2MDczNjA0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn0sInRyZWUtdGFiIjp7InVubG9ja2VkIjp0cnVlLCJ0b3RhbCI6IjAiLCJiZXN0IjoiMCIsInJlc2V0VGltZSI6MjgyNy42ODY1ODY2MDczNjA0LCJmb3JjZVRvb2x0aXAiOmZhbHNlLCJidXlhYmxlcyI6e30sIm5vUmVzcGVjQ29uZmlybSI6ZmFsc2UsImNsaWNrYWJsZXMiOnt9LCJzcGVudE9uQnV5YWJsZXMiOiIwIiwidXBncmFkZXMiOltdLCJtaWxlc3RvbmVzIjpbXSwibGFzdE1pbGVzdG9uZSI6bnVsbCwiYWNoaWV2ZW1lbnRzIjpbXSwiY2hhbGxlbmdlcyI6e30sImdyaWQiOnt9LCJwcmV2VGFiIjoiIn19")
                },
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
		return ("Square, celestial of Science")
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
    ],
    color: "#00FFFF",
    resource: "square power",
    type: "none",
    row: 0,
    branches: ["s"],
    layerShown() { return hasUpgrade("p", 13) || (player.sq && player.sq.unlocked) },
    update(diff) {
        if (!player.sq.unlocked && hasUpgrade("p", 13)) {
            player.sq.unlocked = true
        }
        if (hasMilestone("sq", 1)) {
            player.sq.points = player.sq.points.add(new Decimal(1).times(diff))
        }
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
        // Add upgrades or buyables here
    },
    doReset(resettingLayer) {
        if (layers[resettingLayer].row <= this.row) return;
        layerDataReset("sq", ["unlocked", "milestones"])
    },
})
