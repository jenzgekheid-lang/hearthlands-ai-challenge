# Tournament: scheduled

Game version 254. Written for: scheduled 254.

- scheduled: hearthlands-ai-challenge, commit 5fc2de7

Maps 20261030, 777, 4242, 31, each twice (sides swapped), up to 60 game minutes (1x). 147 s.

Switches: the table defaults (src/data/rules.js).

Each game ends with the script's own game log: what it may know (its own side, and what happened to it or what it saw). Times are game min:sec.

| Opponent | Won | Lost | Undecided |
|---|---|---|---|
| original game NPC | 3 | 0 | 5 |

War and gold over all games (scheduled / opponents): buildings taken 64 / 0, killed 180 / 205, gold at the end (stock + vaults) 65 / 209, stuck towns 3 / 2.

## Games

Each row: buildings / military / land tiles / soldiers / people at the minute shown. First: game minute of the first smelter, smith, weaponsmith, barracks, tower, castle (- = never).

### Map 31: scheduled (Gold) vs original game NPC: undecided

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 22/4/2015/10/40 | 29/6/2719/10/50 |
| 30 | 37/6/2855/23/76 | 55/12/3703/26/74 |
| 45 | 37/6/2855/25/54 | 73/23/6747/49/85 |
| 60 | 37/6/2855/24/34 | 80/27/9046/47/91 |
| first | 10 11 15 15 21 - | 14 16 18 20 23 42 |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, forest 2, saw 2, guard 3, house 3, military 3, guard x2 4, house2 4, military x2 4, forest x2 5, hunter 5, wood x2 5, coalmine 6, ironmine 6, smelter 10, smith 11, quarry x2 12, saw x2 13, barracks 15, weaponsmith 15, farm 16, soldier 16, waterhut 16, hunter x2 17, mill 17, bakery 18, pigfarm 18, house x2 19, butcher 21, tower 21, fisher 22, tower x2 24, coalmine x2 25, house2 x2 27.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, guard 2, house2 2, military 2, forest 3, guard x2 3, military x2 3, saw 3, coalmine 4, quarry x2 4, wood x2 4, fisher 6, waterhut 7, house 8, ironmine 8, farm 9, mill 9, bakery 10, farm x2 12, pigfarm 13, smelter 14, house x2 15, hunter 15, smith 16, weaponsmith 18, barracks 20, soldier 20, saw x2 21, tower 23, butcher 24, tower x2 25, goldmine 26, goldsmelter 26, vault 27, vault x2 27, coalmine x2 28, house2 x2 28, ironmine x2 28, barracks x2 29, goldmine x2 32, weaponsmith x2 32, stonemine 37, smelter x2 38, castle 42, armorer 49, hunter x2 50.

Stock at minutes 15/30/45 (scheduled): pick 2/2/2, hammer 0/0/0, shovel 1/1/1, plank 13/17/17, stone 4/8/8.

War and gold at the end: scheduled: took 0, lost 0, killed 22, fallen 52, gold 0 in stock + 0 in vaults, STUCK (town stopped growing). original game NPC: took 0, lost 0, killed 52, fallen 22, gold 2 in stock + 66 in vaults.

At the end (what scheduled could see): enemy buildings known 18 (military 3); soldiers outside buildings 16 (bowmen 4); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: quarry 1, coalmine 2, ironmine 1.

Growth (what scheduled could see): last new building at minute 28; waiting: No free ground to plant in range inside your border x2; No stone in range inside your border x1; Waiting for iron ore x1; spare tools in stock: pick 2, hammer 0, shovel 1, axe 0, saw 0.

Soldiers every 5 min: 10 10 10 13 22 23 22 17 25 24 22 24 (original game NPC: 10 10 10 16 21 26 36 41 49 48 44 47).

First army orders (game min:sec): 13:06 armyTarget sword=10; 13:06 armyTarget spear=4; 13:06 armyTarget bow=6; 24:54 armyTarget sword=18; 24:54 armyTarget spear=8; 24:54 armyTarget bow=12; 27:04 attack 11 soldiers -> building 148; 30:16 attack 9 soldiers -> building 80; 37:46 attack 11 soldiers -> building 148; 45:40 attack 11 soldiers -> building 148; 50:08 attack 10 soldiers -> building 148.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 5 min, 2–26: settlers: No free settlers and every bed taken: build houses.
- 4 min, 12–42: orders: The order "sendUnit" was sent 31 times this minute: send it only when something changes.
- 34 min, 13–50: stall: smith: waiting for coal 100% of the last 5 minutes.
- 1 min, 16: stall: coal mine: needs bread or fish or meat 60% of the last 5 minutes.
- 14 min, 17–60: carriers: smith: waiting for coal 100% of the last 10 minutes while 6 lie in stock: too few carriers. Build more houses.
- 14 min, 17–60: carriers: weaponsmith: waiting for coal 77% of the last 10 minutes while 6 lie in stock: too few carriers. Build more houses.
- 4 min, 17–20: stall: barracks: waiting for weapons from the weaponsmith 77% of the last 5 minutes.
- 1 min, 18: carriers: mill: waiting for grain 88% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 6 min, 19–24: stall: weaponsmith: waiting for coal 72% of the last 5 minutes.
- 1 min, 21: stall: pig farm: waiting for grain 69% of the last 5 minutes.
- 36 min, 22–58: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 31 min, 25–55: stall: iron mine: deposit worn out 94% of the last 5 minutes.
- 29 min, 32–60: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 6 min, 32–49: army: Lost 5 soldiers in the last 5 minutes.
- 5 min, 56–60: carriers: smelter: waiting for iron ore 91% of the last 10 minutes while 4 lie in stock: too few carriers. Build more houses.
- 1 min, 56: stall: coal mine: deposit worn out 95% of the last 5 minutes.
- 4 min, 57–60: stall: woodcutter: log pile full, waiting for carriers 100% of the last 5 minutes.
- 1 min, 59: stall: farm: grain pile full, waiting for carriers 100% of the last 5 minutes.
- 1 min, 60: stall: sawmill: output pile full, waiting for carriers 100% of the last 5 minutes.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 18 | 19 | 11 | 2 | 0 | 5 | 0 | 0 | 0 | 0 | 12 | 15 | 0 | 0 | 0 | 0 | 1 | 2 | 26 | 2015 | 6102 |
| 30 | 31 | 16 | 8 | 10 | 16 | 31 | 20 | 22 | 14 | 2 | 6 | 19 | 0 | 0 | 1 | 0 | 0 | 37 | 120 | 2855 | 9185 |
| 45 | 31 | 16 | 8 | 10 | 16 | 32 | 20 | 21 | 14 | 6 | 1 | 20 | 0 | 0 | 0 | 0 | 0 | 17 | 123 | 2855 | 9323 |
| 60 | 31 | 16 | 8 | 18 | 0 | 31 | 20 | 20 | 8 | 6 | 4 | 7 | 0 | 0 | 3 | 1 | 2 | 0 | 112 | 2855 | 9461 |

At the end: buildings (built+sites) guard 4, house 3, house2 3, quarry 2, wood 2, forest 2, saw 2, hunter 2, coalmine 2, tower 2, hq 1, ironmine 1, smelter 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, pigfarm 1, bakery 1, butcher 1, fisher 1.
People: worker 23, soldier 16, carrier 4, digger 2, builder 2, geologist 2, explorer 1; beds 90. Soldiers: sword 11, bow 4, spear 1.

Goods produced in the game: coal 171, grain 170, water 162, log 145, meat 144, flour 124, stone 119, plank 118, bread 116, ironore 90, iron 86, sword 47, pig 26, bow 18, fish 16, spear 7, pick 4, axe 1, saw 1, shovel 1.
Goods consumed in the game: coal 165, grain 150, water 142, stone 129, plank 126, log 118, flour 116, bread 116, meat 113, ironore 86, iron 79, sword 44, bow 18, pig 16, pick 7, spear 6, fish 4, axe 3, hammer 3, shovel 2, saw 2, scythe 1, rod 1.

What the buildings did (share of their time after being built):
- hq (60 building-min): Idle 100%
- quarry (108 building-min): No stone in range inside your border 40%, Stone pile full, nothing needs it right now 22%, Cutting stone 19%, Bringing stone to the pile 10%, Stone pile full, waiting for carriers 8%
- wood (115 building-min): Log pile full, nothing needs it right now 51%, Felling a tree 23%, Log pile full, waiting for carriers 20%, Bringing a log to the pile 5%, Worker picking up an axe 0%
- forest (114 building-min): No free ground to plant in range inside your border 70%, Planting a sapling 29%, Worker picking up a shovel 0%, Working 0%, Idle 0%
- saw (105 building-min): Output pile full, nothing needs it right now 57%, Output pile full, waiting for carriers 24%, Sawing planks 14%, Stacking outside 3%, Waiting for logs 1%
- house (138 building-min): Idle 100%
- guard (221 building-min): Idle 100%, Soldiers on the way 0%
- house2 (122 building-min): Idle 100%
- hunter (99 building-min): Meat pile full, nothing needs it right now 41%, Hunting 17%, Meat pile full, waiting for carriers 16%, Bringing meat to the pile 14%, Needs a worker with a bow 10%
- coalmine (90 building-min): Deposit worn out: finding little coal 54%, Deposit thinning: mining coal 20%, Mining coal 9%, Needs bread or fish or meat: mining stopped 6%, Bringing coal out 5%
- ironmine (54 building-min): Deposit worn out: finding little iron ore 67%, Deposit thinning: mining iron ore 10%, Mining iron ore 6%, Iron ore pile full, nothing needs it right now 6%, Bringing iron ore out 4%
- smelter (51 building-min): Output pile full, nothing needs it right now 26%, Waiting for iron ore 22%, Smelting iron 21%, Waiting for coal 18%, Output pile full, waiting for carriers 7%
- smith (50 building-min): Waiting for coal 97%, Forging pickaxe 1%, Stacking outside 0%, Worker picking up a hammer 0%, Forging saw 0%
- weaponsmith (46 building-min): Waiting for coal 75%, Forging sword 13%, Forging bow 5%, Stacking outside 4%, Forging spear 2%
- barracks (45 building-min): Waiting for weapons from the weaponsmith 58%, Weapons on the way 39%, Training soldiers 2%
- waterhut (45 building-min): Water pile full, nothing needs it right now 47%, Water pile full, waiting for carriers 25%, Fetching water 15%, Bringing water to the pile 13%, Worker on the way 0%
- farm (44 building-min): Grain pile full, nothing needs it right now 32%, Sowing a field 24%, Harvesting grain 17%, Grain pile full, waiting for carriers 16%, Bringing grain to the pile 8%
- mill (44 building-min): Output pile full, nothing needs it right now 46%, Output pile full, waiting for carriers 26%, Grinding flour 16%, Stacking outside 7%, Waiting for grain 4%
- pigfarm (43 building-min): Output pile full, nothing needs it right now 57%, Output pile full, waiting for carriers 20%, Raising a pig 14%, Waiting for grain 7%, Stacking outside 2%
- bakery (42 building-min): Baking bread 62%, Output pile full, nothing needs it right now 14%, Waiting for flour 12%, Stacking outside 7%, Output pile full, waiting for carriers 3%
- tower (76 building-min): Idle 99%, Soldiers on the way 1%, Waiting for a soldier 0%
- butcher (39 building-min): Output pile full, nothing needs it right now 65%, Output pile full, waiting for carriers 26%, Waiting for pigs 3%, Butchering 3%, Stacking outside 1%
- fisher (38 building-min): Fish pile full, nothing needs it right now 69%, Fish pile full, waiting for carriers 26%, Fishing 3%, Worker picking up a fishing rod 2%, Bringing a fish to the pile 1%

Building sites, time per state (site-min): Builders at work 11, Leveling the ground 9, Waiting for a digger 6, Waiting for a builder 6, Waiting for materials 1.

Build order (placed at min:sec, finished at): quarry 0:02→0:32, wood 0:34→1:00, forest 0:46→1:19, saw 1:02→1:46, house 1:14→2:03, guard 1:30→2:21, house2 2:26→3:27, guard 2:36→3:48, wood 3:38→4:13, hunter 3:40→4:36, forest 4:00→4:51, coalmine 4:40→5:18, ironmine 5:00→5:33, guard 5:24→5:56, guard 6:24→7:00, smelter 8:10→9:08, smith 9:44→10:25, quarry 11:02→11:40, saw 12:16→12:58, weaponsmith 13:04→14:12, barracks 13:46→14:48, waterhut 14:14→15:09, farm 14:52→15:47, mill 15:36→16:24, hunter 15:38→16:42, pigfarm 16:12→17:20, bakery 16:54→17:57, house 17:36→18:36, tower 18:36→20:26, butcher 19:30→20:58, house 20:10→21:23, fisher 21:00→21:44, tower 21:50→23:29, coalmine 24:10→24:52, house2 24:58→26:13, house2 26:44→27:53.

Orders given: sendUnit 451, place 36, armyTarget 6, attack 5, release 5, profession 3, toolKeep 1. None refused.

People changing jobs: new carrier 89, carrier -> soldier 66, carrier -> worker 22, new worker 1, carrier -> explorer 1, carrier -> geologist 1.

People's orders (7323 in all, 6961 done): geologist geo 449, worker rest farm 354, worker gather farm 353, worker mine coalmine 296, worker rest forest 252, worker gather forest 250, worker rest coalmine 180, worker rest waterhut 163, worker gather waterhut 162, worker mine ironmine 158, worker eat coalmine 157, worker rest wood 147, worker gather wood 145, carrier haul grain farm -> mill 130. Not done (outcome: times): failed: nothing left to search there ×324; ended: the person is gone (became a soldier, defeated or removed) ×8.

Fights and contact: attacked enemy buildings 7 times (first 27:04); killed spear 7, bow 6, sword 8, banner 1; lost people bow 15, sword 32, spear 5; first saw player 2 at 7:00.

Your notes (3 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×3 15:00–45:00 v256 builder frontier: posts 6, staffed 6, mines 2/1, barracks 1, soldiers 17, carriers 24, idle 17.


Script: 1893 turns, 0.2 ms average, worst 7 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 31: scheduled (Blue) vs original game NPC: undecided

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 26/4/2075/11/39 | 36/6/2771/10/60 |
| 30 | 33/4/2096/15/36 | 61/9/4498/11/90 |
| 45 | 33/4/2096/19/32 | 75/12/6845/25/107 |
| 60 | 32/4/2040/18/31 | 82/19/11319/33/101 |
| first | 9 10 13 14 - - | 8 9 17 20 43 42 |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, forest 2, saw 2, guard 3, house 3, military 3, house2 4, guard x2 5, hunter 5, military x2 5, wood x2 5, coalmine 6, ironmine 6, forest x2 7, smelter 9, quarry x2 10, smith 10, saw x2 11, weaponsmith 13, barracks 14, ironmine x2 14, soldier 14, farm 15, waterhut 15, bakery 16, mill 16, pigfarm 17, house x2 18, butcher 19, coalmine x2 25.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, guard 2, house2 2, military 2, coalmine 3, fisher 3, saw 3, wood x2 3, forest 4, guard x2 4, military x2 4, quarry x2 4, ironmine 6, waterhut 6, house 8, smelter 8, smith 9, farm 10, house x2 11, mill 11, saw x2 11, bakery 12, coalmine x2 13, ironmine x2 13, smelter x2 14, farm x2 15, forest x2 15, pigfarm 16, weaponsmith 17, butcher 18, armorer 20, barracks 20, soldier 20, weaponsmith x2 20, stonemine 25, goldmine 27, goldsmelter 28, vault 28, barracks x2 29, vault x2 29, hunter 30, mill x2 31, bakery x2 32, house2 x2 32, pigfarm x2 33, goldmine x2 34, castle 42, fisher x2 43, tower 43, tower x2 46.

Stock at minutes 15/30/45 (scheduled): pick 1/2/2, hammer 0/1/1, shovel 0/1/1, plank 17/17/17, stone 5/16/16.

War and gold at the end: scheduled: took 1, lost 0, killed 16, fallen 21, gold 0 in stock + 0 in vaults, STUCK (town stopped growing). original game NPC: took 0, lost 1, killed 21, fallen 16, gold 0 in stock + 39 in vaults.

At the end (what scheduled could see): enemy buildings known 18 (military 5); soldiers outside buildings 13 (bowmen 5); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: ironmine 1.

Growth (what scheduled could see): last new building at minute 25; waiting: No free ground to plant in range inside your border x2; Needs bread or fish or meat x1; Waiting for a free settler to train x1; spare tools in stock: pick 2, hammer 1, shovel 1, axe 2, saw 1.

Soldiers every 5 min: 10 10 11 15 16 15 19 19 19 18 18 18 (original game NPC: 10 10 10 11 11 11 17 22 25 24 29 33).

First army orders (game min:sec): 11:28 armyTarget sword=10; 11:28 armyTarget spear=4; 11:28 armyTarget bow=6; 22:18 attack 11 soldiers -> building 158; 24:56 armyTarget sword=18; 24:56 armyTarget spear=8; 24:56 armyTarget bow=12; 25:54 attack 8 soldiers -> building 236; 48:36 march 4 soldiers -> 223,156.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 5 min, 2–27: settlers: No free settlers and every bed taken: build houses.
- 1 min, 7: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 13 min, 12–25: stall: smith: waiting for coal 100% of the last 5 minutes.
- 9 min, 15–25: stall: weaponsmith: waiting for coal 64% of the last 5 minutes.
- 2 min, 15–17: stall: coal mine: needs bread or fish or meat 86% of the last 5 minutes.
- 6 min, 16–31: stall: barracks: waiting for weapons from the weaponsmith 61% of the last 5 minutes.
- 6 min, 21–30: carriers: smith: waiting for coal 89% of the last 10 minutes while 19 lie in stock: too few carriers. Build more houses.
- 1 min, 21: carriers: weaponsmith: waiting for coal 79% of the last 10 minutes while 7 lie in stock: too few carriers. Build more houses.
- 10 min, 21–31: stall: butcher: needs a worker with an axe 62% of the last 5 minutes.
- 24 min, 26–54: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 2 min, 28–32: army: Lost 5 soldiers in the last 5 minutes.
- 30 min, 30–60: stall: quarry: stone pile full, waiting for carriers 100% of the last 5 minutes.
- 30 min, 30–60: stall: woodcutter: log pile full, waiting for carriers 100% of the last 5 minutes.
- 28 min, 32–60: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 26 min, 35–60: settlers: No free settlers: build houses.
- 25 min, 36–60: weapons: 20 weapons lie unused: the barracks needs free settlers (build houses).
- 24 min, 37–60: carriers: bakery: waiting for flour 81% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 22 min, 38–59: carriers: smelter: waiting for iron ore 77% of the last 10 minutes while 16 lie in stock: too few carriers. Build more houses.
- 11 min, 39–60: stall: sawmill: output pile full, waiting for carriers 100% of the last 5 minutes.
- 7 min, 46–53: carriers: weaponsmith: waiting for iron 73% of the last 10 minutes while 9 lie in stock: too few carriers. Build more houses.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 20 | 19 | 11 | 0 | 0 | 4 | 7 | 0 | 0 | 0 | 19 | 20 | 0 | 0 | 0 | 0 | 0 | 3 | 47 | 2075 | 6809 |
| 30 | 40 | 16 | 16 | 0 | 11 | 23 | 20 | 21 | 8 | 19 | 14 | 12 | 0 | 0 | 7 | 0 | 1 | 0 | 140 | 2096 | 7765 |
| 45 | 40 | 16 | 16 | 0 | 2 | 21 | 18 | 15 | 8 | 23 | 16 | 7 | 0 | 0 | 9 | 3 | 4 | 0 | 138 | 2096 | 7769 |
| 60 | 40 | 21 | 21 | 0 | 1 | 19 | 17 | 15 | 8 | 27 | 16 | 14 | 0 | 0 | 10 | 4 | 6 | 0 | 143 | 2040 | 7769 |

At the end: buildings (built+sites) guard 4, wood 3, house 3, quarry 2, forest 2, saw 2, coalmine 2, ironmine 2, hq 1, house2 1, hunter 1, smelter 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, bakery 1, pigfarm 1.
People: worker 22, soldier 13, digger 2, builder 2, geologist 2, carrier 2, explorer 1; beds 50. Soldiers: sword 6, bow 5, spear 2.

Goods produced in the game: coal 157, log 134, meat 117, stone 104, plank 98, grain 91, ironore 88, water 85, iron 72, flour 60, bread 52, sword 25, pig 16, bow 12, spear 10, pick 5, axe 3, saw 2, shovel 1.
Goods consumed in the game: coal 130, plank 106, stone 106, log 98, meat 98, grain 76, ironore 72, water 68, iron 58, flour 52, bread 51, sword 16, pick 8, bow 8, pig 8, fish 6, spear 6, axe 4, hammer 3, shovel 2, saw 2, scythe 1.
Goods lost in the game: meat 8, coal 6.
Goods captured in the game: meat 8, coal 6, plank 5, stone 5.

What the buildings did (share of their time after being built):
- hq (60 building-min): Idle 100%
- quarry (110 building-min): Stone pile full, waiting for carriers 63%, Cutting stone 17%, Stone pile full, nothing needs it right now 10%, Bringing stone to the pile 9%, Worker picking up a pickaxe 0%
- wood (163 building-min): Log pile full, waiting for carriers 64%, Felling a tree 18%, Log pile full, nothing needs it right now 10%, Bringing a log to the pile 7%, Worker picking up an axe 0%
- forest (113 building-min): No free ground to plant in range inside your border 66%, Planting a sapling 34%, Worker picking up a shovel 0%, Working 0%, Idle 0%
- saw (108 building-min): Output pile full, waiting for carriers 67%, Output pile full, nothing needs it right now 18%, Sawing planks 11%, Stacking outside 2%, Worker picking up a saw 1%
- house (140 building-min): Idle 100%
- guard (222 building-min): Idle 100%, Soldiers on the way 0%, Waiting for a soldier 0%
- house2 (56 building-min): Idle 100%
- hunter (56 building-min): Meat pile full, waiting for carriers 49%, Hunting 23%, Bringing meat to the pile 16%, Meat pile full, nothing needs it right now 7%, No game in range inside your border 6%
- coalmine (90 building-min): Coal pile full, waiting for carriers 31%, Needs bread or fish or meat: mining stopped 20%, Deposit thinning: mining coal 18%, Mining coal 18%, Deposit worn out: finding little coal 5%
- ironmine (101 building-min): Iron ore pile full, waiting for carriers 51%, Deposit worn out: finding little iron ore 20%, Iron ore pile full, nothing needs it right now 12%, Deposit thinning: mining iron ore 8%, Mining iron ore 5%
- smelter (52 building-min): Waiting for iron ore 49%, Smelting iron 18%, Output pile full, waiting for carriers 13%, Output pile full, nothing needs it right now 13%, Stacking outside 4%
- smith (51 building-min): All tool targets met 60%, Waiting for coal 37%, Forging pickaxe 1%, Forging axe 1%, Stacking outside 1%
- weaponsmith (47 building-min): Output pile full, waiting for carriers 32%, Waiting for iron 29%, Waiting for coal 22%, Forging sword 7%, Forging bow 3%
- barracks (47 building-min): Waiting for a free settler to train 55%, Waiting for weapons from the weaponsmith 25%, Weapons on the way 18%, Training soldiers 2%, Idle 0%
- waterhut (46 building-min): Water pile full, waiting for carriers 71%, Fetching water 10%, Bringing water to the pile 9%, Water pile full, nothing needs it right now 9%, Worker on the way 0%
- farm (45 building-min): Grain pile full, waiting for carriers 71%, Sowing a field 13%, Harvesting grain 10%, Bringing grain to the pile 5%, Worker picking up a scythe 1%
- mill (45 building-min): Output pile full, waiting for carriers 73%, Output pile full, nothing needs it right now 10%, Grinding flour 7%, Waiting for grain 6%, Stacking outside 4%
- bakery (44 building-min): Waiting for flour 63%, Baking bread 26%, Output pile full, nothing needs it right now 5%, Stacking outside 3%, Output pile full, waiting for carriers 1%
- pigfarm (43 building-min): Output pile full, waiting for carriers 78%, Raising a pig 8%, Output pile full, nothing needs it right now 6%, Waiting for grain 5%, Stacking outside 1%
- butcher (30 building-min): Output pile full, waiting for carriers 45%, Needs a worker with an axe 36%, Waiting for pigs 15%, Butchering 2%, Worker picking up an axe 1%

Building sites, time per state (site-min): Builders at work 9, Waiting for a builder 7, Waiting for a digger 6, Leveling the ground 6, Waiting for materials 2.

Build order (placed at min:sec, finished at): quarry 0:02→0:29, wood 0:32→0:59, forest 0:44→1:13, saw 1:02→1:33, house 1:14→2:04, guard 1:30→2:37, house2 2:26→3:41, guard 2:42→4:05, hunter 3:52→4:20, wood 4:04→4:32, guard 4:08→4:53, coalmine 4:32→5:27, ironmine 4:46→5:42, forest 5:00→6:01, guard 5:28→6:27, smelter 6:52→8:03, smith 8:12→9:04, quarry 9:16→9:46, saw 9:58→10:41, wood 11:02→11:51, weaponsmith 11:26→12:47, barracks 12:00→13:25, ironmine 12:04→13:41, waterhut 12:48→14:02, farm 13:26→14:46, mill 14:02→15:04, bakery 14:50→15:45, pigfarm 15:40→16:49, house 16:26→17:09, butcher 17:38→18:19, house 20:14→20:50, coalmine 23:50→24:55.

Demolished or burned: weaponsmith (burned) 26:36, butcher (burned) 48:01.

Orders given: sendUnit 164, place 32, armyTarget 6, profession 3, attack 2, release 2, toolKeep 1, march 1. None refused.

People changing jobs: new carrier 50, carrier -> soldier 29, carrier -> worker 23, new soldier 5, carrier -> explorer 1, carrier -> geologist 1, worker -> carrier 1.

People's orders (5060 in all, 4970 done): worker rest forest 237, worker gather forest 235, worker mine coalmine 227, worker rest farm 190, worker gather farm 189, worker rest coalmine 182, geologist geo 162, worker rest wood 137, worker gather wood 134, worker mine ironmine 130, worker rest hunter 111, carrier haul log wood -> saw 110, worker gather hunter 110, worker rest quarry 106. Not done (outcome: times): failed: nothing left to search there ×52; ended: the person is gone (became a soldier, defeated or removed) ×4.

Fights and contact: attacked enemy buildings 3 times (first 22:18); was attacked 1 times (first 48:32); took weaponsmith 26:36; killed bow 5, sword 7, spear 4; lost people bow 5, spear 4, sword 12; first saw player 1 at 6:00.

Your notes (3 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×3 15:00–45:02 v256 builder frontier: posts 4, staffed 4, mines 2/2, barracks 1, soldiers 15, carriers 2, idle 0.


Script: 1844 turns, 0.2 ms average, worst 10 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 777: scheduled (Gold) vs original game NPC: **won** at 44 min

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 26/4/2088/11/39 | 35/6/2390/10/50 |
| 30 | 37/6/3215/22/60 | 43/6/2727/6/60 |
| 45 | 44/11/5107/41/51 | 0/0/0/0/0 |
| first | 8 9 13 13 22 - | 8 9 20 40 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, saw 2, wood 2, guard 3, house 3, military 3, guard x2 4, house2 4, military x2 4, forest x2 5, wood x2 5, hunter 6, coalmine 7, ironmine 7, smelter 8, smith 9, quarry x2 10, saw x2 12, barracks 13, weaponsmith 13, farm 14, soldier 14, waterhut 14, mill 15, bakery 17, pigfarm 18, house x2 19, butcher 20, tower 22, tower x2 23, hunter x2 24, house2 x2 28, ironmine x2 29, coalmine x2 30, smelter x2 32, weaponsmith x2 37.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, guard 2, house2 2, military 2, fisher 3, saw 3, wood x2 3, forest 4, quarry x2 4, guard x2 5, military x2 5, coalmine 6, ironmine 6, waterhut 7, smelter 8, house 9, smith 9, farm 10, mill 10, bakery 11, saw x2 12, forest x2 13, house x2 13, coalmine x2 14, farm x2 15, goldmine 17, goldsmelter 17, ironmine x2 17, pigfarm 18, weaponsmith 20, weaponsmith x2 28, vault 32, butcher 34, hunter 34, smelter x2 35, armorer 36, pigfarm x2 38, barracks 40, mill x2 41.

Stock at minutes 15/30/45 (scheduled): pick 0/1/2, hammer 0/1/7, shovel 0/1/2, plank 3/17/152, stone 13/16/175.

War and gold at the end: scheduled: took 17, lost 0, killed 10, fallen 18, gold 2 in stock + 0 in vaults. original game NPC: took 0, lost 17, killed 18, fallen 10, gold 19 in stock + 0 in vaults.

At the end (what scheduled could see): enemy buildings known 2 (military 0); soldiers outside buildings 28 (bowmen 10); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: coalmine 1, ironmine 2.

Growth (what scheduled could see): last new building at minute 43; waiting: No free ground to plant in range inside your border x2; No game in range inside your border x2; Waiting for coal x1; spare tools in stock: pick 2, hammer 7, shovel 2, axe 4, saw 3.

Soldiers every 5 min: 10 10 11 12 17 22 29 32 41 (original game NPC: 10 10 10 10 6 6 3 1 0).

First army orders (game min:sec): 11:00 armyTarget sword=10; 11:00 armyTarget spear=4; 11:00 armyTarget bow=6; 23:20 attack 8 soldiers -> building 99; 29:18 armyTarget sword=18; 29:18 armyTarget spear=8; 29:18 armyTarget bow=12; 30:58 attack 8 soldiers -> building 99; 32:28 attack 9 soldiers -> building 153; 34:32 attack 8 soldiers -> building 298; 35:00 attack 11 soldiers -> building 136; 35:36 attack 8 soldiers -> building 262.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 2 min, 1–2: settlers: No free settlers and every bed taken: build houses.
- 1 min, 7: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 23 min, 8–37: stall: hunter: no game in range inside your border 87% of the last 5 minutes.
- 7 min, 10–16: stall: coal mine: needs bread or fish or meat 100% of the last 5 minutes.
- 23 min, 11–45: stall: smith: waiting for coal 100% of the last 5 minutes.
- 2 min, 15–17: stall: smelter: waiting for coal 100% of the last 5 minutes.
- 12 min, 16–27: stall: iron mine: needs meat or fish 85% of the last 5 minutes.
- 3 min, 24–26: stall: butcher: needs a worker with an axe 81% of the last 5 minutes.
- 5 min, 25–29: stall: smelter: waiting for iron ore 68% of the last 5 minutes.
- 11 min, 27–38: stall: barracks: waiting for weapons from the weaponsmith 84% of the last 5 minutes.
- 4 min, 28–31: stall: weaponsmith: waiting for iron 77% of the last 5 minutes.
- 2 min, 28–29: army: Lost 8 soldiers in the last 5 minutes.
- 1 min, 32: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 10 min, 36–45: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 7 min, 39–45: stall: iron mine: deposit worn out 95% of the last 5 minutes.
- 1 min, 40: weapons: 9 weapons lie unused: the barracks needs free settlers (build houses).
- 2 min, 40–41: carriers: smith: waiting for coal 100% of the last 10 minutes while 24 lie in stock: too few carriers. Build more houses.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 10 | 2 | 14 | 0 | 0 | 0 | 8 | 0 | 0 | 0 | 11 | 9 | 0 | 0 | 0 | 0 | 0 | 15 | 28 | 2088 | 6286 |
| 30 | 34 | 16 | 16 | 0 | 12 | 18 | 20 | 20 | 14 | 4 | 9 | 5 | 0 | 0 | 0 | 0 | 0 | 20 | 102 | 3215 | 8512 |
| 45 | 73 | 152 | 175 | 23 | 15 | 27 | 38 | 37 | 21 | 50 | 18 | 38 | 8 | 2 | 9 | 1 | 2 | 13 | 119 | 5107 | 13381 |

At the end: buildings (built+sites) guard 9, wood 3, house 3, house2 3, quarry 2, forest 2, saw 2, hunter 2, coalmine 2, ironmine 2, smelter 2, tower 2, hq 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, bakery 1, pigfarm 1, butcher 1.
People: soldier 28, worker 25, carrier 19, digger 2, builder 2, geologist 2, explorer 1; beds 90. Soldiers: sword 11, bow 10, spear 7.

Goods produced in the game: coal 162, log 156, grain 156, water 145, stone 134, plank 125, flour 94, ironore 92, iron 88, bread 80, meat 73, pig 45, sword 27, bow 13, spear 9, pick 4, axe 3, saw 2, hammer 1, shovel 1.
Goods consumed in the game: coal 148, grain 140, stone 136, plank 133, water 126, log 125, ironore 88, flour 81, bread 65, iron 60, meat 57, pig 32, sword 27, bow 15, spear 9, pick 8, fish 6, axe 4, hammer 4, shovel 2, saw 2, scythe 1.
Goods lost in the game: coal 18, iron 10, log 8, plank 6, stone 5, spear 4, bow 3, sword 1, axe 1, saw 1, pick 1, shovel 1, hammer 1, rod 1, scythe 1.
Goods captured in the game: stone 130, plank 115, coal 53, log 46, fish 23, grain 21, iron 20, water 19, ironore 14, meat 11, sword 10, flour 8, pig 8, goldore 8, bow 5, spear 5, axe 3, saw 3, pick 2, shovel 2, hammer 2, rod 2, gold 2, scythe 1.

What the buildings did (share of their time after being built):
- hq (45 building-min): Idle 100%
- quarry (80 building-min): Stone pile full, nothing needs it right now 51%, Cutting stone 28%, Bringing stone to the pile 14%, Stone pile full, waiting for carriers 6%, Worker picking up a pickaxe 1%
- wood (120 building-min): Felling a tree 34%, Log pile full, nothing needs it right now 31%, Bringing a log to the pile 15%, Needs a worker with an axe 12%, Log pile full, waiting for carriers 5%
- forest (84 building-min): No free ground to plant in range inside your border 55%, Planting a sapling 45%, Worker picking up a shovel 1%, Idle 0%, Working 0%
- saw (77 building-min): Output pile full, nothing needs it right now 45%, Sawing planks 21%, Needs a worker with a saw 17%, Output pile full, waiting for carriers 6%, Waiting for logs 5%
- house (91 building-min): Idle 100%
- guard (197 building-min): Idle 100%, Soldiers on the way 0%, Waiting for a soldier 0%
- house2 (62 building-min): Idle 100%
- hunter (61 building-min): No game in range inside your border 80%, Hunting 8%, Bringing meat to the pile 7%, Needs a worker with a bow 2%, Worker picking up a bow 2%
- coalmine (54 building-min): Deposit thinning: mining coal 34%, Mining coal 23%, Needs bread or fish or meat: mining stopped 16%, Deposit worn out: finding little coal 14%, Bringing coal out 8%
- ironmine (55 building-min): Deposit worn out: finding little iron ore 44%, Needs meat or fish: mining stopped 29%, Deposit thinning: mining iron ore 13%, Mining iron ore 6%, Bringing iron ore out 4%
- smelter (51 building-min): Waiting for iron ore 30%, Smelting iron 22%, Output pile full, nothing needs it right now 20%, Waiting for coal 15%, Output pile full, waiting for carriers 6%
- smith (36 building-min): Waiting for coal 89%, Waiting for iron 5%, Forging pickaxe 1%, Forging axe 1%, Stacking outside 1%
- weaponsmith (34 building-min): Waiting for coal 53%, Waiting for iron 19%, Forging sword 10%, Forging bow 5%, Stacking outside 4%
- barracks (32 building-min): Waiting for weapons from the weaponsmith 84%, Weapons on the way 15%, Training soldiers 1%
- waterhut (32 building-min): Water pile full, nothing needs it right now 53%, Fetching water 22%, Bringing water to the pile 18%, Water pile full, waiting for carriers 7%, Idle 0%
- farm (31 building-min): Sowing a field 34%, Harvesting grain 26%, Grain pile full, nothing needs it right now 21%, Bringing grain to the pile 11%, Grain pile full, waiting for carriers 7%
- mill (30 building-min): Output pile full, nothing needs it right now 58%, Grinding flour 17%, Output pile full, waiting for carriers 11%, Stacking outside 8%, Waiting for grain 4%
- bakery (29 building-min): Baking bread 63%, Output pile full, nothing needs it right now 23%, Stacking outside 7%, Output pile full, waiting for carriers 5%, Fetching from the pile 1%
- pigfarm (28 building-min): Output pile full, nothing needs it right now 48%, Raising a pig 37%, Output pile full, waiting for carriers 6%, Stacking outside 4%, Waiting for grain 4%
- butcher (26 building-min): Output pile full, nothing needs it right now 53%, Needs a worker with an axe 22%, Output pile full, waiting for carriers 10%, Butchering 9%, Stacking outside 3%
- tower (46 building-min): Idle 99%, Soldiers on the way 1%, Waiting for a soldier 0%

Building sites, time per state (site-min): Builders at work 11, Leveling the ground 10, Waiting for a builder 6, Waiting for a digger 6, Waiting for materials 1.

Build order (placed at min:sec, finished at): quarry 0:02→0:32, wood 0:34→1:11, forest 0:46→1:31, saw 1:14→1:50, house 1:26→2:12, guard 1:30→2:34, house2 2:26→3:30, guard 2:44→3:49, wood 3:38→4:06, forest 3:50→4:38, guard 3:54→5:07, hunter 4:16→5:30, guard 5:20→6:16, coalmine 5:38→6:36, ironmine 5:52→6:51, smelter 7:02→7:55, smith 8:06→8:41, quarry 8:44→9:29, wood 9:04→10:08, saw 10:22→11:31, weaponsmith 10:58→12:14, barracks 11:42→12:39, waterhut 12:12→13:01, farm 12:48→13:49, mill 14:00→14:59, bakery 15:26→16:06, pigfarm 16:26→17:18, house 17:22→18:13, butcher 18:34→19:24, tower 19:50→21:22, tower 21:38→22:49, house 22:10→23:09, hunter 23:10→23:47, house2 26:12→27:43, ironmine 27:36→28:14, coalmine 28:48→29:18, smelter 30:48→31:44, house2 40:18→41:34.

Demolished or burned: wood (burned) 32:06, barracks (burned) 34:38, guard (burned) 35:17, weaponsmith (burned) 35:42, weaponsmith (burned) 37:55, weaponsmith (burned) 38:46, smelter (burned) 39:10, barracks (burned) 40:00, smelter (burned) 41:26, smith (burned) 41:57, smelter (burned) 43:38.

Orders given: sendUnit 84, place 38, attack 18, release 17, armyTarget 6, profession 3, march 2, toolKeep 1. None refused.

People changing jobs: new carrier 89, carrier -> soldier 49, carrier -> worker 24, new soldier 13, new worker 1, carrier -> explorer 1, carrier -> geologist 1.

People's orders (6379 in all, 6246 done): worker rest farm 324, worker gather farm 323, worker rest forest 245, worker gather forest 243, worker mine coalmine 215, worker rest coalmine 165, worker rest wood 159, worker gather wood 156, worker rest waterhut 146, worker gather waterhut 145, worker mine ironmine 142, worker rest quarry 136, worker gather quarry 134, carrier haul log wood -> saw 132. Not done (outcome: times): failed: nothing left to search there ×48; ended: the person is gone (became a soldier, defeated or removed) ×26; failed: no way (carrier (haul 0) target-off-land) ×26.

Failed path searches (who (task) why: times): carrier (haul 0) target-off-land 26.

Fights and contact: attacked enemy buildings 20 times (first 23:20); took wood 32:06, guard 32:38, barracks 34:38, guard 35:16, weaponsmith 35:42, guard 36:18, weaponsmith 36:59, guard 37:47, smelter 38:11, weaponsmith 38:46, barracks 40:00, guard 40:23, smelter 41:26, smith 41:57, guard 42:56, smelter 43:38, hq 44:06; killed bow 3, sword 7; lost people sword 10, bow 6, spear 2; first saw player 2 at 6:00.

Warnings: econ-balance 1. Last: 39:31 econ-balance: coal of owner 1: 23 counted, 22 expected from the bookkeeping

Your notes (2 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×2 15:00–30:00 v256 builder frontier: posts 6, staffed 6, mines 2/2, barracks 1, soldiers 14, carriers 29, idle 19.


Script: 1423 turns, 0.2 ms average, worst 8 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 777: scheduled (Blue) vs original game NPC: undecided

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 22/5/2804/10/40 | 32/6/2523/10/50 |
| 30 | 38/8/3642/31/57 | 52/5/3121/4/83 |
| 45 | 44/9/5069/36/39 | 39/3/3479/4/69 |
| 60 | 44/9/5069/34/32 | 38/3/4283/3/56 |
| first | 11 12 16 16 7 31 | 8 8 18 18 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, wood 2, guard 3, house 3, military 3, saw 3, fisher 5, guard x2 5, house2 5, military x2 5, forest x2 6, wood x2 6, coalmine 7, tower 7, hunter 8, ironmine 9, smelter 11, smith 12, quarry x2 13, saw x2 14, barracks 16, weaponsmith 16, house x2 17, soldier 17, waterhut 18, farm 19, mill 20, tower x2 20, bakery 21, coalmine x2 22, house2 x2 24, pigfarm 27, butcher 28, castle 31, barracks x2 36, smelter x2 37.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, guard 2, house2 2, military 2, coalmine 3, ironmine 3, saw 3, wood x2 3, guard x2 4, military x2 4, quarry x2 4, forest 5, fisher 6, waterhut 7, smelter 8, smith 8, farm 9, house 10, mill 11, bakery 12, farm x2 13, house x2 13, coalmine x2 14, saw x2 15, forest x2 16, ironmine x2 16, smelter x2 16, barracks 18, weaponsmith 18, goldmine 19, goldsmelter 19, vault 20, soldier 21, vault x2 21, armorer 22, weaponsmith x2 22, goldmine x2 23, house2 x2 24, pigfarm 24, butcher 25, barracks x2 26, pigfarm x2 28, bakery x2 31, mill x2 33.

Stock at minutes 15/30/45 (scheduled): pick 2/2/3, hammer 1/1/2, shovel 1/1/1, plank 14/25/59, stone 5/11/55.

War and gold at the end: scheduled: took 14, lost 0, killed 41, fallen 44, gold 29 in stock + 0 in vaults. original game NPC: took 0, lost 14, killed 44, fallen 41, gold 0 in stock + 0 in vaults, STUCK (town stopped growing).

At the end (what scheduled could see): enemy buildings known 36 (military 5); soldiers outside buildings 15 (bowmen 5); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: coalmine 1, ironmine 1.

Growth (what scheduled could see): last new building at minute 40; waiting: No free ground to plant in range inside your border x2; Waiting for iron ore x2; Waiting for iron x1; spare tools in stock: pick 4, hammer 2, shovel 1, axe 1, saw 1.

Soldiers every 5 min: 10 10 10 18 29 31 31 37 36 32 33 34 (original game NPC: 10 10 10 10 13 4 3 3 4 3 3 3).

First army orders (game min:sec): 14:08 armyTarget sword=10; 14:08 armyTarget spear=4; 14:08 armyTarget bow=6; 21:12 armyTarget sword=18; 21:12 armyTarget spear=8; 21:12 armyTarget bow=12; 23:56 attack 8 soldiers -> building 158; 26:58 attack 20 soldiers -> building 151; 28:06 march 4 soldiers -> 110,168; 28:18 attack 16 soldiers -> building 152; 28:50 march 3 soldiers -> 245,168; 29:32 march 4 soldiers -> 116,145.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 4 min, 2–24: settlers: No free settlers and every bed taken: build houses.
- 5 min, 7–11: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 14 min, 14–31: stall: smith: waiting for coal 72% of the last 5 minutes.
- 3 min, 18–24: orders: The order "sendUnit" was sent 30 times this minute: send it only when something changes.
- 5 min, 19–23: stall: weaponsmith: waiting for coal 76% of the last 5 minutes.
- 6 min, 20–25: stall: barracks: waiting for weapons from the weaponsmith 50% of the last 5 minutes.
- 4 min, 21–29: carriers: smith: waiting for coal 99% of the last 10 minutes while 13 lie in stock: too few carriers. Build more houses.
- 1 min, 21: carriers: bakery: waiting for flour and water 71% of the last 10 minutes while 15 lie in stock: too few carriers. Build more houses.
- 1 min, 24: stall: hunter: meat pile full, waiting for carriers 69% of the last 5 minutes.
- 28 min, 27–59: stall: iron mine: deposit worn out 94% of the last 5 minutes.
- 21 min, 29–59: stall: smelter: waiting for iron ore 95% of the last 5 minutes.
- 9 min, 31–50: army: Lost 4 soldiers in the last 5 minutes.
- 5 min, 32–36: stall: weaponsmith: waiting for iron 82% of the last 5 minutes.
- 25 min, 36–60: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 11 min, 40–54: weapons: 11 weapons lie unused: the barracks needs free settlers (build houses).
- 11 min, 49–60: carriers: weaponsmith: waiting for iron 92% of the last 10 minutes while 6 lie in stock: too few carriers. Build more houses.
- 9 min, 50–60: carriers: smelter: waiting for iron ore 96% of the last 10 minutes while 5 lie in stock: too few carriers. Build more houses.
- 9 min, 52–60: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 6 min, 54–60: stall: quarry: stone pile full, waiting for carriers 100% of the last 5 minutes.
- 1 min, 54: stall: sawmill: output pile full, waiting for carriers 98% of the last 5 minutes.
- 5 min, 55–60: stall: woodcutter: log pile full, waiting for carriers 100% of the last 5 minutes.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 21 | 18 | 12 | 22 | 0 | 11 | 0 | 0 | 0 | 7 | 5 | 13 | 0 | 0 | 0 | 0 | 1 | 14 | 57 | 2804 | 7496 |
| 30 | 29 | 32 | 25 | 20 | 12 | 18 | 15 | 12 | 14 | 21 | 0 | 6 | 0 | 0 | 0 | 0 | 1 | 4 | 81 | 3642 | 14405 |
| 45 | 46 | 58 | 55 | 29 | 25 | 20 | 20 | 38 | 14 | 47 | 0 | 5 | 3 | 29 | 3 | 4 | 2 | 6 | 149 | 5069 | 16246 |
| 60 | 46 | 58 | 55 | 29 | 15 | 19 | 20 | 34 | 8 | 50 | 5 | 6 | 3 | 29 | 6 | 4 | 2 | 0 | 152 | 5069 | 16246 |

At the end: buildings (built+sites) guard 6, wood 4, house 3, house2 3, coalmine 3, quarry 2, forest 2, saw 2, tower 2, smelter 2, barracks 2, hq 1, fisher 1, hunter 1, ironmine 1, smith 1, weaponsmith 1, waterhut 1, farm 1, mill 1, bakery 1, pigfarm 1, butcher 1, castle 1.
People: worker 22, soldier 15, carrier 3, digger 2, builder 2, geologist 2, explorer 1; beds 90. Soldiers: sword 9, bow 5, spear 1.

Goods produced in the game: coal 196, log 149, stone 137, grain 127, plank 123, water 122, meat 93, ironore 92, flour 90, iron 87, bread 82, fish 68, sword 49, pig 20, bow 13, spear 8, pick 4, axe 2, saw 2, shovel 1, rod 1, hammer 1.
Goods consumed in the game: coal 168, stone 139, plank 131, log 123, grain 110, water 102, ironore 87, flour 82, iron 81, bread 76, meat 74, fish 54, sword 46, bow 15, spear 8, pig 8, pick 7, axe 3, hammer 3, shovel 2, saw 2, rod 1, scythe 1.
Goods lost in the game: coal 10, water 6, grain 6, bread 2.
Goods captured in the game: plank 37, stone 37, coal 32, gold 29, grain 23, log 16, bread 11, fish 9, water 6, spear 4, sword 3, goldore 3, bow 2, hammer 1, shovel 1.

What the buildings did (share of their time after being built):
- hq (60 building-min): Idle 100%
- quarry (107 building-min): Cutting stone 31%, Stone pile full, nothing needs it right now 25%, Bringing stone to the pile 21%, Stone pile full, waiting for carriers 21%, No way back to the building 1%
- wood (153 building-min): Log pile full, nothing needs it right now 39%, Log pile full, waiting for carriers 35%, Felling a tree 20%, Bringing a log to the pile 6%, Worker picking up an axe 0%
- forest (113 building-min): No free ground to plant in range inside your border 55%, Planting a sapling 45%, Worker picking up a shovel 0%, Idle 0%, Working 0%
- saw (104 building-min): Output pile full, nothing needs it right now 49%, Output pile full, waiting for carriers 29%, Sawing planks 15%, Stacking outside 3%, Waiting for logs 2%
- house (140 building-min): Idle 100%
- guard (282 building-min): Idle 100%, Soldiers on the way 0%, Free soldiers are too far away: bring one onto your land or near this building 0%, Waiting for a soldier 0%
- house2 (128 building-min): Idle 100%
- fisher (55 building-min): Fish pile full, nothing needs it right now 58%, Fish pile full, waiting for carriers 31%, Fishing 8%, Bringing a fish to the pile 1%, Worker picking up a fishing rod 1%
- tower (94 building-min): Idle 99%, Soldiers on the way 1%
- coalmine (113 building-min): Coal pile full, nothing needs it right now 23%, Deposit worn out: finding little coal 19%, Coal pile full, waiting for carriers 18%, Mining coal 17%, Deposit thinning: mining coal 15%
- hunter (53 building-min): Meat pile full, nothing needs it right now 43%, Meat pile full, waiting for carriers 27%, Hunting 18%, Bringing meat to the pile 11%, Worker picking up a bow 1%
- ironmine (51 building-min): Deposit worn out: finding little iron ore 66%, Deposit thinning: mining iron ore 10%, Mining iron ore 9%, Iron ore pile full, waiting for carriers 6%, Bringing iron ore out 5%
- smelter (73 building-min): Waiting for iron ore 72%, Smelting iron 15%, Output pile full, nothing needs it right now 5%, Stacking outside 3%, Output pile full, waiting for carriers 3%
- smith (49 building-min): All tool targets met 63%, Waiting for coal 33%, Forging pickaxe 1%, Worker picking up a hammer 1%, Stacking outside 1%
- weaponsmith (45 building-min): Waiting for iron 61%, Forging sword 14%, Waiting for coal 13%, Stacking outside 4%, Forging bow 4%
- barracks (69 building-min): Waiting for weapons from the weaponsmith 44%, Idle 36%, Weapons on the way 17%, Training soldiers 2%
- waterhut (42 building-min): Water pile full, nothing needs it right now 36%, Water pile full, waiting for carriers 29%, Bringing water to the pile 18%, Fetching water 16%, Worker on the way 0%
- farm (41 building-min): Grain pile full, nothing needs it right now 29%, Grain pile full, waiting for carriers 29%, Sowing a field 20%, Harvesting grain 14%, Bringing grain to the pile 7%
- mill (41 building-min): Output pile full, nothing needs it right now 44%, Output pile full, waiting for carriers 34%, Grinding flour 12%, Stacking outside 6%, Waiting for grain 3%
- bakery (40 building-min): Baking bread 47%, Output pile full, nothing needs it right now 23%, Waiting for flour 15%, Output pile full, waiting for carriers 5%, Stacking outside 5%
- pigfarm (34 building-min): Output pile full, nothing needs it right now 49%, Output pile full, waiting for carriers 33%, Raising a pig 13%, Stacking outside 2%, Waiting for water 1%
- butcher (33 building-min): Output pile full, nothing needs it right now 56%, Output pile full, waiting for carriers 34%, Waiting for pigs 5%, Worker picking up an axe 2%, Butchering 2%
- castle (30 building-min): Idle 98%, Soldiers on the way 2%

Building sites, time per state (site-min): Builders at work 11, Waiting for a digger 11, Waiting for a builder 11, Leveling the ground 10, Waiting for materials 1.

Build order (placed at min:sec, finished at): quarry 0:02→0:34, wood 0:36→1:10, forest 0:48→1:28, saw 1:14→2:00, house 1:26→2:18, guard 1:30→2:38, house2 2:38→4:03, guard 2:42→4:19, fisher 3:08→4:52, wood 4:10→5:09, forest 4:22→5:28, tower 4:52→6:12, coalmine 5:24→6:46, hunter 6:06→7:16, guard 6:28→7:38, ironmine 7:04→8:31, guard 7:50→9:13, smelter 8:38→10:15, smith 10:18→11:11, quarry 11:14→12:03, saw 11:58→13:36, weaponsmith 14:06→15:09, barracks 15:08→15:53, house 15:26→16:42, waterhut 16:04→17:43, farm 16:40→18:43, mill 17:34→19:08, tower 18:08→19:41, bakery 19:02→20:15, coalmine 20:04→21:10, house 20:14→21:19, house2 21:40→23:16, house2 23:46→24:52, pigfarm 25:00→26:10, butcher 26:02→27:06, castle 28:02→30:16.

Demolished or burned: weaponsmith (burned) 36:18, guard (burned) 37:22, coalmine (burned) 39:20, guard (burned) 40:50, bakery (burned) 41:12, farm (burned) 43:43, coalmine (burned) 45:13.

Orders given: sendUnit 291, place 36, attack 15, release 15, march 8, armyTarget 6, profession 3, toolKeep 1. None refused.

People changing jobs: new carrier 90, carrier -> soldier 68, carrier -> worker 22, new soldier 12, carrier -> explorer 1, carrier -> geologist 1.

People's orders (6791 in all, 6547 done): worker mine coalmine 291, geologist geo 289, worker rest farm 267, worker gather farm 266, worker rest forest 249, worker gather forest 247, worker rest coalmine 198, worker mine ironmine 160, worker rest wood 151, worker gather wood 149, worker rest quarry 139, worker gather quarry 137, carrier haul log wood -> saw 133, worker eat coalmine 130. Not done (outcome: times): failed: nothing left to search there ×171; ended: the person is gone (became a soldier, defeated or removed) ×29; failed: no way (worker (work gather) cut-off) ×13; failed: killed ×1.

Failed path searches (who (task) why: times): worker (work gather) cut-off 26, worker (work decide) cut-off 5.

Fights and contact: attacked enemy buildings 16 times (first 23:56); took guard 27:58, guard 28:47, barracks 35:02, weaponsmith 36:18, smelter 36:54, guard 37:21, guard 38:30, coalmine 38:58, coalmine 39:20, wood 39:44, wood 40:34, bakery 41:12, farm 43:43, coalmine 45:13; killed sword 33, bow 6, spear 2; lost people bow 9, sword 28, spear 7; first saw player 1 at 7:00.

Warnings: econ-balance 3, path-fail 2, res-unclaimed 1. Last: 35:31 econ-balance: armor of owner 2: 1 counted, 0 expected from the bookkeeping | 46:31 econ-balance: armor of owner 2: 1 counted, 0 expected from the bookkeeping | 57:31 econ-balance: armor of owner 2: 1 counted, 0 expected from the bookkeeping

Your notes (3 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×3 15:00–45:02 v256 builder frontier: posts 9, staffed 9, mines 3/1, barracks 2, soldiers 17, carriers 10, idle 5.


Script: 1960 turns, 0.2 ms average, worst 9 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 4242: scheduled (Gold) vs original game NPC: **won** at 32 min

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 26/4/1998/13/49 | 29/6/2799/10/50 |
| 30 | 40/9/4589/34/43 | 33/2/2448/1/54 |
| 33 | 43/11/6153/44/46 | 0/0/0/0/0 |
| first | 8 10 13 14 17 30 | 11 12 22 22 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, saw 2, wood 2, fisher 3, guard 3, house 3, military 3, coalmine 4, guard x2 4, house x2 4, military x2 4, hunter 5, wood x2 5, forest x2 6, ironmine 7, smelter 8, smith 10, quarry x2 11, saw x2 12, weaponsmith 13, barracks 14, ironmine x2 14, soldier 14, house2 15, farm 16, waterhut 16, bakery 17, tower 17, butcher 18, pigfarm 18, mill 19, tower x2 19, house2 x2 21, coalmine x2 23, weaponsmith x2 29, castle 30.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, house2 2, guard 3, guard x2 3, military 3, military x2 3, saw 3, fisher 4, quarry x2 4, wood x2 4, forest 5, waterhut 6, coalmine 7, hunter 7, farm 8, mill 8, bakery 9, house 9, ironmine 10, smelter 11, smith 12, farm x2 13, house x2 14, pigfarm 14, butcher 17, goldmine 17, goldsmelter 17, vault 18, saw x2 20, barracks 22, weaponsmith 22, hunter x2 23, coalmine x2 28, ironmine x2 29.

Stock at minutes 15/30 (scheduled): pick 1/1, hammer 1/4, shovel 1/1, plank 12/34, stone 6/28.

War and gold at the end: scheduled: took 15, lost 0, killed 16, fallen 20, gold 22 in stock + 0 in vaults. original game NPC: took 0, lost 15, killed 20, fallen 16, gold 0 in stock + 0 in vaults.

At the end (what scheduled could see): enemy buildings known 0 (military 0); soldiers outside buildings 28 (bowmen 9); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: ironmine 2, quarry 1, coalmine 1.

Growth (what scheduled could see): last new building at minute 32; waiting: No free ground to plant in range inside your border x2; Waiting for coal x2; No stone in range inside your border x1; spare tools in stock: pick 2, hammer 4, shovel 1, axe 1, saw 1.

Soldiers every 5 min: 10 10 13 18 28 34 44 (original game NPC: 10 10 10 5 4 1 0).

First army orders (game min:sec): 11:28 armyTarget sword=10; 11:28 armyTarget spear=4; 11:28 armyTarget bow=6; 17:32 attack 8 soldiers -> building 75; 21:06 attack 8 soldiers -> building 140; 22:06 attack 8 soldiers -> building 122; 22:14 armyTarget sword=18; 22:14 armyTarget spear=8; 22:14 armyTarget bow=12; 22:32 attack 9 soldiers -> building 81; 23:12 attack 8 soldiers -> building 254; 23:36 attack 9 soldiers -> building 268.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 4 min, 2–20: settlers: No free settlers and every bed taken: build houses.
- 1 min, 7: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 1 min, 13: orders: The order "sendUnit" was sent 30 times this minute: send it only when something changes.
- 1 min, 14: carriers: weaponsmith: waiting for coal 74% of the last 10 minutes while 5 lie in stock: too few carriers. Build more houses.
- 16 min, 14–33: stall: smith: waiting for coal 100% of the last 5 minutes.
- 11 min, 15–25: stall: weaponsmith: waiting for coal 60% of the last 5 minutes.
- 3 min, 19–21: stall: bakery: waiting for flour 53% of the last 5 minutes.
- 4 min, 20–30: carriers: smith: waiting for coal 100% of the last 10 minutes while 10 lie in stock: too few carriers. Build more houses.
- 3 min, 22–24: stall: barracks: waiting for weapons from the weaponsmith 57% of the last 5 minutes.
- 8 min, 25–33: stall: pig farm: waiting for water 84% of the last 5 minutes.
- 6 min, 26–33: stall: forest: no free ground to plant in range inside your border 94% of the last 5 minutes.
- 2 min, 29–30: stall: fisher: fish pile full, waiting for carriers 100% of the last 5 minutes.
- 1 min, 30: carriers: pig farm: waiting for water 76% of the last 10 minutes while 7 lie in stock: too few carriers. Build more houses.
- 1 min, 30: stall: butcher: output pile full, waiting for carriers 100% of the last 5 minutes.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 17 | 25 | 21 | 18 | 0 | 15 | 0 | 0 | 0 | 4 | 6 | 18 | 0 | 0 | 2 | 0 | 0 | 8 | 46 | 1998 | 6620 |
| 30 | 32 | 33 | 28 | 22 | 14 | 32 | 7 | 20 | 11 | 10 | 9 | 15 | 0 | 0 | 5 | 0 | 3 | 0 | 102 | 4589 | 15631 |
| 33 | 48 | 143 | 158 | 41 | 24 | 43 | 20 | 51 | 20 | 22 | 12 | 32 | 2 | 22 | 2 | 0 | 1 | 7 | 106 | 6153 | 16163 |

At the end: buildings (built+sites) guard 8, house 3, coalmine 3, house2 3, quarry 2, wood 2, forest 2, saw 2, ironmine 2, tower 2, hq 1, fisher 1, hunter 1, smelter 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, bakery 1, pigfarm 1, butcher 1, castle 1.
People: soldier 28, worker 23, carrier 16, digger 2, builder 2, geologist 2, explorer 1; beds 90. Soldiers: sword 13, bow 9, spear 6.

Goods produced in the game: log 155, coal 146, stone 130, plank 127, grain 102, meat 78, ironore 77, iron 77, water 73, flour 65, fish 61, bread 51, sword 35, pig 15, bow 13, spear 7, pick 3, saw 2, axe 1, shovel 1, hammer 1, rod 1.
Goods consumed in the game: coal 141, stone 140, plank 135, log 127, grain 80, ironore 77, water 67, iron 64, meat 55, flour 52, fish 45, bread 36, sword 34, bow 14, pick 8, pig 8, spear 7, axe 3, hammer 3, shovel 2, saw 2, rod 1, scythe 1.
Goods lost in the game: water 8, fish 8, iron 6, plank 4, stone 3, log 2.
Goods captured in the game: stone 120, plank 104, grain 29, fish 27, iron 25, water 22, gold 22, meat 20, log 18, coal 15, pig 13, ironore 12, bread 9, flour 7, pick 2, goldore 2, hammer 1, sword 1.

What the buildings did (share of their time after being built):
- hq (33 building-min): Idle 100%
- quarry (55 building-min): Cutting stone 41%, No stone in range inside your border 22%, Bringing stone to the pile 21%, Stone pile full, nothing needs it right now 12%, Stone pile full, waiting for carriers 4%
- wood (61 building-min): Felling a tree 49%, Log pile full, nothing needs it right now 21%, Log pile full, waiting for carriers 17%, Bringing a log to the pile 12%, Worker picking up an axe 0%
- forest (59 building-min): Planting a sapling 68%, No free ground to plant in range inside your border 31%, Worker picking up a shovel 1%, Idle 0%, Working 0%
- saw (53 building-min): Output pile full, nothing needs it right now 36%, Sawing planks 30%, Output pile full, waiting for carriers 25%, Stacking outside 6%, Fetching from the pile 1%
- house (86 building-min): Idle 100%
- guard (137 building-min): Idle 100%, Soldiers on the way 0%
- fisher (30 building-min): Fish pile full, nothing needs it right now 53%, Fish pile full, waiting for carriers 31%, Fishing 13%, Bringing a fish to the pile 3%, Worker picking up a fishing rod 1%
- coalmine (42 building-min): Deposit thinning: mining coal 39%, Mining coal 30%, Coal pile full, nothing needs it right now 10%, Bringing coal out 9%, Deposit worn out: finding little coal 7%
- hunter (28 building-min): Meat pile full, nothing needs it right now 34%, Hunting 28%, Meat pile full, waiting for carriers 20%, Bringing meat to the pile 17%, Worker picking up a bow 1%
- ironmine (46 building-min): Deposit worn out: finding little iron ore 38%, Deposit thinning: mining iron ore 22%, Iron ore pile full, waiting for carriers 13%, Mining iron ore 10%, Iron ore pile full, nothing needs it right now 8%
- smelter (25 building-min): Smelting iron 38%, Output pile full, nothing needs it right now 18%, Waiting for iron ore 16%, Output pile full, waiting for carriers 9%, Waiting for coal 9%
- smith (23 building-min): Waiting for coal 92%, Worker picking up a hammer 2%, Forging pickaxe 2%, Forging saw 1%, Stacking outside 1%
- weaponsmith (22 building-min): Waiting for coal 53%, Forging sword 20%, Forging bow 7%, Stacking outside 7%, Waiting for iron 6%
- barracks (20 building-min): Weapons on the way 57%, Waiting for weapons from the weaponsmith 39%, Training soldiers 4%
- house2 (34 building-min): Idle 100%
- waterhut (18 building-min): Bringing water to the pile 51%, Fetching water 48%, Worker on the way 0%, Idle 0%, Working 0%
- farm (17 building-min): Sowing a field 36%, Harvesting grain 27%, Grain pile full, waiting for carriers 17%, Bringing grain to the pile 12%, Grain pile full, nothing needs it right now 4%
- tower (31 building-min): Idle 98%, Soldiers on the way 2%, Waiting for a soldier 0%
- mill (15 building-min): Output pile full, waiting for carriers 28%, Output pile full, nothing needs it right now 25%, Grinding flour 24%, Stacking outside 11%, Waiting for grain 9%
- bakery (16 building-min): Baking bread 71%, Waiting for flour 14%, Stacking outside 9%, Output pile full, nothing needs it right now 3%, Fetching from the pile 1%
- pigfarm (16 building-min): Waiting for water 62%, Raising a pig 22%, Waiting for grain and water 8%, Waiting for grain 5%, Stacking outside 3%
- butcher (15 building-min): Output pile full, nothing needs it right now 42%, Output pile full, waiting for carriers 41%, Waiting for pigs 8%, Butchering 4%, Worker picking up an axe 4%
- castle (4 building-min): Idle 92%, Soldiers on the way 8%

Building sites, time per state (site-min): Leveling the ground 13, Builders at work 12, Waiting for a digger 11, Waiting for a builder 10, Waiting for materials 1.

Build order (placed at min:sec, finished at): quarry 0:02→0:33, wood 0:36→1:15, forest 0:48→1:31, saw 1:18→1:55, house 1:30→2:12, guard 1:32→2:35, fisher 1:42→2:54, house 2:24→3:13, guard 2:42→3:30, coalmine 2:56→3:51, wood 3:20→4:07, guard 3:42→4:34, hunter 4:00→4:49, forest 4:28→5:12, guard 4:52→5:46, ironmine 5:28→6:19, smelter 6:30→7:32, house 7:34→8:05, smith 8:32→9:42, quarry 9:44→10:29, saw 10:22→11:13, weaponsmith 11:26→12:22, barracks 11:58→13:07, ironmine 12:24→13:39, house2 12:44→14:36, waterhut 13:12→15:02, farm 13:44→15:36, tower 14:28→16:07, mill 15:04→18:11, bakery 15:32→16:44, pigfarm 16:06→17:19, butcher 16:38→17:42, tower 17:20→18:55, house2 19:18→20:50, coalmine 21:26→22:07, castle 25:00→29:01, house2 26:00→29:47.

Demolished or burned: wood (burned) 18:48, waterhut (burned) 21:22, fisher (burned) 22:12, weaponsmith (burned) 23:15, hunter (burned) 23:48, guard (burned) 26:50, guard (burned) 28:18, weaponsmith (burned) 29:15, smith (burned) 29:17.

Orders given: sendUnit 191, place 37, attack 15, release 14, armyTarget 6, march 5, profession 3, toolKeep 1. None refused.

People changing jobs: new carrier 89, carrier -> soldier 54, carrier -> worker 22, new soldier 12, new worker 1, carrier -> explorer 1, carrier -> geologist 1.

People's orders (5697 in all, 5495 done): worker rest forest 252, worker gather forest 250, worker rest farm 209, worker gather farm 208, worker mine coalmine 202, geologist geo 189, worker rest wood 157, worker gather wood 155, worker rest coalmine 147, carrier haul log wood -> saw 139, worker rest quarry 132, worker gather quarry 130, worker rest saw 129, worker toCraft saw 127. Not done (outcome: times): failed: nothing left to search there ×137; ended: the person is gone (became a soldier, defeated or removed) ×28.

Fights and contact: attacked enemy buildings 16 times (first 17:32); took wood 18:48, waterhut 21:22, fisher 22:12, guard 22:52, weaponsmith 23:15, hunter 23:48, guard 24:55, guard 25:59, weaponsmith 28:19, smith 29:17, guard 29:40, guard 30:20, coalmine 30:56, guard 31:36, hq 32:03; killed bow 5, sword 11; lost people sword 12, bow 7, spear 1; first saw player 2 at 7:00.

Warnings: econ-balance 1, res-unclaimed 1. Last: 29:31 econ-balance: coal of owner 1: 8 counted, 6 expected from the bookkeeping | 32:20 res-unclaimed: Goods on the ground holds 1 pick reserved, 0 on the way for it

Your notes (2 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×2 15:00–30:00 v256 builder frontier: posts 9, staffed 9, mines 2/2, barracks 1, soldiers 21, carriers 13, idle 0.


Script: 1087 turns, 0.2 ms average, worst 7 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 4242: scheduled (Blue) vs original game NPC: undecided

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 21/4/2082/10/40 | 32/6/2333/10/50 |
| 30 | 33/4/2127/22/48 | 56/8/3896/12/88 |
| 45 | 34/5/2424/17/32 | 66/8/4978/10/90 |
| 60 | 34/5/2424/14/32 | 70/8/6207/8/92 |
| first | 11 12 15 16 - - | 8 9 22 24 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, house 2, saw 2, wood 2, guard 3, military 3, guard x2 4, house2 4, military x2 4, hunter 5, wood x2 5, coalmine 6, forest x2 6, ironmine 10, smelter 11, smith 12, quarry x2 13, saw x2 14, weaponsmith 15, barracks 16, soldier 16, waterhut 16, hunter x2 17, farm 18, mill 18, bakery 19, butcher 20, pigfarm 20, house x2 21, coalmine x2 30.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, house2 2, guard 3, guard x2 3, military 3, military x2 3, saw 3, coalmine 4, fisher 4, wood x2 4, ironmine 5, quarry x2 5, forest 7, waterhut 7, hunter 8, smelter 8, smith 9, house 10, farm 11, mill 12, bakery 13, house x2 13, saw x2 14, coalmine x2 16, forest x2 16, ironmine x2 16, farm x2 17, smelter x2 17, pigfarm 18, weaponsmith 22, weaponsmith x2 23, barracks 24, butcher 25, soldier 26, armorer 27, bakery x2 29, goldmine 29, goldsmelter 30, vault 30, hunter x2 31, mill x2 31, vault x2 31, barracks x2 32, pigfarm x2 36, house2 x2 42, goldmine x2 45, fisher x2 49.

Stock at minutes 15/30/45 (scheduled): pick 1/0/2, hammer 0/0/1, shovel 0/0/1, plank 9/17/17, stone 4/16/16.

War and gold at the end: scheduled: took 1, lost 0, killed 50, fallen 24, gold 0 in stock + 0 in vaults, STUCK (town stopped growing). original game NPC: took 0, lost 1, killed 24, fallen 50, gold 0 in stock + 83 in vaults.

At the end (what scheduled could see): enemy buildings known 26 (military 5); soldiers outside buildings 9 (bowmen 3); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: none.

Growth (what scheduled could see): last new building at minute 34; waiting: No free ground to plant in range inside your border x2; Waiting for iron x2; No game in range inside your border x1; spare tools in stock: pick 2, hammer 1, shovel 1, axe 1, saw 1.

Soldiers every 5 min: 10 10 10 11 13 22 19 20 17 16 16 14 (original game NPC: 10 10 10 10 10 12 8 8 10 8 8 8).

First army orders (game min:sec): 13:20 armyTarget sword=10; 13:20 armyTarget spear=4; 13:20 armyTarget bow=6; 29:34 armyTarget sword=18; 29:34 armyTarget spear=8; 29:34 armyTarget bow=12; 29:54 attack 11 soldiers -> building 81; 32:46 attack 11 soldiers -> building 285; 33:44 march 4 soldiers -> 126,182; 36:15 march 4 soldiers -> 122,178; 41:12 march 4 soldiers -> 140,195.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 7 min, 2–36: settlers: No free settlers and every bed taken: build houses.
- 1 min, 7: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 19 min, 14–33: stall: smith: waiting for coal 90% of the last 5 minutes.
- 5 min, 14–56: orders: The order "sendUnit" was sent 32 times this minute: send it only when something changes.
- 10 min, 17–27: stall: weaponsmith: waiting for coal 78% of the last 5 minutes.
- 4 min, 17–21: stall: coal mine: needs bread or fish or meat 100% of the last 5 minutes.
- 4 min, 18–24: stall: barracks: waiting for weapons from the weaponsmith 98% of the last 5 minutes.
- 1 min, 19: carriers: mill: waiting for grain 75% of the last 10 minutes while 7 lie in stock: too few carriers. Build more houses.
- 9 min, 24–32: stall: butcher: needs a worker with an axe 100% of the last 5 minutes.
- 27 min, 28–60: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 6 min, 31–36: stall: iron mine: deposit worn out 92% of the last 5 minutes.
- 3 min, 32–35: carriers: smith: waiting for coal 76% of the last 10 minutes while 22 lie in stock: too few carriers. Build more houses.
- 3 min, 33–35: stall: smelter: waiting for iron ore 84% of the last 5 minutes.
- 1 min, 35: army: Lost 4 soldiers in the last 5 minutes.
- 25 min, 36–60: carriers: smelter: waiting for iron ore 94% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 4 min, 36–39: stall: sawmill: output pile full, waiting for carriers 100% of the last 5 minutes.
- 24 min, 37–60: stall: quarry: stone pile full, waiting for carriers 100% of the last 5 minutes.
- 2 min, 37–38: stall: mill: output pile full, waiting for carriers 97% of the last 5 minutes.
- 22 min, 39–60: stall: woodcutter: log pile full, waiting for carriers 100% of the last 5 minutes.
- 21 min, 40–60: settlers: No free settlers: build houses.
- 7 min, 41–57: carriers: weaponsmith: waiting for iron 94% of the last 10 minutes while 1 lie in stock: too few carriers. Build more houses.
- 20 min, 41–60: carriers: bakery: waiting for flour 94% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 16 min, 42–60: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 6 min, 44–57: carriers: smith: waiting for iron 100% of the last 10 minutes while 1 lie in stock: too few carriers. Build more houses.
- 16 min, 45–60: weapons: 12 weapons lie unused: the barracks needs free settlers (build houses).

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 11 | 18 | 16 | 0 | 0 | 4 | 0 | 0 | 0 | 1 | 0 | 15 | 0 | 0 | 0 | 0 | 1 | 10 | 16 | 2082 | 6712 |
| 30 | 20 | 16 | 16 | 0 | 12 | 2 | 20 | 22 | 14 | 7 | 0 | 14 | 0 | 0 | 1 | 0 | 0 | 10 | 81 | 2127 | 6772 |
| 45 | 33 | 16 | 16 | 0 | 3 | 22 | 20 | 18 | 9 | 24 | 8 | 0 | 0 | 0 | 3 | 1 | 1 | 0 | 128 | 2424 | 10914 |
| 60 | 33 | 16 | 16 | 0 | 1 | 24 | 19 | 15 | 8 | 25 | 8 | 0 | 0 | 0 | 7 | 2 | 3 | 0 | 132 | 2424 | 10946 |

At the end: buildings (built+sites) guard 5, wood 3, house 3, quarry 2, forest 2, saw 2, hunter 2, coalmine 2, hq 1, house2 1, ironmine 1, smelter 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, bakery 1, pigfarm 1, butcher 1.
People: worker 23, soldier 9, digger 2, builder 2, geologist 2, carrier 2, explorer 1; beds 50. Soldiers: sword 6, bow 3.

Goods produced in the game: meat 134, log 126, coal 125, stone 105, plank 97, grain 88, water 84, ironore 58, flour 54, iron 50, bread 45, sword 25, pig 19, bow 9, spear 5, pick 4, axe 3, saw 2, shovel 1, hammer 1.
Goods consumed in the game: meat 110, stone 107, plank 105, coal 100, log 97, grain 73, water 65, ironore 50, iron 50, flour 46, bread 44, sword 19, pig 9, bow 8, pick 7, fish 6, axe 4, hammer 3, spear 3, shovel 2, saw 2, scythe 1.

What the buildings did (share of their time after being built):
- hq (60 building-min): Idle 100%
- quarry (107 building-min): Stone pile full, waiting for carriers 53%, Stone pile full, nothing needs it right now 22%, Cutting stone 17%, Bringing stone to the pile 8%, Worker picking up a pickaxe 0%
- wood (158 building-min): Log pile full, waiting for carriers 52%, Felling a tree 18%, Needs a worker with an axe 10%, Log pile full, nothing needs it right now 10%, Bringing a log to the pile 7%
- forest (113 building-min): No free ground to plant in range inside your border 67%, Planting a sapling 32%, Worker picking up a shovel 0%, Working 0%
- saw (105 building-min): Output pile full, waiting for carriers 54%, Output pile full, nothing needs it right now 25%, Sawing planks 12%, Waiting for logs 5%, Stacking outside 2%
- house (137 building-min): Idle 100%
- guard (249 building-min): Idle 99%, Soldiers on the way 1%, Waiting for a soldier 0%
- house2 (57 building-min): Idle 100%
- hunter (99 building-min): No game in range inside your border 26%, Meat pile full, waiting for carriers 26%, Hunting 17%, Bringing meat to the pile 13%, Needs a worker with a bow 13%
- coalmine (85 building-min): Coal pile full, waiting for carriers 26%, Needs bread or fish or meat: mining stopped 23%, Mining coal 19%, Deposit thinning: mining coal 18%, Coal pile full, nothing needs it right now 4%
- ironmine (51 building-min): Deposit worn out: finding little iron ore 58%, Iron ore pile full, waiting for carriers 22%, Needs meat or fish: mining stopped 5%, Deposit thinning: mining iron ore 5%, Bringing iron ore out 3%
- smelter (50 building-min): Waiting for iron ore 63%, Smelting iron 13%, Waiting for coal 11%, Output pile full, nothing needs it right now 6%, Waiting for coal and iron ore 5%
- smith (48 building-min): Waiting for iron 53%, Waiting for coal 42%, Forging pickaxe 1%, Worker picking up a hammer 1%, All tool targets met 1%
- weaponsmith (45 building-min): Waiting for iron 57%, Waiting for coal 29%, Forging sword 7%, Forging bow 3%, Stacking outside 2%
- barracks (45 building-min): Waiting for a free settler to train 46%, Waiting for weapons from the weaponsmith 38%, Weapons on the way 15%, Training soldiers 2%
- waterhut (44 building-min): Water pile full, waiting for carriers 60%, Water pile full, nothing needs it right now 18%, Bringing water to the pile 12%, Fetching water 10%, Working 0%
- farm (43 building-min): Grain pile full, waiting for carriers 63%, Sowing a field 15%, Harvesting grain 11%, Grain pile full, nothing needs it right now 5%, Bringing grain to the pile 5%
- mill (42 building-min): Output pile full, waiting for carriers 66%, Output pile full, nothing needs it right now 18%, Grinding flour 7%, Waiting for grain 5%, Stacking outside 3%
- bakery (42 building-min): Waiting for flour 63%, Baking bread 25%, Output pile full, nothing needs it right now 7%, Stacking outside 3%, Worker on the way 1%
- pigfarm (41 building-min): Output pile full, waiting for carriers 67%, Output pile full, nothing needs it right now 14%, Raising a pig 11%, Waiting for grain 6%, Stacking outside 1%
- butcher (40 building-min): Output pile full, waiting for carriers 64%, Needs a worker with an axe 31%, Butchering 2%, Waiting for pigs 1%, Worker picking up an axe 1%

Building sites, time per state (site-min): Waiting for a builder 9, Builders at work 9, Leveling the ground 7, Waiting for a digger 7, Waiting for materials 1.

Build order (placed at min:sec, finished at): quarry 0:02→0:26, wood 0:28→1:01, forest 0:40→1:17, saw 1:04→1:37, house 1:16→1:56, guard 1:30→2:12, house2 2:16→3:19, guard 2:30→3:44, hunter 3:36→4:13, wood 3:48→4:31, guard 3:52→5:13, forest 4:14→5:27, coalmine 4:32→5:46, guard 5:26→6:05, ironmine 8:44→9:21, smelter 9:28→10:26, smith 10:34→11:39, quarry 11:42→12:35, saw 12:18→13:02, weaponsmith 13:18→14:41, barracks 13:52→15:15, waterhut 14:22→15:44, hunter 14:44→16:20, wood 15:08→16:01, farm 15:32→17:05, mill 16:14→17:39, bakery 16:38→18:24, pigfarm 17:12→19:16, butcher 18:06→19:38, house 18:36→20:00, house 20:38→21:31, coalmine 28:38→29:34.

Orders given: sendUnit 441, place 32, armyTarget 6, profession 3, march 3, attack 2, release 2, toolKeep 1. None refused.

People changing jobs: new carrier 49, carrier -> soldier 28, carrier -> worker 22, new worker 1, carrier -> explorer 1, carrier -> geologist 1, new soldier 1.

People's orders (5077 in all, 4702 done): geologist geo 439, worker rest forest 251, worker gather forest 249, worker mine coalmine 207, worker rest farm 185, worker gather farm 184, worker rest coalmine 149, worker rest wood 129, worker rest hunter 127, worker gather wood 126, worker gather hunter 125, worker rest quarry 107, worker mine ironmine 107, worker gather quarry 105. Not done (outcome: times): failed: nothing left to search there ×340; ended: the person is gone (became a soldier, defeated or removed) ×4; failed: can't reach that spot ×1.

Failed path searches (who (task) why: times): explorer (explore 0) cut-off 1.

Fights and contact: attacked enemy buildings 3 times (first 29:54); took guard 33:38; killed bow 3, sword 47; lost people bow 6, sword 15, spear 3; first saw player 1 at 7:00.

Your notes (3 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×3 15:00–45:48 v256 builder frontier: posts 5, staffed 5, mines 2/1, barracks 1, soldiers 11, carriers 2, idle 0.


Script: 1980 turns, 0.2 ms average, worst 9 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 20261030: scheduled (Gold) vs original game NPC: undecided

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 22/4/2046/10/40 | 30/6/2570/10/50 |
| 30 | 34/6/2490/25/32 | 36/6/2692/8/68 |
| 45 | 38/6/2640/26/31 | 32/6/2542/8/68 |
| 60 | 38/6/2640/26/31 | 32/6/2542/8/68 |
| first | 10 12 15 16 - - | 10 16 20 21 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, saw 2, wood 2, guard 3, house 3, military 3, guard x2 4, house2 4, military x2 4, forest x2 5, hunter 5, wood x2 5, coalmine 6, ironmine 6, fisher 8, smelter 10, smith 12, quarry x2 13, saw x2 15, weaponsmith 15, barracks 16, ironmine x2 16, soldier 16, house x2 17, waterhut 17, farm 19, bakery 20, mill 20, pigfarm 21, coalmine x2 22, hunter x2 32, pigfarm x2 32.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, guard 2, house2 2, military 2, forest 3, guard x2 3, military x2 3, saw 3, hunter 4, wood x2 4, coalmine 5, quarry x2 5, ironmine 6, hunter x2 8, fisher 9, house 9, waterhut 9, smelter 10, farm 11, house x2 12, mill 12, bakery 13, farm x2 14, pigfarm 15, smith 16, coalmine x2 18, saw x2 19, forest x2 20, weaponsmith 20, barracks 21, butcher 22, ironmine x2 22, smelter x2 22, soldier 22.

Stock at minutes 15/30/45 (scheduled): pick 2/2/2, hammer 1/2/2, shovel 1/1/1, plank 6/38/38, stone 4/36/36.

War and gold at the end: scheduled: took 8, lost 0, killed 14, fallen 13, gold 0 in stock + 0 in vaults. original game NPC: took 0, lost 8, killed 13, fallen 14, gold 0 in stock + 0 in vaults, STUCK (town stopped growing).

At the end (what scheduled could see): enemy buildings known 22 (military 4); soldiers outside buildings 16 (bowmen 5); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: coalmine 1, ironmine 1.

Growth (what scheduled could see): last new building at minute 32; waiting: No free ground to plant in range inside your border x2; Needs bread or fish or meat x1; Waiting for iron x1; spare tools in stock: pick 2, hammer 2, shovel 1, axe 1, saw 1.

Soldiers every 5 min: 10 10 10 18 28 25 26 26 26 26 26 26 (original game NPC: 10 10 10 10 10 8 8 8 8 8 8 8).

First army orders (game min:sec): 13:48 armyTarget sword=10; 13:48 armyTarget spear=4; 13:48 armyTarget bow=6; 21:04 armyTarget sword=18; 21:04 armyTarget spear=8; 21:04 armyTarget bow=12; 23:26 attack 14 soldiers -> building 38; 25:24 attack 14 soldiers -> building 149; 25:56 march 3 soldiers -> 97,184; 27:56 attack 16 soldiers -> building 79; 28:18 march 4 soldiers -> 272,187; 29:48 attack 10 soldiers -> building 200.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 10 min, 2–30: settlers: No free settlers and every bed taken: build houses.
- 9 min, 14–23: stall: smith: waiting for coal 100% of the last 5 minutes.
- 6 min, 17–22: stall: weaponsmith: waiting for coal 70% of the last 5 minutes.
- 7 min, 18–24: stall: barracks: waiting for weapons from the weaponsmith 64% of the last 5 minutes.
- 10 min, 21–32: carriers: smith: waiting for coal 75% of the last 10 minutes while 39 lie in stock: too few carriers. Build more houses.
- 1 min, 21: carriers: pig farm: waiting for grain and water 88% of the last 10 minutes while 22 lie in stock: too few carriers. Build more houses.
- 1 min, 23: stall: pig farm: waiting for grain 78% of the last 5 minutes.
- 2 min, 24–25: carriers: pig farm: waiting for grain 73% of the last 10 minutes while 14 lie in stock: too few carriers. Build more houses.
- 34 min, 25–60: stall: forest: no free ground to plant in range inside your border 100% of the last 5 minutes.
- 3 min, 26–28: stall: sawmill: output pile full, waiting for carriers 100% of the last 5 minutes.
- 31 min, 27–60: weapons: 17 weapons lie unused: the barracks needs free settlers (build houses).
- 33 min, 27–60: stall: woodcutter: log pile full, waiting for carriers 100% of the last 5 minutes.
- 32 min, 28–60: stall: quarry: stone pile full, waiting for carriers 100% of the last 5 minutes.
- 4 min, 29–34: army: Lost 4 soldiers in the last 5 minutes.
- 29 min, 31–60: settlers: No free settlers: build houses.
- 27 min, 33–60: carriers: bakery: waiting for flour 95% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 26 min, 34–60: carriers: smelter: waiting for iron ore 93% of the last 10 minutes while 15 lie in stock: too few carriers. Build more houses.
- 1 min, 35: stall: weaponsmith: waiting for iron 100% of the last 5 minutes.
- 1 min, 35: stall: smelter: waiting for iron ore 97% of the last 5 minutes.
- 25 min, 36–60: carriers: weaponsmith: waiting for iron 94% of the last 10 minutes while 4 lie in stock: too few carriers. Build more houses.
- 21 min, 40–60: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 1 min, 53: orders: The order "sendUnit" was sent 30 times this minute: send it only when something changes.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 18 | 13 | 10 | 14 | 0 | 12 | 0 | 0 | 0 | 5 | 7 | 13 | 0 | 0 | 0 | 0 | 1 | 1 | 35 | 2046 | 7182 |
| 30 | 37 | 37 | 36 | 17 | 0 | 17 | 18 | 15 | 8 | 21 | 16 | 4 | 0 | 0 | 4 | 1 | 3 | 0 | 131 | 2490 | 12916 |
| 45 | 37 | 37 | 36 | 16 | 0 | 24 | 21 | 16 | 8 | 41 | 16 | 4 | 0 | 0 | 8 | 0 | 3 | 0 | 164 | 2640 | 13091 |
| 60 | 37 | 37 | 36 | 16 | 0 | 23 | 21 | 16 | 8 | 40 | 15 | 4 | 0 | 0 | 10 | 2 | 5 | 0 | 169 | 2640 | 13091 |

At the end: buildings (built+sites) guard 6, coalmine 4, house 3, quarry 2, wood 2, forest 2, saw 2, hunter 2, ironmine 2, pigfarm 2, hq 1, house2 1, fisher 1, smelter 1, smith 1, weaponsmith 1, barracks 1, waterhut 1, farm 1, mill 1, bakery 1.
People: worker 22, soldier 16, digger 2, builder 2, geologist 2, carrier 2, explorer 1; beds 50. Soldiers: sword 7, spear 4, bow 5.

Goods produced in the game: coal 144, fish 138, log 121, stone 100, plank 95, ironore 75, meat 66, iron 59, grain 50, water 49, flour 31, sword 25, bread 23, bow 12, pig 8, spear 7, pick 5, saw 2, axe 1, shovel 1, rod 1, hammer 1.
Goods consumed in the game: fish 131, coal 115, plank 103, stone 102, log 95, ironore 60, meat 55, iron 55, grain 39, water 31, bread 24, flour 23, sword 16, bow 9, pick 8, spear 5, hammer 3, axe 2, shovel 2, saw 2, rod 1, scythe 1.
Goods lost in the game: iron 5, plank 3, stone 3, coal 3, log 2, axe 1, saw 1, pick 1, shovel 1, rod 1, scythe 1.
Goods captured in the game: coal 14, meat 12, log 9, plank 8, pig 8, iron 5, grain 5, stone 4, fish 3, water 3, sword 1, axe 1, saw 1, pick 1, shovel 1, rod 1, scythe 1, bread 1.

What the buildings did (share of their time after being built):
- hq (60 building-min): Idle 100%
- quarry (107 building-min): Stone pile full, waiting for carriers 70%, Cutting stone 18%, Bringing stone to the pile 10%, Stone pile full, nothing needs it right now 1%, Worker picking up a pickaxe 0%
- wood (115 building-min): Log pile full, waiting for carriers 66%, Felling a tree 21%, Bringing a log to the pile 6%, Log pile full, nothing needs it right now 6%, Worker picking up an axe 0%
- forest (114 building-min): No free ground to plant in range inside your border 69%, Planting a sapling 31%, Worker picking up a shovel 0%, Idle 0%, Working 0%
- saw (104 building-min): Output pile full, waiting for carriers 73%, Output pile full, nothing needs it right now 12%, Sawing planks 12%, Stacking outside 2%, Worker picking up a saw 0%
- house (144 building-min): Idle 100%
- guard (286 building-min): Idle 99%, Soldiers on the way 1%, Waiting for a soldier 0%
- house2 (57 building-min): Idle 100%
- hunter (84 building-min): Meat pile full, waiting for carriers 74%, Hunting 10%, Bringing meat to the pile 8%, Meat pile full, nothing needs it right now 7%, Worker picking up a bow 0%
- coalmine (153 building-min): Coal pile full, waiting for carriers 45%, Needs bread or fish or meat: mining stopped 18%, Deposit worn out: finding little coal 11%, Deposit thinning: mining coal 10%, Mining coal 9%
- ironmine (99 building-min): Iron ore pile full, waiting for carriers 62%, Deposit worn out: finding little iron ore 13%, Deposit thinning: mining iron ore 8%, Mining iron ore 7%, Iron ore pile full, nothing needs it right now 6%
- fisher (52 building-min): Fish pile full, waiting for carriers 63%, Fishing 17%, Fish pile full, nothing needs it right now 16%, Bringing a fish to the pile 4%, Worker picking up a fishing rod 1%
- smelter (50 building-min): Waiting for iron ore 64%, Smelting iron 15%, Output pile full, nothing needs it right now 9%, Output pile full, waiting for carriers 6%, Stacking outside 3%
- smith (49 building-min): All tool targets met 63%, Waiting for coal 33%, Forging pickaxe 1%, Stacking outside 1%, Forging saw 1%
- weaponsmith (45 building-min): Waiting for iron 68%, Waiting for coal 15%, Forging sword 7%, Forging bow 3%, Stacking outside 3%
- barracks (45 building-min): Waiting for a free settler to train 67%, Waiting for weapons from the weaponsmith 24%, Weapons on the way 7%, Training soldiers 2%
- waterhut (43 building-min): Water pile full, waiting for carriers 79%, Bringing water to the pile 8%, Fetching water 6%, Water pile full, nothing needs it right now 6%, Worker on the way 0%
- farm (41 building-min): Grain pile full, waiting for carriers 82%, Sowing a field 8%, Harvesting grain 6%, Bringing grain to the pile 3%, Worker picking up a scythe 2%
- mill (41 building-min): Output pile full, waiting for carriers 86%, Waiting for grain 7%, Grinding flour 4%, Stacking outside 2%, Worker on the way 0%
- bakery (40 building-min): Waiting for flour 84%, Baking bread 13%, Waiting for flour and water 2%, Stacking outside 2%, Fetching from the pile 0%
- pigfarm (68 building-min): Output pile full, waiting for carriers 92%, Waiting for grain 5%, Raising a pig 3%, Waiting for grain and water 1%, Stacking outside 0%

Building sites, time per state (site-min): Builders at work 9, Waiting for a builder 8, Leveling the ground 7, Waiting for a digger 7.

Build order (placed at min:sec, finished at): quarry 0:02→0:31, wood 0:34→1:01, forest 0:46→1:22, saw 1:04→1:43, house 1:16→2:02, guard 1:30→2:22, house2 2:16→3:27, guard 2:38→3:49, wood 3:38→4:07, hunter 3:52→4:25, forest 4:06→4:50, coalmine 4:28→5:12, ironmine 4:46→5:27, guard 5:26→6:18, guard 6:26→7:03, fisher 7:22→7:58, smelter 8:42→9:50, smith 10:30→11:10, quarry 11:42→12:21, saw 12:56→14:02, weaponsmith 13:46→14:54, barracks 14:26→15:23, ironmine 14:34→15:51, house 15:00→16:16, waterhut 15:36→16:39, house 16:26→17:15, farm 17:02→18:36, mill 17:30→19:13, bakery 17:54→19:58, coalmine 18:22→21:03, pigfarm 18:48→20:43.

Demolished or burned: smith (burned) 29:55.

Orders given: sendUnit 283, place 31, attack 8, release 8, armyTarget 6, profession 3, march 2, toolKeep 1. None refused.

People changing jobs: new carrier 49, carrier -> soldier 29, carrier -> worker 21, new soldier 2, new worker 1, carrier -> explorer 1, carrier -> geologist 1.

People's orders (4870 in all, 4653 done): geologist geo 281, worker mine coalmine 268, worker rest forest 266, worker gather forest 264, worker eat coalmine 154, worker rest coalmine 144, worker rest fisher 139, worker gather fisher 138, carrier haul fish fisher -> coalmine 130, worker rest wood 123, worker gather wood 121, worker mine ironmine 115, carrier haul log wood -> saw 105, worker rest farm 103. Not done (outcome: times): failed: nothing left to search there ×177; failed: can't reach that spot ×1.

Failed path searches (who (task) why: times): explorer (explore 0) cut-off 1.

Fights and contact: attacked enemy buildings 9 times (first 23:26); took hq 25:04, guard 25:55, guard 28:16, smith 29:55, coalmine 30:17, coalmine 30:42, hunter 31:13, pigfarm 31:46; killed sword 11, bow 3; lost people bow 6, sword 6, spear 1; first saw player 2 at 7:00.

Your notes (3 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×3 15:00–45:00 v256 builder frontier: posts 6, staffed 6, mines 4/2, barracks 1, soldiers 16, carriers 2, idle 0.


Script: 1848 turns, 0.2 ms average, worst 7 ms, 0 over 0.3 s, 0 errors. Orders refused: none.

### Map 20261030: scheduled (Blue) vs original game NPC: **won** at 32 min

| min | scheduled | original game NPC |
|---|---|---|
| 15 | 27/4/2094/12/58 | 25/6/2549/10/40 |
| 30 | 42/9/3582/38/62 | 34/4/2088/4/68 |
| 33 | 45/12/4974/44/53 | 0/0/0/0/0 |
| first | 8 10 13 14 17 30 | 15 16 18 23 - - |

First built by scheduled (game minute; x2 = the second one; soldier = first trained): quarry 1, forest 2, saw 2, wood 2, fisher 3, guard 3, house 3, military 3, guard x2 4, house x2 4, military x2 4, hunter 5, wood x2 5, forest x2 6, ironmine 6, coalmine 7, smelter 8, smith 10, quarry x2 11, ironmine x2 12, saw x2 13, weaponsmith 13, barracks 14, house2 15, soldier 15, tower 17, tower x2 18, waterhut 18, farm 19, mill 19, butcher 20, pigfarm 20, bakery 21, house2 x2 23, coalmine x2 26, barracks x2 29, castle 30.

First built by original game NPC (game minute; x2 = the second one; soldier = first trained): quarry 1, wood 1, house2 2, coalmine 3, guard 3, guard x2 3, military 3, military x2 3, saw 3, fisher 4, wood x2 4, forest 5, ironmine 5, quarry x2 5, waterhut 7, farm 8, mill 9, bakery 11, house 11, farm x2 12, pigfarm 13, smelter 15, smith 16, stonemine 17, goldmine 18, weaponsmith 18, coalmine x2 19, house x2 20, saw x2 21, barracks 23, soldier 23, goldsmelter 24, vault 24, ironmine x2 25, vault x2 25, weaponsmith x2 26, smelter x2 27.

Stock at minutes 15/30 (scheduled): pick 2/1, hammer 1/1, shovel 1/1, plank 13/60, stone 13/50.

War and gold at the end: scheduled: took 8, lost 0, killed 11, fallen 13, gold 12 in stock + 0 in vaults. original game NPC: took 0, lost 8, killed 13, fallen 11, gold 0 in stock + 0 in vaults.

At the end (what scheduled could see): enemy buildings known 0 (military 0); soldiers outside buildings 27 (bowmen 7); military sites unfinished 0; posts waiting for a swordsman 0; pioneers 0; without resource: ironmine 2.

Growth (what scheduled could see): last new building at minute 32; waiting: No free ground to plant in range inside your border x1; Waiting for coal x1; Waiting for pigs x1; spare tools in stock: pick 2, hammer 3, shovel 2, axe 2, saw 2.

Soldiers every 5 min: 10 10 12 23 29 38 44 (original game NPC: 10 10 10 10 12 4 0).

First army orders (game min:sec): 11:58 armyTarget sword=10; 11:58 armyTarget spear=4; 11:58 armyTarget bow=6; 25:04 armyTarget sword=18; 25:04 armyTarget spear=8; 25:04 armyTarget bow=12; 25:48 attack 15 soldiers -> building 1; 27:44 attack 15 soldiers -> building 145; 28:26 attack 8 soldiers -> building 236; 28:58 attack 10 soldiers -> building 81; 29:42 attack 15 soldiers -> building 150; 30:26 attack 13 soldiers -> building 141.

#### Game log: scheduled

Advisor tips (checked every game minute; minutes held, first and last minute, the latest text):
- 6 min, 2–23: settlers: No free settlers and every bed taken: build houses.
- 1 min, 7: army: Lost 4 soldiers in the last 5 minutes, and no barracks to train new ones.
- 5 min, 12–22: orders: The order "sendUnit" was sent 31 times this minute: send it only when something changes.
- 8 min, 15–22: stall: weaponsmith: waiting for coal 61% of the last 5 minutes.
- 1 min, 21: carriers: mill: waiting for grain 85% of the last 10 minutes while 6 lie in stock: too few carriers. Build more houses.
- 2 min, 21–23: carriers: pig farm: waiting for grain 88% of the last 10 minutes while 4 lie in stock: too few carriers. Build more houses.
- 9 min, 22–32: stall: pig farm: waiting for grain 59% of the last 5 minutes.
- 11 min, 22–32: stall: butcher: waiting for pigs 81% of the last 5 minutes.
- 1 min, 23: stall: hunter: meat pile full, waiting for carriers 62% of the last 5 minutes.
- 7 min, 24–30: stall: smith: waiting for coal 67% of the last 5 minutes.
- 1 min, 27: land: Your land hasn't grown for 8 minutes: build a small tower at your border to claim more.
- 3 min, 31–33: stall: forest: no free ground to plant in range inside your border 89% of the last 5 minutes.
- 1 min, 33: carriers: butcher: waiting for pigs 84% of the last 10 minutes while 8 lie in stock: too few carriers. Build more houses.
- 1 min, 33: stall: iron mine: deposit worn out 62% of the last 5 minutes.

Every 15 min (stock of the main goods; carriers without a job; goods waiting to be carried; land; tiles seen):

| min | log | plank | stone | fish | bread | meat | water | grain | flour | coal | ironore | iron | goldore | gold | sword | spear | bow | idle carriers | waiting | land | seen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 15 | 23 | 14 | 14 | 17 | 0 | 16 | 0 | 0 | 0 | 8 | 13 | 16 | 0 | 0 | 2 | 0 | 0 | 13 | 59 | 2094 | 6996 |
| 30 | 70 | 59 | 50 | 23 | 14 | 17 | 17 | 6 | 11 | 8 | 4 | 19 | 3 | 0 | 2 | 0 | 0 | 3 | 102 | 3582 | 14114 |
| 33 | 94 | 175 | 166 | 33 | 15 | 17 | 32 | 27 | 21 | 38 | 8 | 27 | 3 | 12 | 3 | 0 | 2 | 0 | 107 | 4974 | 16391 |

At the end: buildings (built+sites) guard 9, wood 3, house 3, house2 3, quarry 2, forest 2, saw 2, ironmine 2, coalmine 2, barracks 2, tower 2, hq 1, fisher 1, hunter 1, smelter 1, smith 1, weaponsmith 1, waterhut 1, farm 1, mill 1, pigfarm 1, butcher 1, bakery 1, castle 1.
People: soldier 27, worker 24, carrier 22, digger 2, builder 2, geologist 2, explorer 1; beds 90. Soldiers: sword 14, spear 6, bow 7.

Goods produced in the game: log 165, coal 152, stone 140, plank 129, ironore 80, iron 80, meat 79, water 75, grain 75, fish 72, flour 54, bread 40, sword 31, pig 15, bow 11, spear 6, pick 4, axe 3, saw 2, shovel 1, hammer 1, rod 1.
Goods consumed in the game: stone 142, coal 140, plank 137, log 129, ironore 80, grain 70, meat 62, iron 60, fish 58, water 57, flour 41, sword 29, bread 25, pig 15, bow 13, pick 8, spear 6, axe 4, hammer 3, shovel 2, saw 2, rod 1, scythe 1.
Goods lost in the game: log 8, coal 6, plank 3, stone 3, sword 1.
Goods captured in the game: plank 152, stone 144, log 62, coal 32, grain 22, water 14, fish 13, gold 12, flour 8, pig 8, ironore 8, iron 7, goldore 3, sword 2, bow 2, axe 1, saw 1, pick 1, shovel 1, hammer 1, rod 1, scythe 1.

What the buildings did (share of their time after being built):
- hq (33 building-min): Idle 100%
- quarry (55 building-min): Cutting stone 44%, Stone pile full, nothing needs it right now 29%, Bringing stone to the pile 21%, Stone pile full, waiting for carriers 6%, Worker picking up a pickaxe 1%
- wood (83 building-min): Felling a tree 44%, Log pile full, nothing needs it right now 31%, Bringing a log to the pile 16%, Log pile full, waiting for carriers 8%, Worker picking up an axe 1%
- forest (59 building-min): Planting a sapling 79%, No free ground to plant in range inside your border 20%, Worker picking up a shovel 0%, Idle 0%, Working 0%
- saw (52 building-min): Output pile full, nothing needs it right now 43%, Sawing planks 31%, Output pile full, waiting for carriers 14%, Stacking outside 7%, Waiting for logs 3%
- house (86 building-min): Idle 100%
- guard (131 building-min): Idle 99%, Soldiers on the way 0%, Waiting for a soldier 0%
- fisher (30 building-min): Fish pile full, nothing needs it right now 61%, Fish pile full, waiting for carriers 18%, Fishing 15%, Bringing a fish to the pile 3%, No fish in range next to your land 2%
- hunter (29 building-min): Meat pile full, nothing needs it right now 55%, Meat pile full, waiting for carriers 17%, Hunting 17%, Bringing meat to the pile 11%, Worker picking up a bow 1%
- ironmine (49 building-min): Deposit thinning: mining iron ore 34%, Deposit worn out: finding little iron ore 27%, Mining iron ore 13%, Iron ore pile full, waiting for carriers 10%, Iron ore pile full, nothing needs it right now 8%
- coalmine (35 building-min): Mining coal 52%, Deposit thinning: mining coal 30%, Bringing coal out 12%, Worker picking up a pickaxe 3%, Came back empty-handed 2%
- smelter (25 building-min): Smelting iron 40%, Output pile full, nothing needs it right now 25%, Output pile full, waiting for carriers 10%, Stacking outside 8%, Waiting for coal 7%
- smith (24 building-min): All tool targets met 49%, Waiting for coal 41%, Forging pickaxe 2%, Forging axe 2%, Worker picking up a hammer 2%
- weaponsmith (20 building-min): Waiting for coal 46%, Forging sword 19%, All weapon targets met 13%, Forging bow 7%, Stacking outside 7%
- barracks (24 building-min): Weapons on the way 52%, Waiting for weapons from the weaponsmith 41%, Soldier targets met 5%, Training soldiers 2%, Idle 0%
- house2 (38 building-min): Idle 100%
- tower (32 building-min): Idle 99%, Soldiers on the way 1%, Waiting for a soldier 0%
- waterhut (15 building-min): Water pile full, nothing needs it right now 31%, Fetching water 29%, Bringing water to the pile 23%, Water pile full, waiting for carriers 16%, Worker on the way 1%
- farm (14 building-min): Sowing a field 46%, Harvesting grain 31%, Bringing grain to the pile 18%, Worker picking up a scythe 5%, Idle 0%
- mill (14 building-min): Waiting for grain 37%, Output pile full, nothing needs it right now 25%, Grinding flour 21%, Stacking outside 10%, Output pile full, waiting for carriers 4%
- pigfarm (14 building-min): Waiting for grain 67%, Raising a pig 27%, Stacking outside 3%, Worker on the way 3%, Fetching from the pile 0%
- butcher (13 building-min): Waiting for pigs 82%, Butchering 9%, Worker picking up an axe 6%, Stacking outside 3%, Fetching from the pile 1%
- bakery (12 building-min): Baking bread 76%, Stacking outside 9%, Waiting for flour 4%, Output pile full, nothing needs it right now 4%, Worker on the way 4%
- castle (3 building-min): Idle 92%, Soldiers on the way 8%

Building sites, time per state (site-min): Leveling the ground 13, Builders at work 12, Waiting for a digger 8, Waiting for a builder 6, Waiting for materials 2.

Build order (placed at min:sec, finished at): quarry 0:02→0:28, wood 0:32→1:03, forest 0:44→1:21, saw 1:06→1:48, house 1:18→2:07, guard 1:30→2:24, fisher 1:32→2:45, house 2:18→3:08, guard 2:30→3:33, hunter 3:26→4:04, wood 3:38→4:21, guard 3:40→4:52, forest 4:06→5:13, ironmine 4:24→5:33, guard 5:06→5:51, coalmine 5:36→6:15, smelter 6:32→7:35, house 7:38→8:14, smith 8:40→9:29, wood 9:32→10:29, quarry 9:58→10:54, ironmine 10:32→11:32, saw 11:18→12:04, weaponsmith 11:56→12:49, barracks 12:28→13:44, house2 13:14→14:16, tower 14:58→16:14, tower 16:26→17:28, waterhut 16:40→17:57, farm 17:24→18:32, mill 17:36→18:56, pigfarm 18:18→19:31, butcher 18:58→19:53, bakery 19:26→20:45, house2 20:10→22:41, house2 23:10→24:32, coalmine 24:02→25:03, castle 25:02→29:43.

Demolished or burned: weaponsmith (burned) 31:56.

Orders given: sendUnit 357, place 38, attack 9, release 8, armyTarget 6, profession 3, toolKeep 1. None refused.

People changing jobs: new carrier 90, carrier -> soldier 47, carrier -> worker 24, new soldier 3, carrier -> explorer 1, carrier -> geologist 1.

People's orders (5711 in all, 5362 done): geologist geo 355, worker rest forest 250, worker gather forest 248, worker mine coalmine 203, worker rest wood 168, worker gather wood 165, worker rest farm 157, worker gather farm 156, worker rest coalmine 154, worker rest quarry 142, carrier haul log wood -> saw 141, worker gather quarry 140, worker mine ironmine 135, worker rest saw 131. Not done (outcome: times): failed: nothing left to search there ×277; ended: the person is gone (became a soldier, defeated or removed) ×20; failed: can't reach that spot ×1.

Failed path searches (who (task) why: times): explorer (explore 0) cut-off 1.

Fights and contact: attacked enemy buildings 10 times (first 25:48); took hq 27:23, guard 27:51, barracks 28:29, guard 29:21, guard 30:05, guard 30:31, guard 31:24, weaponsmith 31:56; killed bow 5, sword 6; lost people sword 6, bow 7; first saw player 1 at 7:00.

Your notes (2 in all; notes that differ only in their numbers are grouped: times, first and last time, the latest text):
- ×2 15:00–30:06 v256 builder frontier: posts 10, staffed 9, mines 2/2, barracks 2, soldiers 25, carriers 31, idle 6.


Script: 1038 turns, 0.3 ms average, worst 9 ms, 0 over 0.3 s, 0 errors. Orders refused: none.
