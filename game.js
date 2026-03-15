// --- Sprach-Konfiguration (i18n) ---
let currentLang = 'de';
const translations = {
    de: {
        level: "Level", points: "Punkte", huts: "Unterkünfte", toNextLevel: "Punkte bis Level Up:",
        clickHint: "Tipp: Drag & Drop zum Verschieben. Doppelklick auf Objekt = Haufen bilden.",
        catTime: "Zeit & Leistung", catPop: "Population", catBuild: "Gebäude & Orte", catNature: "Natur & Ressourcen",
        statTimeTitle: "Zeit & Leistung", statStart: "Spielstart:", statActive: "Aktive Punkte:", statPassive: "Passive Punkte:",
        statPopTitle: "Population", statAlive: "Aktuell lebend:", statBorn: "Bisher geboren:", statOldest: "Ältestes Wesen:",
        thObj: "Objekt", thCurr: "Aktuell", thTot: "Gesamt",
        statCreatures: "Wesen", statZombies: "Zombie-Wesen", statBeds: "Schlaflager", statBerries: "Beerensträucher", statGraves: "Gräber", statStatues: "Statuen / Monuments", statChests: "Schatztruhen",
        statTrees: "Bäume", statBoulders: "Felsen", statFood: "Nahrung (Äpfel)", statGoldApples: "Goldene Äpfel", statPlants: "Wachsende Saat", statWood: "Holz (Boden)", statStone: "Stein (Boden)", statSeed: "Saatgut (Boden)",
        statFirepits: "Feuerstellen", statWells: "Brunnen", statMushrooms: "Pilze", statWeeds: "Unkraut", statFlowers: "Wildblumen", statComposts: "Komposter", statTotems: "Schutztotems", statTraps: "Zombiefallen",
        statCauldrons: "Zauberkessel", statWindmills: "Windmühlen", playersSince: "Spieler seit",
        impVisSince: "Besucher seit (Datum):", impVisOnline: "Aktuell online:", impVisToday: "Besucher heute:", impVisYest: "Besucher gestern:", impVisTotal: "Besucher gesamt:",
        ttStage: "Lebensphase", stage_child: "Kind", stage_adult: "Erwachsener", stage_senior: "Senior", graveOf: "Grab von Wesen #",
        ttHunger: "Energie", ttInv: "Inventar", ttAction: "Aktion", ttReadyIn: "Wächst... Fertig in", ttDecay: "Verschwindet in", ttClose: "(Klick zum Schließen)",
        actWander: "Wandern", actFood: "Nahrung suchen", actSeekHut: "Schutz suchen", actBuild: "Bauen", actPlant: "Pflanzen", actChop: "Holz fällen", actMine: "Stein abbauen", actGather: "Sammeln",
        actWeed: "Unkraut jäten", actDrink: "Wasser trinken", actMushroom: "Pilz essen", actBuildFirepit: "Feuerstelle bauen", actBuildWell: "Brunnen bauen",
        actHarvestBerry: "Beeren pflücken", actSleep: "Im Lager schlafen", actMonolith: "Erleuchtung finden", actChest: "Truhe knacken", actBuildBed: "Schlaflager bauen",
        actFlower: "Blume pflücken", actBuildCompost: "Kompost bauen", actCompost: "Unkraut recyceln", actStartStatue: "Statue beginnen", actDeliverStatue: "Statue bauen", actBuildTotem: "Schutztotem bauen", actBuildTrap: "Falle bauen",
        actBuildCauldron: "Zauberkessel bauen", actBuildWindmill: "Windmühle bauen",
        actFollowPlayer: "Folgt Spieler", actPlay: "Spielen", actVandalize: "Randaliert", actChase: "Jagt", actFlee: "Flieht panisch!", actPush: "Schiebt Objekt",
        nameTree: "Baum (Liefert Holz)", nameBoulder: "Felsen (Liefert Stein)", nameHut: "Unterkunft (Sicherer Hafen)", nameGravestone: "Grabstein (Liefert Stein)",
        nameFirepit: "Feuerstelle (Wärme & Soziales)", nameWell: "Brunnen (Speed-Boost)", nameWeed: "Unkraut (Blockade)", nameMushroom: "Pilz (Risiko-Nahrung)",
        nameBerry: "Beerenstrauch (Dauerhafte Nahrung)", nameBed: "Schlaflager (Regeneration)", nameChest: "Schatztruhe (Beute)",
        nameFood: "Apfel (Füllt Energie auf)", nameGoldApple: "Goldener Apfel (Heilung & Zombie-Schutz)", nameSeed: "Saatgut (Rohstoff / Pflanze)", nameWood: "Holz (Baumaterial)", nameStone: "Stein (Baumaterial)", namePlant: "Keimling (Wird zu Nahrung)",
        nameFlower: "Wildblume (Motivation & Speed)", nameCompost: "Kompost (Unkraut zu Rohstoffen)", nameStatueSite: "Baustelle der Statue", nameStatue: "Statue (Globaler Boost)", nameFirefly: "Glühwürmchen (Magisch!)",
        nameTotem: "Schutztotem (Vertreibt Zombies)", nameZombie: "Zombie-Wesen (Grün & Böse, jagt normale Wesen)", nameTrap: "Zombiefalle (Schnappt zu!)",
        nameCauldron: "Zauberkessel (Heilt Zombies)", nameWindmill: "Windmühle (Schnelles Wachstum)",
        btnReset: "Zurücksetzen", btnGuide: "Anleitung", btnYt: "YouTube", btnImprint: "Impressum", btnClose: "Schließen",
        toastMsg: "Punkte in Abwesenheit gesammelt!",
        modalResetText: "Möchtest du das Spiel wirklich zurücksetzen? Alle Fortschritte gehen verloren.", modalResetYes: "Ja, zurücksetzen", modalResetNo: "Abbrechen",
        guideTitle: "Anleitung: A Dot's Life",
        guideP1: "Dies ist ein Zero-Player-Game (ZPG). Die Wesen agieren völlig eigenständig. Sie suchen Nahrung, bauen Gebäude und lernen aus ihren Aktionen.",
        guideP2: "Als Spieler kannst du einfach entspannt zuschauen, oder aktiv als 'Gott' eingreifen:",
        guideLi1: "Drag & Drop: Jedes Objekt und Wesen kann per Maus verschoben werden.",
        guideLi2: "Doppelklick (Wesen): Heilt das Wesen.",
        guideLi3: "Doppelklick (Objekt): Zieht alle gleichen Objekte auf der Karte in einem Haufen zusammen.",
        guideLi4: "Klick ins Leere: Erschafft einen rettenden Apfel (kostet 1 Punkt).",
        guideP3: "Nachts erwachen gefährliche Zombie-Wesen. Normale Wesen suchen dann Schutz in den Unterkünften. Totems halten Zombies auf Abstand und goldene Äpfel machen immun.",
        guideP4: "Tipp: Nutze das kleine Tür-Symbol oben links, um als Avatar selbst durch die Welt zu laufen (WASD + Leertaste)!"
    },
    en: {
        level: "Level", points: "Points", huts: "Shelters", toNextLevel: "Points to Level Up:",
        clickHint: "Hint: Drag & Drop to move. Double-click object = Pile formation.",
        catTime: "Time & Performance", catPop: "Population", catBuild: "Buildings & Places", catNature: "Nature & Resources",
        statTimeTitle: "Time & Performance", statStart: "Game started:", statActive: "Active Points:", statPassive: "Passive Points:",
        statPopTitle: "Population", statAlive: "Currently alive:", statBorn: "Born total:", statOldest: "Oldest Creature:",
        thObj: "Object", thCurr: "Current", thTot: "Total",
        statCreatures: "Creatures", statZombies: "Zombie-Creatures", statBeds: "Beds", statBerries: "Berry Bushes", statGraves: "Graves", statStatues: "Statues / Monuments", statChests: "Chests",
        statTrees: "Trees", statBoulders: "Boulders", statFood: "Food (Apples)", statGoldApples: "Golden Apples", statPlants: "Growing Seeds", statWood: "Wood (Floor)", statStone: "Stone (Floor)", statSeed: "Seeds (Floor)",
        statFirepits: "Firepits", statWells: "Wells", statMushrooms: "Mushrooms", statWeeds: "Weeds", statFlowers: "Wildflowers", statComposts: "Composters", statTotems: "Ward Totems", statTraps: "Zombie Traps",
        statCauldrons: "Magic Cauldrons", statWindmills: "Windmills", playersSince: "Players since",
        impVisSince: "Visitors since (Date):", impVisOnline: "Currently online:", impVisToday: "Visitors today:", impVisYest: "Visitors yesterday:", impVisTotal: "Total visitors:",
        ttStage: "Life Stage", stage_child: "Child", stage_adult: "Adult", stage_senior: "Senior", graveOf: "Grave of Creature #",
        ttHunger: "Energy", ttInv: "Inventory", ttAction: "Action", ttReadyIn: "Growing... Ready in", ttDecay: "Decays in", ttClose: "(Click to close)",
        actWander: "Wandering", actFood: "Seeking Food", actSeekHut: "Seeking Shelter", actBuild: "Building", actPlant: "Planting", actChop: "Chopping Wood", actMine: "Mining Stone", actGather: "Gathering",
        actWeed: "Weeding", actDrink: "Drinking Water", actMushroom: "Eating Mushroom", actBuildFirepit: "Building Firepit", actBuildWell: "Building Well",
        actHarvestBerry: "Harvesting Berries", actSleep: "Sleeping in Bed", actMonolith: "Finding Enlightenment", actChest: "Opening Chest", actBuildBed: "Building Bed",
        actFlower: "Picking Flower", actBuildCompost: "Building Compost", actCompost: "Recycling Weed", actStartStatue: "Starting Statue", actDeliverStatue: "Building Statue", actBuildTotem: "Building Totem", actBuildTrap: "Building Trap",
        actBuildCauldron: "Building Cauldron", actBuildWindmill: "Building Windmill",
        actFollowPlayer: "Following Player", actPlay: "Playing", actVandalize: "Vandalizing", actChase: "Chasing", actFlee: "Fleeing in Panic!", actPush: "Pushing Object",
        nameTree: "Tree (Yields Wood)", nameBoulder: "Boulder (Yields Stone)", nameHut: "Shelter (Safe Haven)", nameGravestone: "Gravestone (Yields Stone)",
        nameFirepit: "Firepit (Warmth & Social)", nameWell: "Well (Speed Boost)", nameWeed: "Weed (Obstacle)", nameMushroom: "Mushroom (Risk Food)",
        nameBerry: "Berry Bush (Renewable Food)", nameBed: "Bed (Regeneration)", nameChest: "Treasure Chest (Loot)",
        nameFood: "Apple (Restores Energy)", nameGoldApple: "Golden Apple (Healing & Zombie-Ward)", nameSeed: "Seed (Resource / Plant)", nameWood: "Wood (Building Material)", nameStone: "Stone (Building Material)", namePlant: "Sprout (Grows into Food)",
        nameFlower: "Wildflower (Motivation & Speed)", nameCompost: "Compost (Weed to Resources)", nameStatueSite: "Statue Construction Site", nameStatue: "Statue (Global Boost)", nameFirefly: "Firefly (Magic!)",
        nameTotem: "Ward Totem (Repels Zombies)", nameZombie: "Zombie-Creature (Green & Evil, chases normal ones)", nameTrap: "Zombie Trap (Snaps shut!)",
        nameCauldron: "Magic Cauldron (Cures Zombies)", nameWindmill: "Windmill (Fast Growth)",
        btnReset: "Reset", btnGuide: "Guide", btnYt: "YouTube", btnImprint: "Imprint", btnClose: "Close",
        toastMsg: "Points collected while away!",
        modalResetText: "Are you sure you want to reset the game? All progress will be lost.", modalResetYes: "Yes, reset", modalResetNo: "Cancel",
        guideTitle: "Guide: A Dot's Life",
        guideP1: "This is a Zero-Player-Game (ZPG). The creatures act entirely on their own. They find food, build structures, and learn from their actions.",
        guideP2: "As a player, you can simply relax and watch, or actively intervene:",
        guideLi1: "Drag & Drop: Freely move any object or creature with your mouse.",
        guideLi2: "Double-Click (Creature): Heals the creature.",
        guideLi3: "Double-Click (Object): Magically gathers all objects of the same type into a pile.",
        guideLi4: "Click on empty space: Spawns a life-saving apple (costs 1 point).",
        guideP3: "At night, dangerous Zombie creatures awaken. Normal creatures seek shelter in huts. Totems keep zombies at bay, and golden apples grant immunity.",
        guideP4: "Tip: Use the door icon in the top left to enter the world as an avatar (WASD + Space to interact)!"
    }
};

const config = {
    logicTickRate: 1000, renderTickRate: 50,  
    hungerLossPerTick: 1, foodGainPerBite: 40, 
    reproduceThreshold: 80, levelUpThresholdBase: 500, creatureSpeed: 3.5,
    decayTimeMs: 60000, plantGrowTimeMs: 10000, hutDecayTimeMs: 300000, boulderDecayTimeMs: 600000, 
    baseLifespanMs: 600000, wellBoostMs: 30000, berryRegenMs: 120000, chestWorkAmt: 10, flowerBoostMs: 120000,
    statueLifeMs: 259200000, dayNightCycleMs: 300000, 
    costHutWood: 2, costHutStone: 2, costFirepitWood: 3, costFirepitStone: 1, costWellStone: 5, costBedWood: 2, costCompostWood: 2,
    costStatueWood: 10, costStatueStone: 20, costTotemWood: 2, costTotemStone: 4, costTrapWood: 1, costTrapStone: 1,
    costCauldronWood: 2, costCauldronStone: 5, costWindmillWood: 5, costWindmillStone: 5,
    points: { eat: 2, gather: 1, plant: 2, chop: 3, mine: 3, build: 15, buildFirepit: 10, buildWell: 15, buildBed: 5, buildCompost: 10, buildTotem: 15, buildTrap: 10, buildCauldron: 20, buildWindmill: 20, useCompost: 5, birth: 10, weed: 2, drink: 1, mushroom: 5, harvestBerry: 5, openChest: 50, flower: 5, deliverStatue: 2, finishStatue: 50, freeAction: 1, killZombie: 20, catchFirefly: 15 }
};

let gameState = {
    points: 0, level: 1, pointsActive: 0, pointsPassive: 0,
    gameStartTime: Date.now(), maxAgeAchieved: 0, lastActiveTime: Date.now(), cycleOffset: Date.now(),
    creatures: [], huts: [], items: [], plants: [], statics: [], effects: [], weather: 'clear', weatherUntil: 0, fireflies: [],
    wasNight: false,
    totals: { creatures: 0, zombies: 0, huts: 0, trees: 0, boulders: 0, graves: 0, food: 0, goldapples: 0, plants: 0, wood: 0, stone: 0, seed: 0, firepits: 0, wells: 0, weeds: 0, mushrooms: 0, berries: 0, beds: 0, chests: 0, flowers: 0, composts: 0, statues: 0, totems: 0, traps: 0, cauldrons: 0, windmills: 0 },
    uidCounter: 0, lastSaveTime: Date.now()
};

let player = { active: false, x: 400, y: 300, speed: 6, inv: { weed: 0, seed: 0 }, facing: 1 };
const pKeys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, w: false, a: false, s: false, d: false };

let activeTooltip = { targetId: null, expires: 0 };
let currentMouseX = 0; let currentMouseY = 0;
let draggedEntity = null; 
let logicInt, renderInt;

const worldEl = document.getElementById('game-world');
const tooltipEl = document.getElementById('tooltip');
const toastEl = document.getElementById('offline-toast');
const skyEl = document.getElementById('sky-indicator');
const clockEl = document.getElementById('clock-indicator');
const resetModal = document.getElementById('reset-modal');
const guideModal = document.getElementById('guide-modal');
const imprintModal = document.getElementById('imprint-modal');

const ui = {
    level: document.getElementById('level-display'), points: document.getElementById('points-display'),
    pointsNeeded: document.getElementById('points-needed-value'),
    start: document.getElementById('stat-start'), active: document.getElementById('stat-active'), passive: document.getElementById('stat-passive'),
    oldest: document.getElementById('stat-oldest'), langBtn: document.getElementById('lang-btn'), 
    btnDoor: document.getElementById('btn-door'),
    btnReset: document.getElementById('btn-reset'), btnGuide: document.getElementById('btn-guide'), 
    btnImprint: document.getElementById('btn-imprint'), btnYt: document.getElementById('btn-yt'),
    btnResetYes: document.getElementById('btn-reset-yes'), btnResetNo: document.getElementById('btn-reset-no')
};

let worldWidth = 800, worldHeight = 600;

function init() {
    updateWorldSize(); window.addEventListener('resize', updateWorldSize);
    
    const savedLang = localStorage.getItem('aDotsLifeLang') || localStorage.getItem('sentientSparksLang');
    if (savedLang) setLanguage(savedLang);
    else setLanguage('de'); 
    
    checkStorageAndOfflineProgress();
    if (gameState.creatures.length === 0) spawnCreature(worldWidth / 2, worldHeight / 2);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) { stopLoops(); gameState.lastActiveTime = Date.now(); } 
        else { let ticks = Math.floor((Date.now() - gameState.lastActiveTime) / config.logicTickRate); if (ticks > 0) simulatePassiveProgress(ticks, false); startLoops(); }
    });

    worldEl.addEventListener('mousemove', (e) => { 
        const rect = worldEl.getBoundingClientRect(); 
        currentMouseX = e.clientX - rect.left; currentMouseY = e.clientY - rect.top; 
        
        if (draggedEntity) {
            worldEl.style.cursor = 'grabbing';
            draggedEntity.x = Math.max(15, Math.min(currentMouseX, worldWidth - 15));
            draggedEntity.y = Math.max(15, Math.min(currentMouseY, worldHeight - 15));
            if (activeTooltip.targetId === draggedEntity.id) {
                tooltipEl.style.left = `${draggedEntity.x}px`; tooltipEl.style.top = `${draggedEntity.y + 20}px`;
            }
        }
    });

    worldEl.addEventListener('mousedown', (e) => {
        let clickedEntity = findEntityAt(currentMouseX, currentMouseY);
        let clickedFirefly = gameState.fireflies.find(f => Math.hypot(f.x - currentMouseX, f.y - currentMouseY) < 30);

        if (clickedFirefly) {
            catchFirefly(clickedFirefly.id);
        } else if (clickedEntity) {
            activeTooltip = { targetId: clickedEntity.id, expires: Infinity };
            tooltipEl.style.left = `${currentMouseX + 15}px`; tooltipEl.style.top = `${currentMouseY + 15}px`;
            draggedEntity = clickedEntity;
            if(clickedEntity.type === 'creature') clickedEntity.pausedUntil = Date.now() + 1000;
        } else { 
            if (!tooltipEl.classList.contains('hidden')) {
                activeTooltip.expires = 0; tooltipEl.classList.add('hidden');
            } else {
                spawnItem('food', currentMouseX, currentMouseY); awardPoints(1); 
            }
        }
    });

    window.addEventListener('mouseup', () => { draggedEntity = null; worldEl.style.cursor = 'crosshair'; });

    worldEl.addEventListener('dblclick', (e) => {
        let clickedEntity = findEntityAt(currentMouseX, currentMouseY);
        if (clickedEntity) {
            if (clickedEntity.type === 'creature') {
                if(!clickedEntity.isZombie) { clickedEntity.hunger = Math.min(100, clickedEntity.hunger + 10); }
                if(activeTooltip.targetId === clickedEntity.id) activeTooltip.expires = Infinity;
            } else {
                let allSameType = [];
                if (gameState.items.some(i => i.type === clickedEntity.type)) allSameType = gameState.items.filter(i => i.type === clickedEntity.type);
                else if (gameState.statics.some(s => s.type === clickedEntity.type)) allSameType = gameState.statics.filter(s => s.type === clickedEntity.type);
                else if (gameState.plants.some(p => p.type === clickedEntity.type)) allSameType = gameState.plants.filter(p => p.type === clickedEntity.type);
                else if (gameState.huts.some(h => h.type === clickedEntity.type)) allSameType = gameState.huts.filter(h => h.type === clickedEntity.type);
                
                let others = allSameType.filter(o => o.id !== clickedEntity.id);
                let count = others.length;
                if (count > 0) {
                    let maxSpread = Math.min(100, 30 + count * 2); 
                    others.forEach((obj) => {
                        let r = Math.sqrt(Math.random()) * maxSpread; 
                        let theta = Math.random() * 2 * Math.PI;
                        obj.x = Math.max(15, Math.min(clickedEntity.x + r * Math.cos(theta), worldWidth - 15));
                        obj.y = Math.max(15, Math.min(clickedEntity.y + r * Math.sin(theta), worldHeight - 15));
                    });
                    spawnEffect('✨', clickedEntity.x, clickedEntity.y, 'fx-flash');
                }
            }
        }
    });

    tooltipEl.addEventListener('mousedown', (e) => { e.stopPropagation(); activeTooltip.expires = 0; tooltipEl.classList.add('hidden'); });

    window.addEventListener('keydown', e => {
        if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d',' '].includes(e.key)) {
            if (e.key === ' ' && player.active) { e.preventDefault(); handlePlayerInteract(); }
            else { pKeys[e.key] = true; }
        }
    });
    window.addEventListener('keyup', e => {
        if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(e.key)) pKeys[e.key] = false;
    });

    ui.btnDoor.addEventListener('click', () => {
        player.active = !player.active;
        triggerScreenFlash();
        if (player.active) {
            player.x = worldWidth / 2; player.y = worldHeight / 2;
            ui.btnDoor.textContent = '🚪🔒';
        } else {
            gameState.creatures.forEach(c => {
                if (c.target && c.target.actionStr === 'actFollowPlayer') { c.target = null; c.mood = '😀'; }
            });
            ui.btnDoor.textContent = '🚪🚶';
        }
    });

    ui.btnGuide.addEventListener('click', () => guideModal.classList.remove('hidden'));
    document.getElementById('btn-close-guide').addEventListener('click', () => guideModal.classList.add('hidden'));

    ui.btnImprint.addEventListener('click', () => imprintModal.classList.remove('hidden'));
    document.getElementById('btn-close-imprint').addEventListener('click', () => imprintModal.classList.add('hidden'));

    ui.btnYt.addEventListener('click', () => { window.open('http://www.youtube.com/@Datenschrauber', '_blank'); });
    ui.btnReset.addEventListener('click', () => { resetModal.classList.remove('hidden'); });
    ui.btnResetNo.addEventListener('click', () => { resetModal.classList.add('hidden'); });
    ui.btnResetYes.addEventListener('click', () => { localStorage.clear(); location.reload(); });
    ui.langBtn.addEventListener('click', () => setLanguage(currentLang === 'de' ? 'en' : 'de'));
    
    document.getElementById('accept-cookies-btn').addEventListener('click', () => { 
        localStorage.setItem('storageAccepted', 'true'); 
        localStorage.setItem('cookieAcceptedTime', new Date().toLocaleString());
        document.getElementById('cookie-banner').classList.add('hidden'); 
    });

    startLoops();
}

function triggerScreenFlash() {
    let flash = document.getElementById('screen-flash');
    flash.classList.remove('flash-anim');
    void flash.offsetWidth; 
    flash.classList.add('flash-anim');
}

function startLoops() { logicInt = setInterval(logicLoop, config.logicTickRate); renderInt = setInterval(renderLoop, config.renderTickRate); gameState.lastActiveTime = Date.now(); }
function stopLoops() { clearInterval(logicInt); clearInterval(renderInt); }
function t(key) { return translations[currentLang] && translations[currentLang][key] ? translations[currentLang][key] : key; }
function setLanguage(lang) {
    currentLang = lang; localStorage.setItem('aDotsLifeLang', lang); ui.langBtn.textContent = lang === 'de' ? 'EN' : 'DE';
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
    updateUI(); 
}
function updateWorldSize() { worldWidth = worldEl.clientWidth; worldHeight = worldEl.clientHeight; }
function getUID() { return ++gameState.uidCounter; }

function fNum(num) { 
    if (num >= 1e12) return (num / 1e12).toFixed(2).replace('.', currentLang === 'de' ? ',' : '.') + (currentLang === 'de' ? ' Bio.' : 'T');
    if (num >= 1e9) return (num / 1e9).toFixed(2).replace('.', currentLang === 'de' ? ',' : '.') + (currentLang === 'de' ? ' Mrd.' : 'B');
    if (num >= 1e6) return (num / 1e6).toFixed(2).replace('.', currentLang === 'de' ? ',' : '.') + (currentLang === 'de' ? ' Mio.' : 'M');
    return num.toLocaleString(currentLang === 'de' ? 'de-DE' : 'en-US'); 
}

function formatTimeLong(ms) {
    let d = Math.floor(ms / (1000 * 60 * 60 * 24)); let h = Math.floor((ms / (1000 * 60 * 60)) % 24); let m = Math.floor((ms / 1000 / 60) % 60);
    if (currentLang === 'de') return `${d}T ${h}Std ${m}Min`; return `${d}d ${h}h ${m}m`;
}
function formatAge(ms) { let ts = Math.floor(ms/1000); let m = Math.floor(ts/60); let s = ts%60; return m>0 ? `${m}m ${s}s` : `${s}s`; }
function awardPoints(amount) { gameState.points += amount; gameState.pointsActive += amount; checkLevelUp(); }

function spawnEffect(icon, x, y, typeClass = 'fx-pop') { gameState.effects.push({id: getUID(), icon: icon, x: x, y: y, expires: Date.now() + 800, cName: typeClass}); }

function spawnCreature(x, y, parentBrain = null) {
    let envBonus = (gameState.huts.length * 15000) + (gameState.items.filter(i => i.type === 'food').length * 5000);
    if (gameState.statics.some(s => s.type === 'statue')) envBonus += (config.baseLifespanMs * 0.2); 
    let maxLife = config.baseLifespanMs + envBonus + ((Math.random() - 0.5) * 60000);
    gameState.totals.creatures++;
    
    let brain = parentBrain ? { ...parentBrain } : { build: 1, gather: 1, socialize: 1, destroy: 0.1, play: 0.5, orderly: Math.random() };
    if (parentBrain) {
        let traits = Object.keys(brain);
        let mutateTrait = traits[Math.floor(Math.random() * traits.length)];
        brain[mutateTrait] = Math.max(0.1, Math.min(1.0, brain[mutateTrait] + (Math.random() * 0.4 - 0.2))); 
    }

    gameState.creatures.push({ id: getUID(), type: 'creature', isZombie: false, x: x, y: y, vx: 0, vy: 0, hunger: 80, mood: '😀', inv: { wood: 0, stone: 0, seed: 0, weed: 0 }, target: null, currentActionStr: 'actWander', birthTime: Date.now(), maxLifespan: maxLife, stage: 'child', pausedUntil: 0, speedBoostUntil: 0, immuneUntil: 0, flowerBoostUntil: 0, enlightened: false, brain: brain });
}

function spawnZombie(x, y) {
    gameState.totals.zombies = (gameState.totals.zombies || 0) + 1;
    gameState.creatures.push({ id: getUID(), type: 'creature', isZombie: true, x: x, y: y, vx: 0, vy: 0, hunger: 100, mood: '😠', inv: { wood: 0, stone: 0, seed: 0, weed: 0 }, target: null, currentActionStr: 'actChase', birthTime: Date.now(), maxLifespan: 9999999, stage: 'adult', pausedUntil: 0, speedBoostUntil: 0, immuneUntil: 0, flowerBoostUntil: 0, enlightened: false, brain: { build:0, gather:0, socialize:0, destroy:1, play:0, orderly: 0 } });
}

function spawnItem(type, x, y) { 
    x = Math.max(15, Math.min(x, worldWidth - 15)); y = Math.max(15, Math.min(y, worldHeight - 15));
    let keyMap = { food: 'food', goldapple: 'goldapples', wood: 'wood', stone: 'stone', seed: 'seed', mushroom: 'mushrooms', flower: 'flowers' };
    if(keyMap[type] !== undefined) gameState.totals[keyMap[type]]++;
    gameState.items.push({ id: getUID(), type: type, x: x, y: y, spawnedAt: Date.now() }); 
}

function spawnStatic(type, x, y, extra = {}) { 
    x = Math.max(15, Math.min(x, worldWidth - 15)); y = Math.max(15, Math.min(y, worldHeight - 15));
    let st = { id: getUID(), type: type, x: x, y: y, spawnedAt: Date.now() };
    if(type === 'chest') st.hp = 100;
    if(type === 'berry') { st.readyAt = 0; st.charges = 3; st.regrowths = 3; }
    if(type === 'compost') { st.weedCount = 0; }
    if(type === 'statue_site') { st.stoneAdded = 0; st.woodAdded = 0; }
    if(type === 'gravestone' && extra.deadId) { st.deadId = extra.deadId; }
    
    let keyMap = { tree: 'trees', boulder: 'boulders', gravestone: 'graves', firepit: 'firepits', well: 'wells', weed: 'weeds', berry: 'berries', monolith: 'monoliths', bed: 'beds', chest: 'chests', compost: 'composts', statue: 'statues', totem: 'totems', trap: 'traps', cauldron: 'cauldrons', windmill: 'windmills' };
    if(keyMap[type] !== undefined) gameState.totals[keyMap[type]]++;
    gameState.statics.push(st); 
}

function catchFirefly(id) {
    gameState.fireflies = gameState.fireflies.filter(f => f.id !== id);
    let pts = Math.floor(Math.random() * 16) + 5; 
    awardPoints(pts);
    spawnEffect(`+${pts}`, currentMouseX, currentMouseY - 20, 'fx-pop');
    spawnEffect('🌟', currentMouseX, currentMouseY, 'fx-flash');
    gameState.creatures.forEach(c => { if(!c.isZombie) { c.flowerBoostUntil = Date.now() + 30000; c.mood = '🤩'; } });
}

function handleDeath(c) {
    if(!c.isZombie) {
        const dropItem = (type) => { let angle = Math.random() * Math.PI * 2; let dist = 25 + Math.random() * 10; spawnItem(type, c.x + Math.cos(angle) * dist, c.y + Math.sin(angle) * dist); };
        for (let i = 0; i < c.inv.wood; i++) dropItem('wood');
        for (let i = 0; i < c.inv.stone; i++) dropItem('stone');
        for (let i = 0; i < c.inv.seed; i++) dropItem('seed');
        for (let i = 0; i < (c.inv.weed||0); i++) dropItem('weed'); 
        spawnStatic('gravestone', c.x, c.y, { deadId: c.id });
    }
    if (draggedEntity && draggedEntity.id === c.id) draggedEntity = null;
}

function makeZombie(c) {
    const dropItem = (type) => { let angle = Math.random() * Math.PI * 2; let dist = 25 + Math.random() * 10; spawnItem(type, c.x + Math.cos(angle) * dist, c.y + Math.sin(angle) * dist); };
    for (let i = 0; i < c.inv.wood; i++) dropItem('wood');
    for (let i = 0; i < c.inv.stone; i++) dropItem('stone');
    for (let i = 0; i < c.inv.seed; i++) dropItem('seed');
    for (let i = 0; i < (c.inv.weed||0); i++) dropItem('weed'); 
    c.inv = { wood: 0, stone: 0, seed: 0, weed: 0 };
    c.isZombie = true; c.mood = '😠'; c.target = null; c.immuneUntil = 0; c.flowerBoostUntil = 0;
    gameState.totals.zombies = (gameState.totals.zombies || 0) + 1;
}

function cureZombie(c) {
    c.isZombie = false; c.mood = '😀'; c.target = null; c.hunger = 100;
}

function findEntityAt(x, y) {
    let all = [...gameState.creatures, ...gameState.items, ...gameState.plants, ...gameState.statics, ...gameState.huts];
    let closest = null; let minDist = 30;
    all.forEach(e => { let dist = Math.hypot(e.x - x, e.y - y); if (dist < minDist) { minDist = dist; closest = e; } });
    return closest;
}
function getNearest(origin, array) {
    let nearest = null, minDist = Infinity;
    array.forEach(item => { let dist = Math.hypot(item.x - origin.x, item.y - origin.y); if (dist < minDist) { minDist = dist; nearest = item; } });
    return nearest;
}
function getEntityById(id) { return [...gameState.creatures, ...gameState.items, ...gameState.plants, ...gameState.statics, ...gameState.huts].find(e => e.id === id); }

function isInHut(c) {
    return gameState.huts.some(h => Math.hypot(h.x - c.x, h.y - c.y) < 35);
}

// --- KI-Entscheidungsfindung ---
function decideAction(c) {
    let now = Date.now();
    let cycleProgress = ((now - gameState.cycleOffset) % config.dayNightCycleMs) / config.dayNightCycleMs; 
    let darkness = Math.max(0, -Math.sin(cycleProgress * Math.PI * 2)); 
    let isNightCheck = darkness > 0.4;
    let totems = gameState.statics.filter(s => s.type === 'totem');
    
    if (c.isZombie) {
        let nearestTotem = getNearest(c, totems);
        if (nearestTotem && Math.hypot(nearestTotem.x - c.x, nearestTotem.y - c.y) < 120) {
            let dx = c.x - nearestTotem.x; let dy = c.y - nearestTotem.y;
            return { actionStr: 'actFlee', x: c.x + dx * 2, y: c.y + dy * 2 };
        }

        let targets = gameState.creatures.filter(other => !other.isZombie && !isInHut(other) && other.immuneUntil < now);
        if (targets.length > 0) {
            let nearestTarget = getNearest(c, targets);
            return { actionStr: 'actChase', obj: nearestTarget };
        }
        
        let otherZombies = gameState.creatures.filter(z => z.isZombie && z.id !== c.id);
        let nearestZ = getNearest(c, otherZombies);
        if (nearestZ && Math.hypot(nearestZ.x - c.x, nearestZ.y - c.y) < 150) {
            let dx = c.x - nearestZ.x; let dy = c.y - nearestZ.y;
            return { actionStr: 'actWander', x: Math.max(20, Math.min(worldWidth-20, c.x + dx * 2 + (Math.random()-0.5)*50)), y: Math.max(20, Math.min(worldHeight-20, c.y + dy * 2 + (Math.random()-0.5)*50)) };
        }

        return { actionStr: 'actWander', x: Math.max(20, Math.min(worldWidth-20, c.x + (Math.random()-0.5)*100)), y: Math.max(20, Math.min(worldHeight-20, c.y + (Math.random()-0.5)*100)) };
    }

    let foods = gameState.items.filter(i => i.type === 'food' || i.type === 'goldapple');
    let readyBerries = gameState.statics.filter(s => s.type === 'berry' && now > s.readyAt && s.charges > 0);

    if (c.hunger <= 20) {
        if (foods.length > 0 && readyBerries.length > 0) return { actionStr: 'actFood', obj: Math.random() < 0.5 ? getNearest(c, foods) : getNearest(c, readyBerries) };
        if (foods.length > 0) return { actionStr: 'actFood', obj: getNearest(c, foods) };
        if (readyBerries.length > 0) return { actionStr: 'actHarvestBerry', obj: getNearest(c, readyBerries) };
        return { actionStr: 'actWander', x: c.x + (Math.random()-0.5)*150, y: c.y + (Math.random()-0.5)*150 }; 
    }

    let mushrooms = gameState.items.filter(i => i.type === 'mushroom');
    let flowers = gameState.items.filter(i => i.type === 'flower');
    let weeds = gameState.statics.filter(s => s.type === 'weed');
    let composts = gameState.statics.filter(s => s.type === 'compost');
    let firepits = gameState.statics.filter(s => s.type === 'firepit');
    let wells = gameState.statics.filter(s => s.type === 'well');
    let chests = gameState.statics.filter(s => s.type === 'chest');
    let beds = gameState.statics.filter(s => s.type === 'bed');
    let traps = gameState.statics.filter(s => s.type === 'trap');
    let cauldrons = gameState.statics.filter(s => s.type === 'cauldron');
    let windmills = gameState.statics.filter(s => s.type === 'windmill');
    let statueSite = gameState.statics.find(s => s.type === 'statue_site');

    let zombies = gameState.creatures.filter(z => z.isZombie);
    let nearestZombie = getNearest(c, zombies);
    if (nearestZombie && Math.hypot(nearestZombie.x - c.x, nearestZombie.y - c.y) < 150 && c.immuneUntil < now) {
        let dx = c.x - nearestZombie.x; let dy = c.y - nearestZombie.y;
        let len = Math.hypot(dx, dy) || 1;
        let targetX = Math.max(20, Math.min(worldWidth - 20, c.x + (dx/len) * 300));
        let targetY = Math.max(20, Math.min(worldHeight - 20, c.y + (dy/len) * 300));
        return { actionStr: 'actFlee', x: targetX, y: targetY };
    }

    if (c.target && c.target.actionStr === 'actFollowPlayer') {
        if (!player.active || Math.random() < 0.02) return null; 
        let pDist = Math.hypot(player.x - c.x, player.y - c.y);
        if (pDist > 40) return { actionStr: 'actFollowPlayer', x: player.x + (Math.random()*40-20), y: player.y + (Math.random()*40-20) };
        else return { actionStr: 'actFollowPlayer', x: c.x, y: c.y }; 
    }

    let fireflies = gameState.fireflies;
    if (fireflies.length > 0 && Math.random() < 0.2) return { actionStr: 'actPlay', obj: getNearest(c, fireflies) };

    let monoliths = gameState.statics.filter(s => s.type === 'monolith');
    if (monoliths.length > 0 && !c.enlightened) return { actionStr: 'actMonolith', obj: getNearest(c, monoliths) };

    if (gameState.huts.length === 0) {
        if (c.inv.wood >= config.costHutWood && c.inv.stone >= config.costHutStone) {
            let bx = Math.random() * (worldWidth - 100) + 50; let by = Math.random() * (worldHeight - 100) + 50;
            return { actionStr: 'actBuild', x: bx, y: by };
        }
        if (c.inv.wood < config.costHutWood) {
            let woods = gameState.items.filter(i => i.type === 'wood');
            if (woods.length > 0) return { actionStr: 'actGather', obj: getNearest(c, woods) };
            let trees = gameState.statics.filter(s => s.type === 'tree');
            if (trees.length > 0) return { actionStr: 'actChop', obj: getNearest(c, trees) };
        }
        if (c.inv.stone < config.costHutStone) {
            let stones = gameState.items.filter(i => i.type === 'stone');
            if (stones.length > 0) return { actionStr: 'actGather', obj: getNearest(c, stones) };
            let boulders = gameState.statics.filter(s => s.type === 'boulder');
            if (boulders.length > 0) return { actionStr: 'actMine', obj: getNearest(c, boulders) };
        }
    }

    if (isNightCheck && gameState.huts.length > 0) {
        if (isInHut(c)) return { actionStr: 'actSeekHut', obj: getNearest(c, gameState.huts) };
        else return { actionStr: 'actSeekHut', obj: getNearest(c, gameState.huts) };
    }

    if (c.hunger <= 40) {
        if (beds.length > 0) return { actionStr: 'actSleep', obj: getNearest(c, beds) };
        if (foods.length > 0 && gameState.huts.length > 0) return Math.random() < 0.5 ? { actionStr: 'actFood', obj: getNearest(c, foods) } : { actionStr: 'actSeekHut', obj: getNearest(c, gameState.huts) };
        if (readyBerries.length > 0) return { actionStr: 'actHarvestBerry', obj: getNearest(c, readyBerries) };
        if (foods.length > 0) return { actionStr: 'actFood', obj: getNearest(c, foods) };
        if (gameState.huts.length > 0) return { actionStr: 'actSeekHut', obj: getNearest(c, gameState.huts) };
    }

    if (foods.length < gameState.creatures.length && c.inv.seed > 0) {
        return { actionStr: 'actPlant', x: Math.random() * (worldWidth - 60) + 30, y: Math.random() * (worldHeight - 60) + 30 };
    } else if (c.inv.seed > 0 && Math.random() > 0.5) {
        return { actionStr: 'actPlant', x: Math.random() * (worldWidth - 60) + 30, y: Math.random() * (worldHeight - 60) + 30 };
    }
    
    if (foods.length < gameState.creatures.length && c.inv.seed === 0) {
        let seeds = gameState.items.filter(i => i.type === 'seed');
        if (seeds.length > 0) return { actionStr: 'actGather', obj: getNearest(c, seeds) };
    }

    let goldApples = gameState.items.filter(i => i.type === 'goldapple');
    if (goldApples.length > 0 && c.immuneUntil < now) return { actionStr: 'actFood', obj: getNearest(c, goldApples) };

    if (weeds.length > 0) {
        let nearWeed = getNearest(c, weeds); if (Math.hypot(nearWeed.x - c.x, nearWeed.y - c.y) < 60) return { actionStr: 'actWeed', obj: nearWeed };
    }

    if ((c.inv.weed || 0) > 0 && composts.length > 0) return { actionStr: 'actCompost', obj: getNearest(c, composts) };
    if (flowers.length > 0 && (!c.flowerBoostUntil || now > c.flowerBoostUntil)) return { actionStr: 'actFlower', obj: getNearest(c, flowers) };
    if (chests.length > 0 && Math.random() < 0.4) return { actionStr: 'actChest', obj: getNearest(c, chests) };

    if (c.hunger < 60) {
        if (readyBerries.length > 0 && Math.random() < 0.5) return { actionStr: 'actHarvestBerry', obj: getNearest(c, readyBerries) };
        if (mushrooms.length > 0 && Math.random() < 0.3) return { actionStr: 'actMushroom', obj: getNearest(c, mushrooms) };
        if (foods.length > 0) return { actionStr: 'actFood', obj: getNearest(c, foods) };
    }

    if (wells.length > 0 && (!c.speedBoostUntil || now > c.speedBoostUntil) && Math.random() < 0.2) return { actionStr: 'actDrink', obj: getNearest(c, wells) };

    if (statueSite) {
        if (statueSite.woodAdded < config.costStatueWood && c.inv.wood > 0) return { actionStr: 'actDeliverStatue', obj: statueSite };
        if (statueSite.stoneAdded < config.costStatueStone && c.inv.stone > 0) return { actionStr: 'actDeliverStatue', obj: statueSite };
    } else if (!statueSite && gameState.creatures.length >= 5 && (c.inv.stone > 0 || c.inv.wood > 0) && (Math.random() * c.brain.build > 0.5)) {
        return { actionStr: 'actStartStatue', x: Math.random() * (worldWidth - 100) + 50, y: Math.random() * (worldHeight - 100) + 50 };
    }

    let canBuildHut = c.inv.wood >= config.costHutWood && c.inv.stone >= config.costHutStone;
    let canBuildFirepit = c.inv.wood >= config.costFirepitWood && c.inv.stone >= config.costFirepitStone;
    let canBuildWell = c.inv.stone >= config.costWellStone;
    let canBuildBed = c.inv.wood >= config.costBedWood;
    let canBuildCompost = c.inv.wood >= config.costCompostWood;
    let canBuildTotem = c.inv.wood >= config.costTotemWood && c.inv.stone >= config.costTotemStone;
    let canBuildTrap = c.inv.wood >= config.costTrapWood && c.inv.stone >= config.costTrapStone;
    let canBuildCauldron = c.inv.wood >= config.costCauldronWood && c.inv.stone >= config.costCauldronStone;
    let canBuildWindmill = c.inv.wood >= config.costWindmillWood && c.inv.stone >= config.costWindmillStone;

    if ((canBuildHut || canBuildFirepit || canBuildWell || canBuildBed || canBuildCompost || canBuildTotem || canBuildTrap || canBuildCauldron || canBuildWindmill) && (Math.random() * c.brain.build > 0.2)) {
        let options = [];
        if (canBuildHut) options.push('actBuild');
        if (canBuildFirepit && firepits.length < gameState.huts.length) options.push('actBuildFirepit');
        if (canBuildWell && wells.length < Math.max(1, Math.floor(gameState.huts.length / 2))) options.push('actBuildWell');
        if (canBuildBed && beds.length < gameState.huts.length * 2) options.push('actBuildBed');
        if (canBuildCompost && composts.length < gameState.huts.length) options.push('actBuildCompost');
        if (canBuildTotem && totems.length < Math.max(1, Math.floor(gameState.huts.length / 2))) options.push('actBuildTotem');
        if (canBuildTrap && traps.length < gameState.huts.length * 3) options.push('actBuildTrap');
        if (canBuildCauldron && cauldrons.length < Math.max(1, Math.floor(gameState.huts.length / 3))) options.push('actBuildCauldron');
        if (canBuildWindmill && windmills.length < Math.max(1, Math.floor(gameState.huts.length / 3))) options.push('actBuildWindmill');

        if (options.length > 0) {
            let chosen = options[Math.floor(Math.random() * options.length)];
            let bx = Math.random() * (worldWidth - 100) + 50; let by = Math.random() * (worldHeight - 100) + 50;
            if (gameState.huts.length > 0) {
                let refHut = gameState.huts[Math.floor(Math.random() * gameState.huts.length)];
                let angle = Math.random() * Math.PI * 2; let dist = 40 + Math.random() * 40; 
                bx = Math.max(30, Math.min(refHut.x + Math.cos(angle) * dist, worldWidth - 30));
                by = Math.max(30, Math.min(refHut.y + Math.sin(angle) * dist, worldHeight - 30));
            }
            return { actionStr: chosen, x: bx, y: by };
        }
    }

    let needWood = (statueSite && statueSite.woodAdded < config.costStatueWood) || (gameState.huts.length > 0 && c.inv.wood < 2);
    let needStone = (statueSite && statueSite.stoneAdded < config.costStatueStone) || (gameState.huts.length > 0 && c.inv.stone < 4);

    if ((c.inv.wood < 5 || needWood) && (Math.random() * c.brain.gather > 0.2)) {
        let woods = gameState.items.filter(i => i.type === 'wood');
        if (woods.length > 0) return { actionStr: 'actGather', obj: getNearest(c, woods) };
        let trees = gameState.statics.filter(s => s.type === 'tree');
        if (trees.length > 0) return { actionStr: 'actChop', obj: getNearest(c, trees) };
    }
    if ((c.inv.stone < 5 || needStone) && (Math.random() * c.brain.gather > 0.2)) {
        let stones = gameState.items.filter(i => i.type === 'stone');
        if (stones.length > 0) return { actionStr: 'actGather', obj: getNearest(c, stones) };
        let boulders = gameState.statics.filter(s => s.type === 'boulder');
        if (boulders.length > 0) return { actionStr: 'actMine', obj: getNearest(c, boulders) };
    }

    if (Math.random() < 0.35 + (c.brain.orderly * 0.3)) {
        let pushables = [...gameState.items, ...gameState.statics.filter(s => ['weed', 'compost', 'bed', 'firepit', 'berry', 'chest', 'trap'].includes(s.type))];
        if (pushables.length > 0) {
            let targetObj = pushables[Math.floor(Math.random() * pushables.length)];
            let destX, destY;
            if (c.brain.orderly > 0.5) {
                let mates = pushables.filter(p => p.type === targetObj.type && p.id !== targetObj.id);
                if (mates.length > 0) {
                    let mate = getNearest(targetObj, mates);
                    destX = mate.x + (Math.random()-0.5)*10; destY = mate.y + (Math.random()-0.5)*10;
                } else { destX = Math.random() * worldWidth; destY = Math.random() * worldHeight; }
            } else { destX = Math.random() * worldWidth; destY = Math.random() * worldHeight; }
            destX = Math.max(15, Math.min(destX, worldWidth - 15));
            destY = Math.max(15, Math.min(destY, worldHeight - 15));
            return { actionStr: 'actPush', obj: targetObj, destX: destX, destY: destY };
        }
    }

    if (Math.random() * c.brain.destroy > 0.8) {
        let breakables = gameState.statics.filter(s => s.type === 'tree');
        if (breakables.length > 0) return { actionStr: 'actVandalize', obj: breakables[Math.floor(Math.random() * breakables.length)] };
    }

    if (Math.random() * c.brain.play > 0.7) {
        return { actionStr: 'actPlay', x: Math.max(20, Math.min(worldWidth-20, c.x + (Math.random()-0.5)*200)), y: Math.max(20, Math.min(worldHeight-20, c.y + (Math.random()-0.5)*200)) };
    }

    return { actionStr: 'actWander', x: Math.max(20, Math.min(worldWidth-20, c.x + (Math.random() - 0.5) * 100)), y: Math.max(20, Math.min(worldHeight-20, c.y + (Math.random() - 0.5) * 100)) };
}

function handlePlayerInteract() {
    let all = [...gameState.creatures, ...gameState.items, ...gameState.statics, ...gameState.plants];
    let closest = null; let minDist = 40;
    all.forEach(e => { let dist = Math.hypot(e.x - player.x, e.y - player.y); if (dist < minDist) { minDist = dist; closest = e; } });

    let now = Date.now();
    let firefly = gameState.fireflies.find(f => Math.hypot(f.x - player.x, f.y - player.y) < 40);
    if (firefly) { catchFirefly(firefly.id); return; }

    if (closest) {
        if (closest.type === 'creature') {
            if (closest.isZombie) {
                gameState.creatures = gameState.creatures.filter(c => c.id !== closest.id);
                awardPoints(config.points.killZombie); spawnEffect('💥', closest.x, closest.y);
            } else if (closest.target && closest.target.actionStr === 'actFollowPlayer') {
                closest.target = null; closest.mood = '😀'; spawnEffect('👋', closest.x, closest.y - 20);
            } else if (Math.random() < 0.8) { 
                closest.target = { actionStr: 'actFollowPlayer', obj: player }; closest.mood = '😍'; spawnEffect('💬', closest.x, closest.y - 20); 
            } else spawnEffect('❓', closest.x, closest.y - 20);
        } else if (closest.type === 'tree') {
            gameState.statics = gameState.statics.filter(s => s.id !== closest.id);
            spawnItem('wood', closest.x - 10, closest.y); spawnItem('wood', closest.x + 10, closest.y);
            awardPoints(config.points.chop); spawnEffect('🪓', closest.x, closest.y);
        } else if (closest.type === 'boulder' || closest.type === 'gravestone') {
            gameState.statics = gameState.statics.filter(s => s.id !== closest.id);
            spawnItem('stone', closest.x - 10, closest.y); spawnItem('stone', closest.x + 10, closest.y);
            awardPoints(config.points.mine); spawnEffect('⛏️', closest.x, closest.y);
        } else if (closest.type === 'weed') {
            gameState.statics = gameState.statics.filter(s => s.id !== closest.id);
            player.inv.weed++; awardPoints(config.points.weed); spawnEffect('🧹', closest.x, closest.y);
        } else if (closest.type === 'berry' && now > closest.readyAt && closest.charges > 0) {
            closest.charges--;
            if (closest.charges <= 0) {
                if (closest.regrowths > 0) { closest.regrowths--; closest.charges = 3; closest.readyAt = now + config.berryRegenMs; }
                else { gameState.statics = gameState.statics.filter(s => s.id !== closest.id); }
            }
            spawnItem('food', player.x, player.y); awardPoints(config.points.harvestBerry); spawnEffect('✋', closest.x, closest.y);
        } else if (closest.type === 'chest') {
            closest.hp -= config.chestWorkAmt; spawnEffect('🔨', closest.x, closest.y);
            if (closest.hp <= 0) {
                gameState.statics = gameState.statics.filter(s => s.id !== closest.id);
                for(let i=0;i<3;i++){ spawnItem('wood', player.x+Math.random()*40-20, player.y+Math.random()*40-20); spawnItem('stone', player.x+Math.random()*40-20, player.y+Math.random()*40-20); spawnItem('seed', player.x+Math.random()*40-20, player.y+Math.random()*40-20); spawnItem('food', player.x+Math.random()*40-20, player.y+Math.random()*40-20); }
                awardPoints(config.points.openChest);
            }
        } else if (['food', 'seed', 'wood', 'stone', 'mushroom', 'flower', 'goldapple'].includes(closest.type)) {
            if (closest.type === 'seed') player.inv.seed++; 
            gameState.items = gameState.items.filter(i => i.id !== closest.id);
            awardPoints(config.points.gather); spawnEffect('✋', closest.x, closest.y);
        } else if (closest.type === 'plant') {
            gameState.plants = gameState.plants.filter(p => p.id !== closest.id);
            spawnItem('seed', closest.x, closest.y); spawnEffect('✋', closest.x, closest.y); awardPoints(1);
        }
    } else if (player.inv.seed > 0) {
        player.inv.seed--;
        gameState.plants.push({ id: getUID(), type: 'plant', x: player.x, y: player.y, plantedAt: Date.now() });
        gameState.totals.plants++; 
        awardPoints(config.points.plant); spawnEffect('🌱', player.x, player.y);
    }
}

function renderLoop() {
    let now = Date.now();
    let weeds = gameState.statics.filter(s => s.type === 'weed');

    let cycleProgress = ((now - gameState.cycleOffset) % config.dayNightCycleMs) / config.dayNightCycleMs; 
    let darkness = Math.max(0, -Math.sin(cycleProgress * Math.PI * 2)); 
    document.documentElement.style.setProperty('--night-darkness', darkness * 0.85);

    let skyEl = document.getElementById('sky-indicator');
    let clockEl = document.getElementById('clock-indicator');
    
    if (skyEl && clockEl) {
        if (gameState.weather === 'rain') skyEl.textContent = '🌧️';
        else if (darkness > 0.4) skyEl.textContent = '🌙';
        else skyEl.textContent = '☀️';

        let inGameHours = (cycleProgress * 24 + 6) % 24;
        let hh = Math.floor(inGameHours); let mm = Math.floor((inGameHours - hh) * 60);
        if (currentLang === 'de') clockEl.textContent = `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')} Uhr`;
        else {
            let ampm = hh >= 12 ? 'PM' : 'AM'; let h12 = hh % 12; if (h12 === 0) h12 = 12;
            clockEl.textContent = `${h12.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')} ${ampm}`;
        }
    }

    if (player.active) {
        let dx = 0; let dy = 0;
        if(pKeys['ArrowUp'] || pKeys['w']) dy -= 1;
        if(pKeys['ArrowDown'] || pKeys['s']) dy += 1;
        if(pKeys['ArrowLeft'] || pKeys['a']) dx -= 1;
        if(pKeys['ArrowRight'] || pKeys['d']) dx += 1;
        
        let length = Math.hypot(dx, dy);
        if (length > 0) {
            if (dx < 0) player.facing = 1; else if (dx > 0) player.facing = -1;
            player.x += (dx / length) * player.speed; player.y += (dy / length) * player.speed;
            player.x = Math.max(15, Math.min(player.x, worldWidth - 15)); player.y = Math.max(15, Math.min(player.y, worldHeight - 15));
        }
    }

    gameState.fireflies.forEach(f => {
        f.x += f.vx; f.y += f.vy; if(f.x < 0 || f.x > worldWidth || f.y < 0 || f.y > worldHeight) f.expires = 0;
    });

    gameState.creatures.forEach(c => {
        if (draggedEntity && draggedEntity.id === c.id) return;

        if (c.target && c.target.obj) {
            let freshObj = getEntityById(c.target.obj.id);
            if (freshObj) c.target.obj = freshObj;
            else c.target = null;
        }

        if (!c.target) { c.target = decideAction(c); c.currentActionStr = c.target ? c.target.actionStr : 'actWander'; }

        let tx = c.target && c.target.obj ? c.target.obj.x : (c.target ? c.target.x : c.x);
        let ty = c.target && c.target.obj ? c.target.obj.y : (c.target ? c.target.y : c.y);
        let dist = Math.hypot(tx - c.x, ty - c.y);
        
        let speed = c.stage === 'senior' ? config.creatureSpeed * 0.5 : config.creatureSpeed;
        if (c.speedBoostUntil && now < c.speedBoostUntil) speed *= 1.8; 
        if (c.flowerBoostUntil && now < c.flowerBoostUntil) speed *= 1.5; 
        if (c.isZombie) speed *= 1.1; 
        
        let isPaused = c.pausedUntil && now < c.pausedUntil;
        let nearWeed = getNearest(c, weeds);
        if (nearWeed && Math.hypot(nearWeed.x - c.x, nearWeed.y - c.y) < 30) speed *= 0.4; 

        if (c.isZombie) {
            let nearestHut = getNearest(c, gameState.huts);
            if (nearestHut && Math.hypot(nearestHut.x - c.x, nearestHut.y - c.y) < 55) { 
                let hdx = c.x - nearestHut.x; let hdy = c.y - nearestHut.y;
                let hlen = Math.hypot(hdx, hdy) || 1;
                c.vx = (hdx / hlen) * speed * 2; c.vy = (hdy / hlen) * speed * 2;
                c.x += c.vx; c.y += c.vy;
                c.x = Math.max(15, Math.min(c.x, worldWidth - 15)); c.y = Math.max(15, Math.min(c.y, worldHeight - 15));
            }
            
            gameState.creatures.forEach(other => {
                if (other.isZombie && other.id !== c.id) {
                    let zDist = Math.hypot(other.x - c.x, other.y - c.y);
                    if (zDist < 80) {
                        let zdx = c.x - other.x; let zdy = c.y - other.y;
                        let zlen = Math.hypot(zdx, zdy) || 1;
                        c.x += (zdx / zlen) * speed * 0.8; c.y += (zdy / zlen) * speed * 0.8;
                    }
                }
            });

            let traps = gameState.statics.filter(s => s.type === 'trap');
            let nearTrap = getNearest(c, traps);
            if (nearTrap && Math.hypot(nearTrap.x - c.x, nearTrap.y - c.y) < 25) {
                c.hp = 0; 
                gameState.statics = gameState.statics.filter(s => s.id !== nearTrap.id);
                spawnEffect('💥', nearTrap.x, nearTrap.y); awardPoints(config.points.killZombie);
            }

            let cauldrons = gameState.statics.filter(s => s.type === 'cauldron');
            let nearCauldron = getNearest(c, cauldrons);
            if (nearCauldron && Math.hypot(nearCauldron.x - c.x, nearCauldron.y - c.y) < 40) {
                cureZombie(c); spawnEffect('✨', c.x, c.y, 'fx-flash'); awardPoints(config.points.killZombie);
            }

            if (c.target && c.target.actionStr === 'actChase') {
                let prey = c.target.obj;
                if (prey && dist < 15 && !isInHut(prey) && !prey.isZombie && prey.immuneUntil < now) {
                    makeZombie(prey); spawnEffect('💥', prey.x, prey.y);
                }
            }
        }

        if (c.target && c.target.actionStr === 'actSleep' && dist < 10) {
            c.hunger = Math.min(100, c.hunger + 1); 
            if (c.hunger >= 100) c.target = null;
            return; 
        }

        if (c.target && c.target.actionStr === 'actSeekHut') {
            if (c.target.obj) {
                let hDist = Math.hypot(c.target.obj.x - c.x, c.target.obj.y - c.y);
                if (hDist < 5) { c.vx = 0; c.vy = 0; return; }
            } else {
                c.vx = 0; c.vy = 0; return;
            }
        }

        if (c.target && c.target.actionStr === 'actPush') {
            let obj = c.target.obj;
            let isValidPushable = gameState.items.includes(obj) || (gameState.statics.includes(obj) && !['boulder', 'statue', 'statue_site', 'gravestone', 'totem', 'cauldron', 'windmill'].includes(obj.type));
            if (!isValidPushable) { c.target = null; return; }
            
            let distToObj = Math.hypot(obj.x - c.x, obj.y - c.y);
            if (distToObj > 15) {
                c.vx = ((obj.x - c.x) / distToObj) * speed; c.vy = ((obj.y - c.y) / distToObj) * speed;
                c.x += c.vx; c.y += c.vy;
            } else {
                let destX = c.target.destX; let destY = c.target.destY;
                let distToDest = Math.hypot(destX - c.x, destY - c.y);
                if (distToDest > 5) {
                    c.vx = ((destX - c.x) / distToDest) * speed * 0.5; c.vy = ((destY - c.y) / distToDest) * speed * 0.5;
                    c.x += c.vx; c.y += c.vy;
                    obj.x = Math.max(15, Math.min(c.x + (c.vx * 3), worldWidth - 15));
                    obj.y = Math.max(15, Math.min(c.y + (c.vy * 3), worldHeight - 15));
                } else {
                    obj.x += (Math.random() - 0.5) * 10; obj.y += (Math.random() - 0.5) * 10;
                    obj.x = Math.max(15, Math.min(obj.x, worldWidth - 15));
                    obj.y = Math.max(15, Math.min(obj.y, worldHeight - 15));
                    c.target = null; awardPoints(config.points.freeAction);
                }
            }
        }
        else if (isPaused) { c.vx = 0; c.vy = 0; } 
        else if (dist > 5) {
            c.vx = ((tx - c.x) / dist) * speed; c.vy = ((ty - c.y) / dist) * speed;
            c.x += c.vx; c.y += c.vy;
        } else if (c.target && !['actFollowPlayer', 'actChase', 'actFlee'].includes(c.target.actionStr)) {
            if (c.target.actionStr === 'actFood' && gameState.items.includes(c.target.obj)) {
                let item = c.target.obj;
                gameState.items = gameState.items.filter(i => i.id !== item.id);
                if (item.type === 'goldapple') {
                    c.hunger = 100; c.immuneUntil = now + 120000; spawnEffect('✨', c.x, c.y, 'fx-flash');
                } else {
                    c.hunger = Math.min(100, c.hunger + config.foodGainPerBite); 
                }
                awardPoints(config.points.eat); c.brain.gather += 0.05;
            } else if (c.target.actionStr === 'actHarvestBerry' && gameState.statics.includes(c.target.obj)) {
                let bush = c.target.obj;
                if (now > bush.readyAt && bush.charges > 0) {
                    bush.charges--;
                    if (bush.charges <= 0) {
                        if (bush.regrowths > 0) { bush.regrowths--; bush.charges = 3; bush.readyAt = now + config.berryRegenMs; } 
                        else { gameState.statics = gameState.statics.filter(s => s.id !== bush.id); }
                    }
                    c.hunger = Math.min(100, c.hunger + 30); awardPoints(config.points.harvestBerry); c.brain.gather += 0.05;
                }
            } else if (c.target.actionStr === 'actMonolith' && gameState.statics.includes(c.target.obj)) {
                c.enlightened = true; c.hunger = 100; awardPoints(config.points.monolith);
            } else if (c.target.actionStr === 'actChest' && gameState.statics.includes(c.target.obj)) {
                c.target.obj.hp -= config.chestWorkAmt;
                if (c.target.obj.hp <= 0) {
                    gameState.statics = gameState.statics.filter(s => s.id !== c.target.obj.id);
                    for(let i=0;i<3;i++){ spawnItem('wood', c.x, c.y); spawnItem('stone', c.x, c.y); spawnItem('seed', c.x, c.y); spawnItem('food', c.x, c.y); }
                    awardPoints(config.points.openChest); c.brain.destroy += 0.1;
                }
            } else if (c.target.actionStr === 'actFlower' && gameState.items.includes(c.target.obj)) {
                gameState.items = gameState.items.filter(i => i.id !== c.target.obj.id);
                c.flowerBoostUntil = now + config.flowerBoostMs; awardPoints(config.points.flower); c.brain.gather += 0.05;
            } else if (c.target.actionStr === 'actMushroom' && gameState.items.includes(c.target.obj)) {
                gameState.items = gameState.items.filter(i => i.id !== c.target.obj.id);
                if(Math.random() < 0.8) c.hunger = 100; else c.hunger = Math.max(1, c.hunger - 20); awardPoints(config.points.mushroom);
            } else if (c.target.actionStr === 'actDrink' && gameState.statics.includes(c.target.obj)) {
                c.speedBoostUntil = now + config.wellBoostMs; awardPoints(config.points.drink);
            } else if (c.target.actionStr === 'actWeed' && gameState.statics.includes(c.target.obj)) {
                gameState.statics = gameState.statics.filter(s => s.id !== c.target.obj.id); 
                c.inv.weed = (c.inv.weed || 0) + 1; awardPoints(config.points.weed);
            } else if (c.target.actionStr === 'actCompost' && gameState.statics.includes(c.target.obj)) {
                if (c.inv.weed > 0) {
                    c.inv.weed--; c.target.obj.weedCount++;
                    if (c.target.obj.weedCount >= 3) {
                        c.target.obj.weedCount = 0; spawnItem(Math.random() < 0.5 ? 'food' : 'seed', c.target.obj.x, c.target.obj.y);
                    }
                    awardPoints(config.points.useCompost); c.brain.build += 0.05;
                }
            } else if (c.target.actionStr === 'actGather' && gameState.items.includes(c.target.obj)) {
                gameState.items = gameState.items.filter(i => i.id !== c.target.obj.id); c.inv[c.target.obj.type]++; awardPoints(config.points.gather); c.brain.gather += 0.05;
            } else if (c.target.actionStr === 'actChop' && gameState.statics.includes(c.target.obj)) {
                gameState.statics = gameState.statics.filter(s => s.id !== c.target.obj.id); spawnItem('wood', c.target.obj.x, c.target.obj.y); spawnItem('wood', c.target.obj.x, c.target.obj.y); awardPoints(config.points.chop); c.brain.gather += 0.05;
            } else if (c.target.actionStr === 'actMine' && gameState.statics.includes(c.target.obj)) {
                gameState.statics = gameState.statics.filter(s => s.id !== c.target.obj.id); spawnItem('stone', c.target.obj.x, c.target.obj.y); spawnItem('stone', c.target.obj.x, c.target.obj.y); awardPoints(config.points.mine); c.brain.gather += 0.05;
            } else if (c.target.actionStr === 'actBuild') {
                c.inv.wood -= config.costHutWood; c.inv.stone -= config.costHutStone; gameState.huts.push({ id: getUID(), type: 'hut', x: c.x, y: c.y, builtAt: now }); gameState.totals.huts++; awardPoints(config.points.build); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildFirepit') {
                c.inv.wood -= config.costFirepitWood; c.inv.stone -= config.costFirepitStone; spawnStatic('firepit', c.x, c.y); awardPoints(config.points.buildFirepit); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildWell') {
                c.inv.stone -= config.costWellStone; spawnStatic('well', c.x, c.y); awardPoints(config.points.buildWell); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildBed') {
                c.inv.wood -= config.costBedWood; spawnStatic('bed', c.x, c.y); awardPoints(config.points.buildBed); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildCompost') {
                c.inv.wood -= config.costCompostWood; spawnStatic('compost', c.x, c.y); awardPoints(config.points.buildCompost); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildTotem') {
                c.inv.wood -= config.costTotemWood; c.inv.stone -= config.costTotemStone; spawnStatic('totem', c.x, c.y); awardPoints(config.points.buildTotem); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildTrap') {
                c.inv.wood -= config.costTrapWood; c.inv.stone -= config.costTrapStone; spawnStatic('trap', c.x, c.y); awardPoints(config.points.buildTrap); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildCauldron') {
                c.inv.wood -= config.costCauldronWood; c.inv.stone -= config.costCauldronStone; spawnStatic('cauldron', c.x, c.y); awardPoints(config.points.buildCauldron); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actBuildWindmill') {
                c.inv.wood -= config.costWindmillWood; c.inv.stone -= config.costWindmillStone; spawnStatic('windmill', c.x, c.y); awardPoints(config.points.buildWindmill); c.brain.build += 0.1;
            } else if (c.target.actionStr === 'actPlant') {
                c.inv.seed--; gameState.plants.push({ id: getUID(), type: 'plant', x: c.x, y: c.y, plantedAt: now }); gameState.totals.plants++; awardPoints(config.points.plant);
            } else if (c.target.actionStr === 'actStartStatue') {
                if (c.inv.stone > 0) { c.inv.stone--; spawnStatic('statue_site', c.x, c.y); }
                else if (c.inv.wood > 0) { c.inv.wood--; spawnStatic('statue_site', c.x, c.y); }
            } else if (c.target.actionStr === 'actDeliverStatue' && gameState.statics.includes(c.target.obj)) {
                let site = c.target.obj;
                if (site.woodAdded < config.costStatueWood && c.inv.wood > 0) { c.inv.wood--; site.woodAdded++; awardPoints(config.points.deliverStatue); }
                else if (site.stoneAdded < config.costStatueStone && c.inv.stone > 0) { c.inv.stone--; site.stoneAdded++; awardPoints(config.points.deliverStatue); }
                
                if (site.woodAdded >= config.costStatueWood && site.stoneAdded >= config.costStatueStone) {
                    gameState.statics = gameState.statics.filter(s => s.id !== site.id);
                    let st = { id: getUID(), type: 'statue', x: site.x, y: site.y, spawnedAt: now, decayAt: now + config.statueLifeMs };
                    gameState.statics.push(st); gameState.totals.statues++; awardPoints(config.points.finishStatue);
                }
            } else if (c.target.actionStr === 'actPlay') {
                if (c.target.obj && gameState.fireflies.includes(c.target.obj)) { catchFirefly(c.target.obj.id); }
                awardPoints(config.points.freeAction); c.brain.play += 0.02;
            } else if (c.target.actionStr === 'actVandalize' && gameState.statics.includes(c.target.obj)) {
                let obj = c.target.obj; gameState.statics = gameState.statics.filter(s => s.id !== obj.id);
                if (obj.type === 'tree') { spawnItem('wood', obj.x, obj.y); spawnItem('wood', obj.x, obj.y); }
                awardPoints(config.points.freeAction); spawnEffect('💥', obj.x, obj.y); c.brain.destroy += 0.05;
            }
            c.target = null;
        }
        
        if (!draggedEntity || draggedEntity.id !== c.id) {
            c.x = Math.max(15, Math.min(c.x, worldWidth - 15)); c.y = Math.max(15, Math.min(c.y, worldHeight - 15));
        }
    });

    if (Math.random() < 0.1 && c && c.target && !['actSleep', 'actDeliverStatue', 'actFollowPlayer', 'actChase', 'actPush', 'actFlee'].includes(c.target.actionStr)) {
        c.target = null;
    }

    gameState.creatures = gameState.creatures.filter(c => c.hp !== 0);

    if (activeTooltip.expires > now || activeTooltip.expires === Infinity) {
        let tTarget = getEntityById(activeTooltip.targetId) || gameState.fireflies.find(f => f.id === activeTooltip.targetId);
        if (tTarget) {
            tooltipEl.style.left = `${tTarget.x}px`; tooltipEl.style.top = `${tTarget.y + 20}px`;
            tooltipEl.innerHTML = getTooltipHTML(tTarget, now); tooltipEl.classList.remove('hidden');
        } else tooltipEl.classList.add('hidden');
    } else tooltipEl.classList.add('hidden');

    drawWorld();
}

function logicLoop() {
    let now = Date.now();
    
    let cycleProgress = ((now - gameState.cycleOffset) % config.dayNightCycleMs) / config.dayNightCycleMs; 
    let darkness = Math.max(0, -Math.sin(cycleProgress * Math.PI * 2)); 
    let isNightCheck = darkness > 0.4;
    
    if (isNightCheck && !gameState.wasNight) {
        gameState.wasNight = true;
        let normalCount = gameState.creatures.filter(c => !c.isZombie).length;
        let zCount = Math.max(1, Math.floor(normalCount / 4));
        for(let i=0; i<zCount; i++) {
            spawnZombie(Math.random() * worldWidth, Math.random() * worldHeight);
        }
    } else if (!isNightCheck && gameState.wasNight) {
        gameState.wasNight = false;
        gameState.creatures = gameState.creatures.filter(c => !c.isZombie);
    }

    let survivingHuts = [];
    gameState.huts.forEach(h => { 
        if (isNightCheck) h.builtAt += config.logicTickRate; 
        if (now - h.builtAt < config.hutDecayTimeMs) survivingHuts.push(h); 
    });
    gameState.huts = survivingHuts;

    if (Math.random() < 0.05) spawnStatic('boulder', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);
    if (Math.random() < 0.03) spawnStatic('weed', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);
    if (Math.random() < 0.015) spawnStatic('berry', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);
    if (Math.random() < 0.005) spawnStatic('chest', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);
    if (Math.random() < 0.005) spawnItem('flower', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);

    if (gameState.weather === 'rain' && now > gameState.weatherUntil) gameState.weather = 'clear';
    if (gameState.weather === 'clear' && Math.random() < 0.02) { 
        gameState.weather = 'rain'; gameState.weatherUntil = now + 10000; 
        gameState.plants.forEach(p => p.plantedAt = 0); 
    }

    gameState.fireflies = gameState.fireflies.filter(f => f.expires > now);
    if (Math.random() < 0.005 && gameState.fireflies.length < 2) {
        gameState.fireflies.push({ id: getUID(), type: 'firefly', x: Math.random() * worldWidth, y: Math.random() * worldHeight, vx: (Math.random()-0.5)*10, vy: (Math.random()-0.5)*10, expires: now + 5000 });
    }

    if (Math.random() < 0.02) {
        let trees = gameState.statics.filter(s => s.type === 'tree');
        if (trees.length > 0) {
            let t = trees[Math.floor(Math.random() * trees.length)];
            if (Math.random() < 0.1) spawnItem('goldapple', t.x + (Math.random()*40-20), t.y + (Math.random()*40-20));
            else spawnItem('mushroom', t.x + (Math.random()*40-20), t.y + (Math.random()*40-20));
        }
    }

    let foods = gameState.items.filter(i => i.type === 'food');
    if (foods.length < gameState.creatures.length && Math.random() < 0.15) spawnItem('food', Math.random() * (worldWidth - 40) + 20, Math.random() * (worldHeight - 40) + 20);

    let survivingStatics = [];
    gameState.statics.forEach(s => {
        if (s.type === 'statue' && now > s.decayAt) {
            if (draggedEntity && draggedEntity.id === s.id) draggedEntity = null;
        } else if ((s.type === 'boulder' || s.type === 'gravestone' || s.type === 'firepit' || s.type === 'well' || s.type === 'bed' || s.type === 'compost' || s.type === 'totem' || s.type === 'trap' || s.type === 'cauldron' || s.type === 'windmill') && (now - s.spawnedAt > config.boulderDecayTimeMs)) {
            if (draggedEntity && draggedEntity.id === s.id) draggedEntity = null;
        } else survivingStatics.push(s); 
    });
    gameState.statics = survivingStatics;

    let survivingItems = [];
    gameState.items.forEach(i => {
        let age = now - i.spawnedAt;
        if ((i.type === 'food' || i.type === 'goldapple') && age >= config.decayTimeMs) {
            if (Math.random() > 0.5) survivingItems.push({ ...i, type: 'seed', spawnedAt: now }); 
            if (draggedEntity && draggedEntity.id === i.id) draggedEntity = null;
        } else if (i.type === 'seed' && age >= config.decayTimeMs) {
            spawnStatic('tree', i.x, i.y);
            if (draggedEntity && draggedEntity.id === i.id) draggedEntity = null;
        } else if ((i.type === 'wood' || i.type === 'stone' || i.type === 'mushroom' || i.type === 'flower') && age >= config.decayTimeMs * 2) {
            if (draggedEntity && draggedEntity.id === i.id) draggedEntity = null;
        } else survivingItems.push(i);
    });
    gameState.items = survivingItems;

    let windmills = gameState.statics.filter(s => s.type === 'windmill');
    let growthSpeed = windmills.length > 0 ? 2 : 1;

    let growingPlants = [];
    gameState.plants.forEach(p => {
        if (now - p.plantedAt >= (config.plantGrowTimeMs / growthSpeed)) {
            spawnItem('food', p.x, p.y);
            if (draggedEntity && draggedEntity.id === p.id) draggedEntity = null;
        } else growingPlants.push(p);
    });
    gameState.plants = growingPlants;

    let currentCreatures = [...gameState.creatures];
    gameState.creatures = []; 
    
    let normalCount = currentCreatures.filter(c => !c.isZombie).length;

    currentCreatures.forEach(c => {
        if (c.isZombie) {
            c.mood = '😠';
            gameState.creatures.push(c); 
            return;
        }

        let inHut = isInHut(c);
        let nearFirepit = gameState.statics.some(s => s.type === 'firepit' && Math.hypot(s.x - c.x, s.y - c.y) < 40);
        
        if (c.target && c.target.actionStr === 'actSleep' && Math.hypot(c.target.obj.x - c.x, c.target.obj.y - c.y) < 10) {
        } else {
            let hungerLoss = config.hungerLossPerTick;
            if (inHut) hungerLoss /= 3;
            if (nearFirepit) hungerLoss /= 2;
            c.hunger -= hungerLoss;
        }

        if (c.target && c.target.actionStr === 'actFollowPlayer') c.mood = '🤩';
        else if (c.flowerBoostUntil && now < c.flowerBoostUntil) c.mood = '😍';
        else if (c.immuneUntil && now < c.immuneUntil) c.mood = '😎';
        else if (c.hunger > 60) c.mood = '😀';
        else if (c.hunger > 30) c.mood = '😐';
        else c.mood = '😫';

        let age = now - c.birthTime;
        if (age > gameState.maxAgeAchieved) gameState.maxAgeAchieved = age;

        let lifePerc = age / c.maxLifespan;
        if (lifePerc < 0.2) c.stage = 'child';
        else if (lifePerc < 0.75) c.stage = 'adult';
        else c.stage = 'senior';

        if (age >= c.maxLifespan) { handleDeath(c); return; }

        let repThresh = config.reproduceThreshold - (gameState.huts.length * 2) - (gameState.statics.filter(s=>s.type==='firepit').length * 3);
        
        if (c.hunger > repThresh && c.stage !== 'child' && normalCount < 20) {
            c.hunger -= 40; spawnCreature(c.x, c.y, c.brain); normalCount++; awardPoints(config.points.birth);
        }

        if (c.hunger > 0 || inHut || nearFirepit) gameState.creatures.push(c);
        else handleDeath(c);
        
        if (Math.random() < 0.1 && c.target && !['actSleep', 'actDeliverStatue', 'actFollowPlayer', 'actChase', 'actPush', 'actFlee'].includes(c.target.actionStr)) {
            c.target = null;
        }
    });

    if (gameState.creatures.filter(c => !c.isZombie).length === 0 && Math.random() < 0.2) spawnCreature(worldWidth/2, worldHeight/2);

    gameState.effects = gameState.effects.filter(e => e.expires > now);

    updateUI(); saveGame();
}

function getTooltipHTML(e, now) {
    let html = "";
    if (e.type === 'creature') {
        if (e.isZombie) {
            html = `<strong>Wesen #${e.id}</strong>\n${t('nameZombie')}\n${t('ttAction')}: ${t(e.currentActionStr)}`;
        } else {
            let agePerc = Math.floor(((now - e.birthTime) / e.maxLifespan) * 100);
            html = `<strong>Wesen #${e.id}</strong>\n${t('ttStage')}: ${t('stage_'+e.stage)} (${agePerc}%)\n${t('ttHunger')}: ${Math.floor(e.hunger)}%\n${t('ttInv')}: 🪵 ${e.inv.wood} | 🪨 ${e.inv.stone} | 🌰 ${e.inv.seed}\n${t('ttAction')}: ${t(e.currentActionStr)}`;
        }
    } else if (e.type === 'plant') {
        let timeLeft = Math.max(0, Math.ceil((config.plantGrowTimeMs - (now - e.plantedAt)) / 1000));
        html = `🌱 ${t('namePlant')}\n${t('ttReadyIn')} ${timeLeft}s`;
    } else if (e.type === 'tree') { html = `🌲 ${t('nameTree')}`;
    } else if (e.type === 'boulder') { html = `⛰️ ${t('nameBoulder')}`;
    } else if (e.type === 'gravestone') { html = `🪦 ${t('nameGravestone')}\n${t('graveOf')}${e.deadId}`;
    } else if (e.type === 'firepit') { html = `🔥 ${t('nameFirepit')}`;
    } else if (e.type === 'well') { html = `⛲ ${t('nameWell')}`;
    } else if (e.type === 'weed') { html = `🌿 ${t('nameWeed')}`;
    } else if (e.type === 'bed') { html = `🛏️ ${t('nameBed')}`;
    } else if (e.type === 'compost') { html = `🍂 ${t('nameCompost')}\nUnkraut: ${e.weedCount}/3`;
    } else if (e.type === 'totem') { html = `🧿 ${t('nameTotem')}`;
    } else if (e.type === 'trap') { html = `🪤 ${t('nameTrap')}`;
    } else if (e.type === 'cauldron') { html = `🧪 ${t('nameCauldron')}`;
    } else if (e.type === 'windmill') { html = `🌾 ${t('nameWindmill')}`;
    } else if (e.type === 'statue_site') { html = `🚧 ${t('nameStatueSite')}\nHolz: ${e.woodAdded}/${config.costStatueWood} | Stein: ${e.stoneAdded}/${config.costStatueStone}`;
    } else if (e.type === 'statue') { 
        html = `🗿 ${t('nameStatue')}\nZerfällt in:\n${formatTimeLong(Math.max(0, e.decayAt - now))}`;
    } else if (e.type === 'chest') { html = `🧰 ${t('nameChest')}\nHP: ${e.hp}/100`;
    } else if (e.type === 'firefly') { html = `✨ ${t('nameFirefly')}`;
    } else if (e.type === 'berry') { 
        let chargesText = `\nBeeren: ${e.charges}`; let regrowthsText = `\nNachwachsen: ${e.regrowths}x`;
        if (currentLang === 'en') { chargesText = `\nBerries: ${e.charges}`; regrowthsText = `\nRegrowths: ${e.regrowths}x`; }
        if (now > e.readyAt) html = `🫐 ${t('nameBerry')}${chargesText}${regrowthsText}`;
        else html = `🌿 ${t('nameBerry')}\n${t('ttReadyIn')} ${Math.ceil((e.readyAt - now)/1000)}s${regrowthsText}`;
    } else if (e.type === 'hut') { 
        let timeLeft = Math.max(0, Math.ceil((config.hutDecayTimeMs - (now - e.builtAt)) / 1000 / 60));
        html = `🛖 ${t('nameHut')}\nZerfällt in ca. ${timeLeft} Min.`;
    } else if (['food', 'seed', 'wood', 'stone', 'mushroom', 'flower', 'goldapple'].includes(e.type)) {
        let icons = { food: '🍎', seed: '🌰', wood: '🪵', stone: '🪨', mushroom: '🍄', flower: '🌼', goldapple: '🍏' };
        let tName = t('name' + e.type.charAt(0).toUpperCase() + e.type.slice(1));
        if (e.type === 'goldapple') tName = t('nameGoldApple');
        let timeLeft = Math.max(0, Math.ceil((config.decayTimeMs - (now - e.spawnedAt)) / 1000));
        html = `${icons[e.type]} ${tName}\n${t('ttDecay')} ${timeLeft}s`;
    }
    html += `\n<span style="font-size: 0.8em; color: #7f8c8d;">${t('ttClose')}</span>`;
    return html;
}

function drawWorld() {
    Array.from(worldEl.children).forEach(child => { 
        if (child.id !== 'tooltip' && child.id !== 'sky-indicator-container') worldEl.removeChild(child); 
    });

    if (gameState.weather === 'rain') {
        for(let r=0; r<30; r++) createDOMEl('💧', 'world-entity weather-rain', Math.random()*worldWidth, Math.random()*worldHeight);
    }

    gameState.huts.forEach(h => {
        let cName = 'world-entity hut';
        if (draggedEntity && draggedEntity.id === h.id) cName += ' dragging';
        createDOMEl('🛖', cName, h.x, h.y);
    });
    
    let isNight = document.documentElement.style.getPropertyValue('--night-darkness') > 0.4;
    let now = Date.now();

    gameState.statics.forEach(s => {
        let icon = '🌲'; let cName = 'world-entity static'; let hpOverlay = undefined;
        if (s.type === 'boulder') icon = '⛰️';
        if (s.type === 'gravestone') { icon = '🪦'; cName = 'world-entity gravestone'; }
        if (s.type === 'firepit') { icon = '🔥'; if(isNight) cName += ' glow-night'; }
        if (s.type === 'well') icon = '⛲';
        if (s.type === 'totem') { icon = '🧿'; cName = 'world-entity static statue'; if(isNight) cName += ' glow-night'; }
        if (s.type === 'cauldron') { icon = '🧪'; cName = 'world-entity static statue'; if(isNight) cName += ' glow-night'; }
        if (s.type === 'windmill') { icon = '🌾'; cName = 'world-entity static statue'; }
        if (s.type === 'trap') { icon = '🪤'; cName = 'world-entity static'; }
        if (s.type === 'bed') { icon = '🛏️'; cName = 'world-entity bed'; }
        if (s.type === 'compost') { icon = '🍂'; cName = 'world-entity item'; hpOverlay = `${s.weedCount}/3`; }
        if (s.type === 'statue_site') { icon = '🚧'; }
        if (s.type === 'statue') { icon = '🗿'; cName = 'world-entity static statue'; if(isNight) cName += ' glow-night'; }
        if (s.type === 'chest') { icon = '🧰'; hpOverlay = s.hp; }
        if (s.type === 'weed') { icon = '🌿'; cName = 'world-entity weed'; }
        if (s.type === 'berry') { 
            if (Date.now() > s.readyAt) { icon = '🫐'; hpOverlay = s.charges; }
            else { icon = '🌿'; cName = 'world-entity static berry-empty'; }
        }
        
        if (draggedEntity && draggedEntity.id === s.id) cName += ' dragging';
        createDOMEl(icon, cName, s.x, s.y, hpOverlay);
    });
    
    gameState.plants.forEach(p => {
        let cName = 'world-entity plant';
        if (draggedEntity && draggedEntity.id === p.id) cName += ' dragging';
        createDOMEl('🌱', cName, p.x, p.y)
    });
    
    gameState.items.forEach(i => {
        let icon = i.type === 'food' ? '🍎' : i.type === 'seed' ? '🌰' : i.type === 'wood' ? '🪵' : i.type === 'stone' ? '🪨' : i.type === 'mushroom' ? '🍄' : i.type === 'goldapple' ? '🍏' : '🌼';
        let cName = 'world-entity item';
        if (draggedEntity && draggedEntity.id === i.id) cName += ' dragging';
        createDOMEl(icon, cName, i.x, i.y);
    });

    gameState.creatures.forEach(c => {
        let cName = `world-entity creature stage-${c.stage}`;
        
        if(isInHut(c)) cName += ' in-hut';
        
        if(c.immuneUntil > now) cName += ' glow-immune';
        else if(c.enlightened) cName += ' enlightened';
        
        if(c.isZombie) cName += ' zombie-creature';
        if (draggedEntity && draggedEntity.id === c.id) {
            cName += ' dragging';
            cName = cName.replace('in-hut', ''); 
        }
        createDOMEl(c.mood, cName, c.x, c.y);
    });

    gameState.fireflies.forEach(f => { createDOMEl('✨', 'world-entity firefly', f.x, f.y); });

    if (player.active) {
        createDOMEl('🚶', isNight ? 'world-entity player-avatar glow-night' : 'world-entity player-avatar', player.x, player.y, undefined, player.facing);
    }

    gameState.effects.forEach(e => {
        createDOMEl(e.icon, `world-entity ${e.cName}`, e.x, e.y);
    });
}

function createDOMEl(text, className, x, y, hpOverlay, scaleX = 1) {
    let el = document.createElement('div'); el.className = className; el.innerText = text;
    if (hpOverlay !== undefined) {
        let lbl = document.createElement('span'); lbl.className = 'hp-label'; lbl.innerText = hpOverlay; el.appendChild(lbl);
    }
    el.style.transform = `translate(-50%, -50%) scaleX(${scaleX})`;
    el.style.left = `${x}px`; el.style.top = `${y}px`; worldEl.appendChild(el); 
}

function getEl(id) { return document.getElementById(id); }
function u(id, val) { getEl(id).textContent = fNum(val); }

function updateUI() {
    ui.level.textContent = fNum(gameState.level); ui.points.textContent = fNum(gameState.points);
    ui.active.textContent = fNum(gameState.pointsActive); ui.passive.textContent = fNum(gameState.pointsPassive);
    ui.oldest.textContent = formatAge(gameState.maxAgeAchieved); 
    
    let nextReq = Math.floor(config.levelUpThresholdBase * Math.pow(1.5, gameState.level - 1));
    ui.pointsNeeded.textContent = fNum(Math.max(0, nextReq - gameState.points));

    let c_tree=0, c_boulder=0, c_grave=0, c_fire=0, c_well=0, c_weed=0, c_berry=0, c_mon=0, c_bed=0, c_chest=0, c_comp=0, c_tot=0, c_trap=0, c_caul=0, c_wind=0;
    gameState.statics.forEach(s => {
        if(s.type==='tree') c_tree++; if(s.type==='boulder') c_boulder++; if(s.type==='gravestone') c_grave++;
        if(s.type==='firepit') c_fire++; if(s.type==='well') c_well++; if(s.type==='weed') c_weed++;
        if(s.type==='berry') c_berry++; if(s.type==='statue' || s.type==='statue_site') c_mon++; if(s.type==='bed') c_bed++; if(s.type==='chest') c_chest++; if(s.type==='compost') c_comp++; if(s.type==='totem') c_tot++; if(s.type==='trap') c_trap++;
        if(s.type==='cauldron') c_caul++; if(s.type==='windmill') c_wind++;
    });
    let c_food=0, c_wood=0, c_stone=0, c_seed=0, c_mush=0, c_flow=0, c_gold=0;
    gameState.items.forEach(i => {
        if(i.type==='food') c_food++; if(i.type==='wood') c_wood++; if(i.type==='stone') c_stone++; if(i.type==='seed') c_seed++; if(i.type==='mushroom') c_mush++; if(i.type==='flower') c_flow++; if(i.type==='goldapple') c_gold++;
    });

    let normalAlive = gameState.creatures.filter(c => !c.isZombie).length;
    let zombieAlive = gameState.creatures.length - normalAlive;

    u('c-alive', normalAlive); u('t-alive', gameState.totals.creatures);
    u('c-zombies', zombieAlive); u('t-zombies', gameState.totals.zombies || 0);
    u('c-huts', gameState.huts.length); u('t-huts', gameState.totals.huts);
    u('c-beds', c_bed); u('t-beds', gameState.totals.beds);
    u('c-firepits', c_fire); u('t-firepits', gameState.totals.firepits);
    u('c-wells', c_well); u('t-wells', gameState.totals.wells);
    u('c-composts', c_comp); u('t-composts', gameState.totals.composts||0);
    u('c-totems', c_tot); u('t-totems', gameState.totals.totems||0);
    u('c-traps', c_trap); u('t-traps', gameState.totals.traps||0);
    u('c-cauldrons', c_caul); u('t-cauldrons', gameState.totals.cauldrons||0);
    u('c-windmills', c_wind); u('t-windmills', gameState.totals.windmills||0);
    u('c-trees', c_tree); u('t-trees', gameState.totals.trees);
    u('c-berries', c_berry); u('t-berries', gameState.totals.berries);
    u('c-boulders', c_boulder); u('t-boulders', gameState.totals.boulders);
    u('c-graves', c_grave); u('t-graves', gameState.totals.graves);
    u('c-statues', c_mon); u('t-statues', gameState.totals.statues||0);
    u('c-chests', c_chest); u('t-chests', gameState.totals.chests);
    u('c-food', c_food); u('t-food', gameState.totals.food);
    u('c-goldapples', c_gold); u('t-goldapples', gameState.totals.goldapples||0);
    u('c-mushrooms', c_mush); u('t-mushrooms', gameState.totals.mushrooms);
    u('c-flowers', c_flow); u('t-flowers', gameState.totals.flowers||0);
    u('c-plants', gameState.plants.length); u('t-plants', gameState.totals.plants);
    u('c-wood', c_wood); u('t-wood', gameState.totals.wood);
    u('c-stone', c_stone); u('t-stone', gameState.totals.stone);
    u('c-seed', c_seed); u('t-seed', gameState.totals.seed);
    u('c-weeds', c_weed); u('t-weeds', gameState.totals.weeds);

    let locale = currentLang === 'de' ? 'de-DE' : 'en-US';
    ui.start.textContent = new Date(gameState.gameStartTime).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });
}

function checkLevelUp() { 
    let nextReq = Math.floor(config.levelUpThresholdBase * Math.pow(1.5, gameState.level - 1));
    if (gameState.points >= nextReq) {
        gameState.level++;
        checkLevelUp(); 
    }
}

function simulatePassiveProgress(ticks, isInitialLoad) {
    if (ticks <= 0) return;
    
    let hasStatue = gameState.statics.some(s => s.type === 'statue');
    let normalCount = gameState.creatures.filter(c => !c.isZombie).length;
    let multiplier = normalCount * (hasStatue ? 2.0 : 1.5);
    
    let gainMultiplier = Math.max(1, Math.ceil(multiplier));
    let passiveGain = Math.min(ticks, 86400) * gainMultiplier; 
    
    if (normalCount === 0) passiveGain = 0;

    if (passiveGain > 0) {
        gameState.points += passiveGain; gameState.pointsPassive += passiveGain; checkLevelUp();
        
        let hoursPassed = ticks / 3600; 
        
        let simBirths = Math.floor(hoursPassed * normalCount * 2); 
        gameState.totals.creatures += simBirths;
        
        let simGathered = Math.floor(hoursPassed * normalCount * 10);
        gameState.totals.food += simGathered;
        gameState.totals.wood += Math.floor(simGathered * 0.5);
        gameState.totals.stone += Math.floor(simGathered * 0.3);
        gameState.totals.weeds += Math.floor(simGathered * 0.1);
        
        if (normalCount > 0 && gameState.maxAgeAchieved < config.baseLifespanMs) {
            gameState.maxAgeAchieved += Math.min(ticks * 1000, config.baseLifespanMs);
        }

        if (!isInitialLoad || ticks > 5) {
            toastEl.textContent = `+${fNum(passiveGain)} ${t('toastMsg')}`;
            toastEl.classList.remove('hidden'); setTimeout(() => toastEl.classList.add('hidden'), 5000);
        }
    }
    
    for (let i = 0; i < Math.min(ticks, 100); i++) {
        gameState.creatures.forEach(c => { if(!c.isZombie) c.hunger -= config.hungerLossPerTick; });
        gameState.creatures = gameState.creatures.filter(c => c.isZombie || c.hunger > -50);
    }
}

function checkStorageAndOfflineProgress() {
    if (!localStorage.getItem('storageAccepted')) document.getElementById('cookie-banner').classList.remove('hidden');
    const saved = localStorage.getItem('aDotsLifeSaveData') || localStorage.getItem('sentientSparksSaveData');
    if (saved) {
        let p = JSON.parse(saved);
        if (!p.gameStartTime) p.gameStartTime = Date.now();
        if (!p.cycleOffset) p.cycleOffset = Date.now(); 
        if (!p.maxAgeAchieved) p.maxAgeAchieved = 0;
        if (!p.totals) p.totals = { creatures: p.totalCreaturesBorn||0, zombies: 0, huts: p.huts.length||0, trees: 0, boulders: 0, graves: 0, food: 0, goldapples: 0, plants: 0, wood: 0, stone: 0, seed: 0, firepits: 0, wells: 0, weeds: 0, mushrooms: 0, berries: 0, beds: 0, chests: 0, flowers: 0, composts: 0, statues: 0, totems: 0, traps: 0, cauldrons: 0, windmills: 0 };
        gameState = { ...gameState, ...p };
        
        let ticksPassed = Math.floor((Date.now() - gameState.lastSaveTime) / config.logicTickRate);
        if (ticksPassed > 0) simulatePassiveProgress(ticksPassed, true);
    } else {
        gameState.totals = { creatures: 0, zombies: 0, huts: 0, trees: 0, boulders: 0, graves: 0, food: 0, goldapples: 0, plants: 0, wood: 0, stone: 0, seed: 0, firepits: 0, wells: 0, weeds: 0, mushrooms: 0, berries: 0, beds: 0, chests: 0, flowers: 0, composts: 0, statues: 0, totems: 0, traps: 0, cauldrons: 0, windmills: 0 };
    }
}

function saveGame() { gameState.lastSaveTime = Date.now(); localStorage.setItem('aDotsLifeSaveData', JSON.stringify(gameState)); }

window.onload = init;
