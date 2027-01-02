import { PlaygamaPlatform } from "./platform-playgama.js";
import "./style.css";
var Js = Object.defineProperty;
var Ks = (a, e, t) =>
  e in a
    ? Js(a, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (a[e] = t);
var p = (a, e, t) => Ks(a, typeof e != "symbol" ? e + "" : e, t);
(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const n of document.querySelectorAll('link[rel="modulepreload"]')) s(n);
  new MutationObserver((n) => {
    for (const i of n)
      if (i.type === "childList")
        for (const r of i.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && s(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(n) {
    const i = {};
    return (
      n.integrity && (i.integrity = n.integrity),
      n.referrerPolicy && (i.referrerPolicy = n.referrerPolicy),
      n.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : n.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function s(n) {
    if (n.ep) return;
    n.ep = !0;
    const i = t(n);
    fetch(n.href, i);
  }
})();
const Vt = {
    ru: {
      coreHud: "Ядро сервера: HP",
      help: "Справка",
      helpTitle: "Как играть",
      helpBody:
        "Энергия → поставь ботов → слей их в гибридов → защити Ядро. Вирусы идут справа налево. Если они пройдут Дронов-Антивирусов, Ядро получит урон.",
      helpControls:
        "Выбери карточку и коснись клетки. Два базовых бота на одной клетке сливаются. Утиль снимает юнита.",
      replayTutorial: "Пройти обучение снова",
      skipTutorial: "Пропустить обучение",
      lockedWave: "Откроется позже",
      lockWave2: "Волна 2",
      lockWave3: "Волна 3",
      lockWave4: "Волна 4",
      guide1:
        "Поставь Энерго-Дрона на подсвеченную клетку — он производит ⚡ энергию",
      guide2: "Появился вирус! Выбери Пульс-Турель и поставь на ту же дорожку",
      guide3: "Собери сферу ⚡ (наведи или кликни), чтобы копить энергию",
      guide4:
        "Секрет игры — Гибриды! Поставь вторую Пульс-Турель прямо поверх первой, чтобы создать Двойную Плазму!",
      tipEnergy:
        "⚡ Энергия — нужна для постройки и слияния ботов. Добывается Энерго-Дронами и из падающих сфер.",
      tipCore:
        "Защищай Ядро слева — если вирусы пробьются за Дронов-Антивирусов, игра окончена.",
      tipCrystals:
        "Кристаллы копятся за волны и тратятся на постоянные апгрейды базы.",
      tipSpeed: "Ускоряет бой. В локальном режиме ×2 доступен сразу.",
      tipPause: "Ставит бой на паузу.",
      tipMute: "Включает или выключает звук.",
      tipHelp:
        "Открывает краткую справку и паузу. Можно заново пройти обучение.",
      tipAlmanac:
        "Альманах показывает открытые рецепты гибридов и их характеристики.",
      tipUpgrades: "Постоянные улучшения базы за кристаллы.",
      tipShop: "Наборы, удобства и кристаллы.",
      tipChest: "Офлайн-сундук копит кристаллы, пока тебя нет.",
      tipRecycle: "Утиль снимает бота с клетки и возвращает часть энергии.",
      tipWave: "Номер текущей волны. В последней волне уровня появятся боссы.",
      tipSpam:
        "Спам-Бот держит щит POP-UP. Сначала сбей щит, потом бей самого бота.",
      tipDrone:
        "Дрон-Антивирус промчался по дорожке и смёл вирусов. Второй раз эта дорожка уже без дрона.",
      tipFusionReady:
        "Хватает энергии на слияние: поставь совместимого бота поверх другого.",
      tipPerk:
        "После уровня выбери карту. Бесплатная награда слабее, чем за рекламу или донат.",
      fusionHint:
        "Слияние: поставь совместимого базового бота на клетку с другим базовым ботом.",
      roleEnergy: "Производит сферы энергии. Сам не стреляет.",
      rolePulse: "Быстро стреляет плазмой по своей дорожке.",
      roleFirewall: "Прочный щит. Останавливает вирусов на клетке.",
      roleCryo: "Морозный выстрел бьёт и замедляет дорожку.",
      roleTesla: "Цепная молния бьёт цель и перескакивает на соседей.",
      roleHybrid: "Гибрид сильнее базовых ботов и сочетает их роли.",
      rotateTitle: "Поверни телефон горизонтально",
      rotateHint: "Так поле боя видно целиком, и игра начнётся сама.",
      playVertical: "Играть вертикально",
      playLaunch: "ИГРАТЬ",
      launchHint: "Коснись экрана — сразу на весь экран и в бой.",
      launchTap: "Коснись в любом месте",
      iosHomeTip:
        "Для идеального полноэкрана на iPhone: Поделиться → На экран «Домой»",
      tipFullscreen: "Полный экран",
    },
    en: {
      coreHud: "Server Core: HP",
      help: "Help",
      helpTitle: "How to play",
      helpBody:
        "Energy → place bots → fuse them into hybrids → protect the Core. Viruses march right to left. If they pass the Antivirus Drones, the Core takes damage.",
      helpControls:
        "Pick a card and tap a tile. Two base bots on one tile fuse. Recycle removes a unit.",
      replayTutorial: "Replay tutorial",
      skipTutorial: "Skip tutorial",
      lockedWave: "Unlocks later",
      lockWave2: "Wave 2",
      lockWave3: "Wave 3",
      lockWave4: "Wave 4",
      guide1:
        "Place an Energy Drone on the highlighted tile — it produces ⚡ energy",
      guide2:
        "A virus appeared! Select Pulse Turret and place it on the same lane",
      guide3: "Collect the ⚡ orb (hover or click) to build energy",
      guide4:
        "The secret is Hybrids! Place a second Pulse Turret on the first one to make Double Plasma!",
      tipEnergy:
        "⚡ Energy builds and fuses bots. Energy Drones and falling orbs provide it.",
      tipCore:
        "Protect the Core on the left. If viruses get past the Antivirus Drones, the run ends.",
      tipCrystals: "Crystals come from waves and buy permanent base upgrades.",
      tipSpeed: "Speeds up combat. ×2 is free in local mode.",
      tipPause: "Pauses the battle.",
      tipMute: "Toggles sound.",
      tipHelp:
        "Opens a short help sheet and pauses. You can replay the tutorial.",
      tipAlmanac: "The Almanac shows unlocked hybrid recipes and stats.",
      tipUpgrades: "Permanent base upgrades bought with crystals.",
      tipShop: "Packs, comforts, and crystals.",
      tipChest: "The offline chest stores crystals while you are away.",
      tipRecycle: "Recycle removes a bot and refunds part of its energy.",
      tipWave: "Current wave. Bosses appear in the final wave of the level.",
      tipSpam: "Spam Bot holds a POP-UP shield. Break the shield first.",
      tipDrone:
        "An Antivirus Drone swept the lane. That lane has no drone left.",
      tipFusionReady: "You can fuse: place a compatible bot on top of another.",
      tipPerk:
        "After a level, pick a card. The free reward is weaker than the ad or donation version.",
      fusionHint:
        "Fusion: place a compatible base bot on a tile that already has a base bot.",
      roleEnergy: "Produces energy orbs. Does not shoot.",
      rolePulse: "Fast plasma shots down its lane.",
      roleFirewall: "Tough shield that stops viruses on its tile.",
      roleCryo: "Frost shots damage and slow the lane.",
      roleTesla: "Chain lightning hits a target and jumps to neighbors.",
      roleHybrid: "A hybrid is stronger and combines both parent roles.",
      rotateTitle: "Turn your phone sideways",
      rotateHint:
        "The battlefield fits better, and the match starts by itself.",
      playVertical: "Play vertically",
      playLaunch: "PLAY",
      launchHint: "Tap anywhere for fullscreen and battle.",
      launchTap: "Tap anywhere",
      iosHomeTip: "For true fullscreen on iPhone: Share → Add to Home Screen",
      tipFullscreen: "Fullscreen",
    },
    tr: {
      coreHud: "Sunucu Çekirdeği: HP",
      help: "Yardım",
      helpTitle: "Nasıl oynanır",
      helpBody:
        "Enerji → bot yerleştir → hibrit birleştir → Çekirdeği koru. Virüsler sağdan sola yürür. Antivirüs Dronlarını geçerlerse Çekirdek hasar alır.",
      helpControls:
        "Kartı seç ve kareye dokun. Aynı karedeki iki temel bot birleşir. Geri dönüşüm birimi kaldırır.",
      replayTutorial: "Eğitimi yeniden oyna",
      skipTutorial: "Eğitimi geç",
      lockedWave: "Sonra açılır",
      lockWave2: "Dalga 2",
      lockWave3: "Dalga 3",
      lockWave4: "Dalga 4",
      guide1: "Enerji Dronunu parlayan kareye koy — ⚡ enerji üretir",
      guide2: "Bir virüs belirdi! Nabız Taretini seç ve aynı hatta koy",
      guide3:
        "Enerji biriktirmek için ⚡ küreyi topla (üzerine gel veya tıkla)",
      guide4:
        "Oyunun sırrı Hibritler! İkinci Nabız Taretini birincinin üstüne koy ve Çifte Plazma yap!",
      tipEnergy:
        "⚡ Enerji bot kurmak ve birleştirmek içindir. Enerji Dronları ve düşen küreler sağlar.",
      tipCore:
        "Soldaki Çekirdeği koru. Virüsler Antivirüs Dronlarını geçerse oyun biter.",
      tipCrystals:
        "Kristaller dalgalardan gelir ve kalıcı geliştirmelerde harcanır.",
      tipSpeed: "Savaşı hızlandırır. Yerel modda ×2 hemen açıktır.",
      tipPause: "Savaşı duraklatır.",
      tipMute: "Sesi açar veya kapatır.",
      tipHelp:
        "Kısa yardımı açar ve duraklatır. Eğitimi yeniden oynatabilirsin.",
      tipAlmanac:
        "Almanak açılmış hibrit tariflerini ve özelliklerini gösterir.",
      tipUpgrades: "Kristallerle alınan kalıcı üs geliştirmeleri.",
      tipShop: "Paketler, kolaylıklar ve kristaller.",
      tipChest: "Çevrimdışı sandık sen yokken kristal biriktirir.",
      tipRecycle:
        "Geri dönüşüm botu kaldırır ve enerjinin bir kısmını iade eder.",
      tipWave: "Geçerli dalga. Bosslar bölümün son dalgasında gelir.",
      tipSpam: "Spam Bot POP-UP kalkanı taşır. Önce kalkanı kır.",
      tipDrone: "Antivirüs Dronu hattı süpürdü. Bu hatta dron kalmadı.",
      tipFusionReady: "Birleştirme hazır: uyumlu botu diğerinin üstüne koy.",
      tipPerk: "Bölümden sonra bir kart seç. Ücretsiz ödül, reklam veya bağıştan daha zayıftır.",
      fusionHint:
        "Füzyon: uyumlu temel botu, üzerinde temel bot olan kareye koy.",
      roleEnergy: "Enerji küresi üretir. Ateş etmez.",
      rolePulse: "Hattına hızlı plazma atar.",
      roleFirewall: "Karesindeki virüsleri durduran sağlam kalkan.",
      roleCryo: "Buz atışı hasar verir ve yavaşlatır.",
      roleTesla: "Zincir yıldırım hedefe vurur ve komşulara sıçrar.",
      roleHybrid: "Hibrit daha güçlüdür ve iki rolü birleştirir.",
      rotateTitle: "Telefonu yatay çevir",
      rotateHint:
        "Savaş alanı böyle daha iyi görünür ve oyun kendiliğinden başlar.",
      playVertical: "Dikey oyna",
      playLaunch: "OYNA",
      launchHint: "Tam ekran ve savaş için herhangi bir yere dokun.",
      launchTap: "Herhangi bir yere dokun",
      iosHomeTip: "iPhone’da tam ekran için: Paylaş → Ana Ekrana Ekle",
      tipFullscreen: "Tam ekran",
    },
  },
  $s = {
    "unit.crystal": "Кристалл-Майнер",
    "unit.sniper": "Лазер-Снайпер",
    "unit.boxer": "Кибер-Боксёр",
    "unit.saw": "Пила-Блейд",
    "unit.dj": "Буст-Диджей",
    "unit.hyb_crystal_crystal": "Кристальный Карьер",
    "unit.hyb_sniper_sniper": "Рельсотрон",
    "unit.hyb_boxer_boxer": "Чемпион Ринга",
    "unit.hyb_saw_saw": "Двойная Пила",
    "unit.hyb_dj_dj": "Бас-Бустер",
    "unit.hyb_crystal_energy": "Шахтёрский Реактор",
    "unit.hyb_crystal_pulse": "Кристалл-Турель",
    "unit.hyb_crystal_sniper": "Призменный Снайпер",
    "unit.hyb_boxer_crystal": "Рудный Боец",
    "unit.hyb_crystal_saw": "Кристальная Пила",
    "unit.hyb_crystal_firewall": "Кристалл-Бастион",
    "unit.hyb_crystal_cryo": "Морозный Карьер",
    "unit.hyb_crystal_tesla": "Искровой Майнер",
    "unit.hyb_crystal_dj": "Кристалл-Бит",
    "unit.hyb_energy_sniper": "Солнечный Прицел",
    "unit.hyb_pulse_sniper": "Плазма-Рейл",
    "unit.hyb_boxer_sniper": "Снайпер-Хук",
    "unit.hyb_saw_sniper": "Режущий Луч",
    "unit.hyb_firewall_sniper": "Осадный Снайпер",
    "unit.hyb_cryo_sniper": "Крио-Рейл",
    "unit.hyb_sniper_tesla": "Дуговой Снайпер",
    "unit.hyb_dj_sniper": "Лазер-Сет",
    "unit.hyb_boxer_energy": "Боевой Спарринг",
    "unit.hyb_boxer_pulse": "Ракетный Хук",
    "unit.hyb_boxer_saw": "Пила-Хук",
    "unit.hyb_boxer_firewall": "Бронированный Боец",
    "unit.hyb_boxer_cryo": "Ледяной Апперкот",
    "unit.hyb_boxer_tesla": "Шок-Боксёр",
    "unit.hyb_boxer_dj": "Ринг-Диджей",
    "unit.hyb_energy_saw": "Заводская Пила",
    "unit.hyb_pulse_saw": "Плазма-Пила",
    "unit.hyb_firewall_saw": "Бронепила",
    "unit.hyb_cryo_saw": "Морозная Пила",
    "unit.hyb_saw_tesla": "Электропила",
    "unit.hyb_dj_saw": "Диджей-Пила",
    "unit.hyb_dj_energy": "Солнечный Диджей",
    "unit.hyb_dj_pulse": "Бит-Турель",
    "unit.hyb_dj_firewall": "Бас-Стена",
    "unit.hyb_cryo_dj": "Фрост-Микс",
    "unit.hyb_dj_tesla": "Электро-Сет",
    "enemy.sprinter": "Спринт-Глитч",
    "enemy.hacker": "Хакер-Дрон",
    "enemy.swarm": "Рой-Куб",
    roleEco: "Экономика",
    roleRanged: "Дальний бой",
    roleMelee: "Ближний бой",
    roleTank: "Танк",
    roleControl: "Контроль",
    roleSupport: "Поддержка",
    lockWave4: "Волна 4",
    fuseWith: "Можно слить с:",
    fuseConfirm: "Слить",
    fusePreview: "Превью слияния",
    bonusGen: "Даёт {n}⚡",
    bonusCrystal: "Бонус ⚡ за убийства рядом",
    bonusShot: "Урон {n}",
    bonusPierce: "Пробивает всю линию, щиты и броню",
    bonusMelee: "Ближний удар с отбросом",
    bonusSaw: "Пила режет всех рядом",
    bonusShield: "Держит линию и отражает урон",
    bonusFrost: "Морозный взрыв сильно замедляет",
    bonusTesla: "Молния прыгает по целям",
    bonusAura: "Немного ускоряет соседние башни, не больше чем на 25%",
  },
  ms = {
    "unit.crystal": "Crystal Miner",
    "unit.sniper": "Laser Sniper",
    "unit.boxer": "Cyber Boxer",
    "unit.saw": "Saw Blade",
    "unit.dj": "Boost DJ",
    "unit.hyb_crystal_crystal": "Crystal Quarry",
    "unit.hyb_sniper_sniper": "Railgun",
    "unit.hyb_boxer_boxer": "Ring Champ",
    "unit.hyb_saw_saw": "Twin Saw",
    "unit.hyb_dj_dj": "Bass Booster",
    "unit.hyb_crystal_energy": "Mine Reactor",
    "unit.hyb_crystal_pulse": "Crystal Turret",
    "unit.hyb_crystal_sniper": "Prism Sniper",
    "unit.hyb_boxer_crystal": "Ore Brawler",
    "unit.hyb_crystal_saw": "Crystal Saw",
    "unit.hyb_crystal_firewall": "Crystal Bastion",
    "unit.hyb_crystal_cryo": "Frost Quarry",
    "unit.hyb_crystal_tesla": "Spark Miner",
    "unit.hyb_crystal_dj": "Crystal Beat",
    "unit.hyb_energy_sniper": "Solar Sight",
    "unit.hyb_pulse_sniper": "Plasma Rail",
    "unit.hyb_boxer_sniper": "Sniper Hook",
    "unit.hyb_saw_sniper": "Cutting Beam",
    "unit.hyb_firewall_sniper": "Siege Sniper",
    "unit.hyb_cryo_sniper": "Cryo Rail",
    "unit.hyb_sniper_tesla": "Arc Sniper",
    "unit.hyb_dj_sniper": "Laser Set",
    "unit.hyb_boxer_energy": "Combat Sparring",
    "unit.hyb_boxer_pulse": "Rocket Hook",
    "unit.hyb_boxer_saw": "Saw Hook",
    "unit.hyb_boxer_firewall": "Armored Brawler",
    "unit.hyb_boxer_cryo": "Ice Uppercut",
    "unit.hyb_boxer_tesla": "Shock Boxer",
    "unit.hyb_boxer_dj": "Ring DJ",
    "unit.hyb_energy_saw": "Factory Saw",
    "unit.hyb_pulse_saw": "Plasma Saw",
    "unit.hyb_firewall_saw": "Armor Saw",
    "unit.hyb_cryo_saw": "Frost Saw",
    "unit.hyb_saw_tesla": "Electro Saw",
    "unit.hyb_dj_saw": "DJ Saw",
    "unit.hyb_dj_energy": "Solar DJ",
    "unit.hyb_dj_pulse": "Beat Turret",
    "unit.hyb_dj_firewall": "Bass Wall",
    "unit.hyb_cryo_dj": "Frost Mix",
    "unit.hyb_dj_tesla": "Electro Set",
    "enemy.sprinter": "Sprint Glitch",
    "enemy.hacker": "Hacker Drone",
    "enemy.swarm": "Swarm Cube",
    roleEco: "Economy",
    roleRanged: "Ranged",
    roleMelee: "Melee",
    roleTank: "Tank",
    roleControl: "Control",
    roleSupport: "Support",
    lockWave4: "Wave 4",
    fuseWith: "Can fuse with:",
    fuseConfirm: "Fuse",
    fusePreview: "Fusion preview",
    bonusGen: "Gives {n}⚡",
    bonusCrystal: "Bonus ⚡ when nearby enemies fall",
    bonusShot: "Damage {n}",
    bonusPierce: "Pierces the whole lane, shields and armor",
    bonusMelee: "Close punch with knockback",
    bonusSaw: "Saw shreds nearby enemies",
    bonusShield: "Holds the lane and reflects damage",
    bonusFrost: "Frost burst heavily slows",
    bonusTesla: "Lightning jumps between targets",
    bonusAura: "Slightly speeds nearby towers, up to 25%",
  },
  At = {
    "unit.crystal": "Kristal Madenci",
    "unit.sniper": "Lazer Keskin Nişancı",
    "unit.boxer": "Siber Boksör",
    "unit.saw": "Testere Bıçak",
    "unit.dj": "Destek DJ",
    "enemy.sprinter": "Sprint Glitch",
    "enemy.hacker": "Hacker Dron",
    "enemy.swarm": "Sürü Küp",
    roleEco: "Ekonomi",
    roleRanged: "Menzil",
    roleMelee: "Yakın",
    roleTank: "Tank",
    roleControl: "Kontrol",
    roleSupport: "Destek",
    lockWave4: "Dalga 4",
    fuseWith: "Birleşebilir:",
    fuseConfirm: "Birleştir",
    fusePreview: "Birleşme önizleme",
    bonusGen: "{n}⚡ verir",
    bonusCrystal: "Yakındaki ölümlerde bonus ⚡",
    bonusShot: "Hasar {n}",
    bonusPierce: "Tüm hattı, kalkanı ve zırhı deler",
    bonusMelee: "Geri iten yakın yumruk",
    bonusSaw: "Testere yakındakileri keser",
    bonusShield: "Hattı tutar ve hasarı yansıtır",
    bonusFrost: "Don patlaması çok yavaşlatır",
    bonusTesla: "Şimşek hedefler arasında zıplar",
    bonusAura: "Yakındaki kuleleri en fazla %25 hızlandırır",
  };
for (const [a, e] of Object.entries(ms))
  a.startsWith("unit.hyb_") && !At[a] && (At[a] = e);
const Qt = { ru: $s, en: ms, tr: At },
  _s = {
    title: "Байт-Боты",
    subtitle: "Гибриды",
    tagline: "Собери линию, слей гибрид, удержи Серверное Ядро.",
    play: "В бой",
    endless: "Бесконечный режим",
    endlessLocked: "Откроется после волны 10",
    continueEndless: "Продолжить бесконечно",
    almanac: "Альманах",
    upgrades: "Апгрейды",
    shop: "Магазин",
    chest: "Сундук",
    settings: "Настройки",
    language: "Язык",
    mute: "Звук",
    muted: "Без звука",
    unmuted: "Звук вкл.",
    close: "Закрыть",
    back: "Назад",
    wave: "ВОЛНА",
    energy: "Энергия",
    crystals: "Кристаллы",
    core: "СЕРВЕРНОЕ ЯДРО",
    recycle: "Утиль",
    recycleHint: "Снять юнита и вернуть часть энергии",
    fusionReady: "ГИБРИД",
    fusionBusy: "Слияние на перезарядке",
    occupied: "Клетка занята",
    needEnergy: "Не хватает энергии",
    hybridBurst: "ГИБРИД!",
    bossDown: "Босс повержен",
    perkTitle: "Награда уровня",
    perkHint: "Бесплатно — обычная награда. За рекламу или жетон она в 5 раз сильнее.",
    reroll: "Реролл за рекламу",
    takeAll: "Взять все 3",
    takeAllAd: "Все 3 за рекламу",
    victory: "Ядро удержано!",
    victoryText: "10 волн отражены. Можно уйти в бесконечный режим.",
    defeat: "Ядро пало",
    defeatText: "Вирусы прорвали оборону. Кристаллы сохранены.",
    toMenu: "К карте",
    retry: "Ещё раз",
    pause: "Пауза",
    resume: "Продолжить",
    speed: "Скорость",
    unlockX2: "×2 за рекламу",
    almanacTitle: "Альманах Гибридов",
    almanacHint:
      "Слей пару базовых ботов на одной клетке, чтобы открыть рецепт.",
    locked: "Не открыт",
    recipe: "Рецепт",
    hp: "HP",
    dmg: "Урон",
    upgradesTitle: "Апгрейды базы",
    upgradesHint: "Кристаллы с волн и боссов усиливают следующий забег.",
    buy: "Купить",
    maxed: "Макс.",
    chestTitle: "Офлайн-сундук",
    chestHint: "Бесплатный сундук: 1 кристалл за 2 часа, максимум 4 за 8 часов. Можно удвоить за рекламу.",
    claim: "Забрать",
    claimX2: "×2 за рекламу",
    chestEmpty: "Сундук ещё пуст",
    chestReady: "Можно забрать",
    shopTitle: "Магазин",
    shopHint:
      "Здесь можно взять набор или запас кристаллов.",
    owned: "Куплено",
    watchAd: "Смотреть рекламу",
    adTitle: "Реклама",
    adWait: "Награда через",
    adSkip: "Пропустить",
    adDone: "Награда получена",
    adFail: "Реклама не засчитана",
    boss: "БОСС-ТРОЯН",
    antivirus: "Антивирус",
    droneLaunch: "АНТИВИРУС!",
    waveClear: "Волна зачищена",
    endlessWave: "Бесконечная волна",
    crystalsGain: "Кристаллы",
    starterChest: "Стартовый сундук готов",
    mockMode: "Локальный режим",
    sdkMode: "Яндекс Игры",
    tutorial:
      "Выбери бота и поставь на клетку. Два базовых бота на одной клетке сливаются в гибрид.",
    "unit.energy": "Энерго-Дрон",
    "unit.pulse": "Пульс-Турель",
    "unit.firewall": "Фаервол-Щит",
    "unit.cryo": "Крио-Охладитель",
    "unit.tesla": "Тесла-Катушка",
    "unit.superReactor": "Супер-Реактор",
    "unit.doublePlasma": "Двойная Плазма",
    "unit.titanShield": "Титан-Щит",
    "unit.absoluteZero": "Абсолютный Ноль",
    "unit.thunderSpire": "Громовой Шпиль",
    "unit.combatGenerator": "Боевой Генератор",
    "unit.energyShield": "Энерго-Щит",
    "unit.cryoReactor": "Крио-Реактор",
    "unit.teslaGenerator": "Тесла-Генератор",
    "unit.armorTurret": "Броне-Турель",
    "unit.cryoBlaster": "Крио-Бластер",
    "unit.plasmaArc": "Плазма-Дуга",
    "unit.iceWall": "Ледяная Стена",
    "unit.shockBarrier": "Шок-Барьер",
    "unit.stormPrism": "Шторм-Призма",
    "unitDesc.energy": "Периодически создаёт светящиеся сферы энергии.",
    "unitDesc.pulse": "Быстро стреляет плазмой вдоль своей линии.",
    "unitDesc.firewall": "Прочный голографический барьер. Держит врагов.",
    "unitDesc.cryo": "Морозные импульсы бьют и замедляют линию.",
    "unitDesc.tesla": "Цепная молния прыгает на соседних врагов и линии.",
    "enemy.bug": "Баг-Жук",
    "enemy.spam": "Спам-Бот",
    "enemy.miner": "Майнер-Краб",
    "enemy.boss": "Босс-Троян",
    "enemy.minibug": "Мини-баг",
    "perk.turretDamage": "+25% урон турелей",
    "perkDesc.turretDamage": "Все стрелки бьют сильнее до конца забега.",
    "perk.cryoSplash": "Крио-сплэш",
    "perkDesc.cryoSplash": "Лёд задевает соседние линии и наносит урон.",
    "perk.energyDrop": "+150 энергии",
    "perkDesc.energyDrop": "Мгновенный бонус к запасу энергии.",
    "perk.fusionCooldown": "Быстрое слияние",
    "perkDesc.fusionCooldown": "Перезарядка слияния короче на 40%.",
    "perk.chainPlus": "Молния +2 цели",
    "perkDesc.chainPlus": "Цепная молния прыгает ещё на двух врагов.",
    "perk.droneRecharge": "Перезарядка дрона",
    "perkDesc.droneRecharge": "Возвращает один потраченный Антивирус-Дрон.",
    "perk.coreHeal": "Ремонт ядра",
    "perkDesc.coreHeal": "Серверное Ядро восстанавливает 20% HP.",
    "perk.critChance": "+20% крит",
    "perkDesc.critChance": "Шанс двойного урона у всех атак.",
    "up.damage": "Урон базы",
    "up.coreHp": "HP ядра",
    "up.startEnergy": "Стартовая энергия",
    "up.energySpeed": "Скорость энергии",
    "up.crit": "Шанс крита",
    "shop.noAds": "Без рекламы",
    "shop.starterPack": "Стартовый набор",
    "shop.comfortBundle": "Набор удобства",
    "shop.progressPack": "Набор прогресса",
    "shop.permX2": "Постоянный ×2",
    "shop.autoCollect": "Автосбор энергии",
    "shop.adSkip": "Билеты пропуска",
    "shop.crystalsSmall": "Горсть кристаллов",

    "shop.crystalsLarge": "Сундук кристаллов",
    "shop.rewardBoost": "Усиленная награда",
    "shop.chestBronze": "Бронзовый сундук",
    "shop.chestSilver": "Серебряный сундук",
    "shop.chestGold": "Золотой сундук",
    "shopDesc.noAds":
      "Отключает межстраничную рекламу и баннеры. Реклама за вознаграждение остаётся по желанию.",
    "shopDesc.starterPack": "Один раз: 320 кристаллов и 3 билета пропуска. Кристаллы усиливают башни.",
    "shopDesc.comfortBundle": "Автосбор энергии и постоянная скорость ×2. Дешевле, чем покупать по отдельности.",
    "shopDesc.progressPack": "260 кристаллов, 1 билет пропуска и 1 жетон сильной награды.",
    "shopDesc.permX2": "Скорость ×2 без повторной рекламы.",
    "shopDesc.autoCollect": "Сферы энергии собираются сами.",
    "shopDesc.adSkip": "3 пропуска рекламы за вознаграждение.",
    "shopDesc.crystalsSmall": "180 кристаллов на апгрейды башен.",
    "shopDesc.crystalsLarge": "560 кристаллов на апгрейды. Выгоднее маленькой пачки.",
    "shopDesc.rewardBoost": "Один жетон: следующая карта уровня сразу в сильной версии.",
    "shopDesc.chestBronze": "170 кристаллов и 1 билет пропуска.",
    "shopDesc.chestSilver": "360 кристаллов и 2 билета пропуска.",
    "shopDesc.chestGold": "500 кристаллов, 2 билета пропуска и 1 жетон сильной награды.",
    place: "Поставить",
    cancelPlace: "Отмена",
    recycleNow: "Снять",
    pickTile: "Коснись клетки",
    takeFree: "Взять бесплатно",
    takeAd: "×5 за рекламу",
    takeDonate: "×5 за донат",
    rewardFree: "Бесплатно",
    rewardBoosted: "Сильная версия",
    rewardLocked: "Покупка недоступна",
    doubleReward: "×2 кристалла за рекламу",
    continueAd: "Продолжить за рекламу",
    coreShort: "ЯДРО",
    shopChests: "Покупки по желанию. Кристаллы и сильные награды делают следующие уровни легче.",
    superBoss: "СУПЕР-БОСС",
    superBossHint: "Очень сильный враг. Победа даёт крупную награду.",
    superReward: "Супер-босс повержен",
    fuseTier: "Слияние",
    fuseAgain: "Гибрид можно сливать снова",
    fuseGained: "Новое свойство",
    "fuseProp.pierce": "Пробитие",
    "fuseProp.slow": "Замедление",
    "fuseProp.splash": "Всплеск",
    "fuseProp.chain": "Цепь",
    "fuseProp.freeze": "Заморозка",
    "fuseProp.knock": "Отброс",
    "fuseProp.guard": "Защита",
    "fuseProp.energy": "Энергия",
    "fuseProp.aura": "Свой темп",
    rareFieldBonus: "Редкий бонус всем башням",
    rareFieldHint: "Примерно раз в 25 слияний. Сумма по полю ограничена.",
    "fuseProp.crit": "Крит",
    progressRewards: "Награды уровней",
    "card.critChance": "Шанс крита",
    "card.turretDamage": "Урон турелей",
    "card.fireRate": "Скорость атаки",
    "card.coreHp": "HP ядра",
    "card.startEnergy": "Стартовая энергия",
    "card.fusion": "Сила слияния",
    "card.range": "Дальность",
    "card.slow": "Замедление",
    "card.unitHp": "HP ботов",
    "card.energySpeed": "Доход энергии",
    "cardDesc.critChance": "Постоянный бонус: {v} к шансу крита.",
    "cardDesc.turretDamage": "Постоянный бонус: {v} к урону.",
    "cardDesc.fireRate": "Постоянный бонус: {v} к скорости атаки.",
    "cardDesc.coreHp": "Постоянный бонус: {v} ядра.",
    "cardDesc.startEnergy": "Постоянный бонус: {v} в начале уровня.",
    "cardDesc.fusion": "Постоянный бонус: {v} к силе гибридов.",
    "cardDesc.range": "Постоянный бонус: {v} к дальности.",
    "cardDesc.slow": "Постоянный бонус: {v} к замедлению.",
    "cardDesc.unitHp": "Постоянный бонус: {v} к HP ботов.",
    "cardDesc.energySpeed": "Постоянный бонус: {v} к доходу энергии.",
  },
  ea = {
    title: "ByteBots",
    subtitle: "Cyber Fusion",
    tagline: "Hold the lanes, fuse a hybrid, keep the Server Core online.",
    play: "Deploy",
    endless: "Endless Mode",
    endlessLocked: "Unlocks after wave 10",
    continueEndless: "Continue endless",
    almanac: "Almanac",
    upgrades: "Upgrades",
    shop: "Shop",
    chest: "Chest",
    settings: "Settings",
    language: "Language",
    mute: "Sound",
    muted: "Muted",
    unmuted: "Sound on",
    close: "Close",
    back: "Back",
    wave: "WAVE",
    energy: "Energy",
    crystals: "Crystals",
    core: "SERVER CORE",
    recycle: "Recycle",
    recycleHint: "Remove a unit and refund part of its energy",
    fusionReady: "HYBRID",
    fusionBusy: "Fusion cooling down",
    occupied: "Tile occupied",
    needEnergy: "Not enough energy",
    hybridBurst: "HYBRID!",
    bossDown: "Boss down",
    perkTitle: "Level reward",
    perkHint: "The free reward is the normal one. An ad or a token makes it 5 times stronger.",
    reroll: "Reroll with ad",
    takeAll: "Take all 3",
    takeAllAd: "Take all 3 with ad",
    victory: "Core secured!",
    victoryText: "All 10 waves are down. Endless mode is open.",
    defeat: "Core breached",
    defeatText: "The viruses broke through. Crystals are saved.",
    toMenu: "To map",
    retry: "Retry",
    pause: "Pause",
    resume: "Resume",
    speed: "Speed",
    unlockX2: "Unlock ×2 with ad",
    almanacTitle: "Hybrid Almanac",
    almanacHint: "Fuse two base bots on one tile to unlock a recipe.",
    locked: "Locked",
    recipe: "Recipe",
    hp: "HP",
    dmg: "DMG",
    upgradesTitle: "Base Upgrades",
    upgradesHint: "Crystals from waves and bosses strengthen the next run.",
    buy: "Buy",
    maxed: "Max",
    chestTitle: "Offline Chest",
    chestHint:
      "Free chest: 1 crystal every 2 hours, up to 4 over 8 hours. Double it with an ad.",
    claim: "Claim",
    claimX2: "×2 with ad",
    chestEmpty: "Chest is still empty",
    chestReady: "Ready to claim",
    shopTitle: "Shop",
    shopHint:
      "Pick a pack or a crystal reserve.",
    owned: "Owned",
    watchAd: "Watch ad",
    adTitle: "Advertisement",
    adWait: "Reward in",
    adDone: "Reward granted",
    adFail: "Ad was not completed",
    adSkip: "Skip",
    boss: "TROJAN BOSS",
    antivirus: "Antivirus",
    droneLaunch: "ANTIVIRUS!",
    waveClear: "Wave cleared",
    endlessWave: "Endless wave",
    crystalsGain: "Crystals",
    starterChest: "Starter chest ready",
    mockMode: "Local mode",
    sdkMode: "Yandex Games",
    tutorial:
      "Pick a bot and place it on a tile. Two base bots on one tile fuse into a hybrid.",
    "unit.energy": "Energy Drone",
    "unit.pulse": "Pulse Turret",
    "unit.firewall": "Firewall Shield",
    "unit.cryo": "Cryo Cooler",
    "unit.tesla": "Tesla Coil",
    "unit.superReactor": "Super Reactor",
    "unit.doublePlasma": "Double Plasma",
    "unit.titanShield": "Titan Shield",
    "unit.absoluteZero": "Absolute Zero",
    "unit.thunderSpire": "Thunder Spire",
    "unit.combatGenerator": "Combat Generator",
    "unit.energyShield": "Energy Shield",
    "unit.cryoReactor": "Cryo Reactor",
    "unit.teslaGenerator": "Tesla Generator",
    "unit.armorTurret": "Armor Turret",
    "unit.cryoBlaster": "Cryo Blaster",
    "unit.plasmaArc": "Plasma Arc",
    "unit.iceWall": "Ice Wall",
    "unit.shockBarrier": "Shock Barrier",
    "unit.stormPrism": "Storm Prism",
    "unitDesc.energy": "Periodically drops glowing energy orbs.",
    "unitDesc.pulse": "Fast plasma shots down its lane.",
    "unitDesc.firewall": "High-HP holographic barrier that blocks enemies.",
    "unitDesc.cryo": "Frost pulses damage and slow the lane.",
    "unitDesc.tesla": "Chain lightning arcs to nearby foes and lanes.",
    "enemy.bug": "Bug Beetle",
    "enemy.spam": "Spam Bot",
    "enemy.miner": "Miner Crab",
    "enemy.boss": "Trojan Boss",
    "enemy.minibug": "Mini Bug",
    "perk.turretDamage": "+25% turret damage",
    "perkDesc.turretDamage": "All shooters hit harder for the rest of the run.",
    "perk.cryoSplash": "Cryo splash",
    "perkDesc.cryoSplash": "Frost spills into adjacent lanes and deals damage.",
    "perk.energyDrop": "+150 energy",
    "perkDesc.energyDrop": "Instant energy bonus.",
    "perk.fusionCooldown": "Faster fusion",
    "perkDesc.fusionCooldown": "Fusion cooldown is 40% shorter.",
    "perk.chainPlus": "Lightning +2 targets",
    "perkDesc.chainPlus": "Chain lightning jumps to two extra enemies.",
    "perk.droneRecharge": "Drone recharge",
    "perkDesc.droneRecharge": "Restores one spent Antivirus Drone.",
    "perk.coreHeal": "Core repair",
    "perkDesc.coreHeal": "Server Core restores 20% HP.",
    "perk.critChance": "+20% crit",
    "perkDesc.critChance": "Chance for every attack to deal double damage.",
    "up.damage": "Base damage",
    "up.coreHp": "Core HP",
    "up.startEnergy": "Starting energy",
    "up.energySpeed": "Energy speed",
    "up.crit": "Crit chance",
    "shop.noAds": "No ads",
    "shop.starterPack": "Starter pack",
    "shop.comfortBundle": "Comfort bundle",
    "shop.progressPack": "Progress pack",
    "shop.permX2": "Permanent ×2",
    "shop.autoCollect": "Auto-collect energy",
    "shop.adSkip": "Ad-skip tickets",
    "shop.crystalsSmall": "Crystal pouch",

    "shop.crystalsLarge": "Crystal chest",
    "shop.rewardBoost": "Boosted reward",
    "shop.chestBronze": "Bronze chest",
    "shop.chestSilver": "Silver chest",
    "shop.chestGold": "Gold chest",
    "shopDesc.noAds":
      "Turns off interstitial ads and banners. Optional rewarded ads remain available.",
    "shopDesc.starterPack": "Once only: 320 crystals and 3 skip tickets. Crystals strengthen your towers.",
    "shopDesc.comfortBundle": "Auto-collect and permanent ×2 speed. Costs less than buying both separately.",
    "shopDesc.progressPack": "260 crystals, 1 skip ticket, and 1 strong-reward token.",
    "shopDesc.permX2": "×2 speed without another ad.",
    "shopDesc.autoCollect": "Energy orbs collect themselves.",
    "shopDesc.adSkip": "3 rewarded-ad skips.",
    "shopDesc.crystalsSmall": "180 crystals for tower upgrades.",
    "shopDesc.crystalsLarge": "560 crystals for upgrades. Better value than the small pouch.",
    "shopDesc.rewardBoost": "One token: the next level card is granted in the strong version.",
    "shopDesc.chestBronze": "170 crystals and 1 skip ticket.",
    "shopDesc.chestSilver": "360 crystals and 2 skip tickets.",
    "shopDesc.chestGold": "500 crystals, 2 skip tickets, and 1 strong-reward token.",
    place: "Place",
    cancelPlace: "Cancel",
    recycleNow: "Remove",
    pickTile: "Tap a tile",
    takeFree: "Take free",
    takeAd: "×5 with ad",
    takeDonate: "×5 with donation",
    rewardFree: "Free",
    rewardBoosted: "Strong version",
    rewardLocked: "Purchase unavailable",
    doubleReward: "×2 crystals with ad",
    continueAd: "Continue with ad",
    coreShort: "CORE",
    shopChests: "Purchases are optional. Crystals and strong rewards make the next levels easier.",
    superBoss: "SUPER BOSS",
    superBossHint: "A very strong enemy. Victory grants a large reward.",
    superReward: "Super boss defeated",
    fuseTier: "Fusion",
    fuseAgain: "A hybrid can be fused again",
    fuseGained: "New property",
    "fuseProp.pierce": "Pierce",
    "fuseProp.slow": "Slow",
    "fuseProp.splash": "Splash",
    "fuseProp.chain": "Chain",
    "fuseProp.freeze": "Freeze",
    "fuseProp.knock": "Knockback",
    "fuseProp.guard": "Guard",
    "fuseProp.energy": "Energy",
    "fuseProp.aura": "Own tempo",
    rareFieldBonus: "Rare bonus for every tower",
    rareFieldHint: "About once every 25 fusions. The field total is capped.",
    "fuseProp.crit": "Crit",
    progressRewards: "Level rewards",
    "card.critChance": "Crit chance",
    "card.turretDamage": "Turret damage",
    "card.fireRate": "Fire rate",
    "card.coreHp": "Core HP",
    "card.startEnergy": "Starting energy",
    "card.fusion": "Fusion power",
    "card.range": "Range",
    "card.slow": "Slow",
    "card.unitHp": "Bot HP",
    "card.energySpeed": "Energy income",
    "cardDesc.critChance": "Permanent bonus: {v} crit chance.",
    "cardDesc.turretDamage": "Permanent bonus: {v} damage.",
    "cardDesc.fireRate": "Permanent bonus: {v} fire rate.",
    "cardDesc.coreHp": "Permanent bonus: {v} core HP.",
    "cardDesc.startEnergy": "Permanent bonus: {v} at the start of a level.",
    "cardDesc.fusion": "Permanent bonus: {v} hybrid power.",
    "cardDesc.range": "Permanent bonus: {v} range.",
    "cardDesc.slow": "Permanent bonus: {v} slow.",
    "cardDesc.unitHp": "Permanent bonus: {v} bot HP.",
    "cardDesc.energySpeed": "Permanent bonus: {v} energy income.",
  },
  ta = {
    title: "ByteBotlar",
    subtitle: "Siber Füzyon",
    tagline: "Hatları tut, hibrit birleştir, Sunucu Çekirdeğini koru.",
    play: "Savaşa gir",
    endless: "Sonsuz Mod",
    endlessLocked: "10. dalgadan sonra açılır",
    continueEndless: "Sonsuza devam",
    almanac: "Almanak",
    upgrades: "Geliştirmeler",
    shop: "Mağaza",
    chest: "Sandık",
    settings: "Ayarlar",
    language: "Dil",
    mute: "Ses",
    muted: "Sessiz",
    unmuted: "Ses açık",
    close: "Kapat",
    back: "Geri",
    wave: "DALGA",
    energy: "Enerji",
    crystals: "Kristaller",
    core: "SUNUCU ÇEKİRDEĞİ",
    recycle: "Geri dönüşüm",
    recycleHint: "Birimi kaldır ve enerjinin bir kısmını geri al",
    fusionReady: "HİBRİT",
    fusionBusy: "Füzyon soğuyor",
    occupied: "Kare dolu",
    needEnergy: "Yeterli enerji yok",
    hybridBurst: "HİBRİT!",
    bossDown: "Boss yenildi",
    perkTitle: "Bölüm ödülü",
    perkHint: "Ücretsiz ödül normaldir. Reklam veya jeton onu 5 kat güçlendirir.",
    reroll: "Reklamla yenile",
    takeAll: "Üçünü de al",
    takeAllAd: "Üçünü reklamla al",
    victory: "Çekirdek korundu!",
    victoryText: "10 dalga püskürtüldü. Sonsuz mod açık.",
    defeat: "Çekirdek düştü",
    defeatText: "Virüsler savunmayı yardı. Kristaller saklandı.",
    toMenu: "Haritaya dön",
    retry: "Tekrar",
    pause: "Duraklat",
    resume: "Devam",
    speed: "Hız",
    unlockX2: "Reklamla ×2",
    almanacTitle: "Hibrit Almanak",
    almanacHint: "Tarifi açmak için iki temel botu aynı karede birleştir.",
    locked: "Kilitli",
    recipe: "Tarif",
    hp: "HP",
    dmg: "Hasar",
    upgradesTitle: "Üs geliştirmeleri",
    upgradesHint: "Dalga ve boss kristalleri sonraki koşuyu güçlendirir.",
    buy: "Al",
    maxed: "Maks.",
    chestTitle: "Çevrimdışı sandık",
    chestHint:
      "Ücretsiz sandık: 2 saatte 1 kristal, 8 saatte en fazla 4. Reklamla ikiye katla.",
    claim: "Al",
    claimX2: "Reklamla ×2",
    chestEmpty: "Sandık henüz boş",
    chestReady: "Alınabilir",
    shopTitle: "Mağaza",
    shopHint:
      "Bir paket veya kristal yedeği seç.",
    owned: "Alındı",
    watchAd: "Reklam izle",
    adTitle: "Reklam",
    adWait: "Ödül",
    adDone: "Ödül verildi",
    adFail: "Reklam tamamlanmadı",
    adSkip: "Geç",
    boss: "TRUVA PATRON",
    antivirus: "Antivirüs",
    droneLaunch: "ANTİVİRÜS!",
    waveClear: "Dalga temizlendi",
    endlessWave: "Sonsuz dalga",
    crystalsGain: "Kristaller",
    starterChest: "Başlangıç sandığı hazır",
    mockMode: "Yerel mod",
    sdkMode: "Yandex Games",
    tutorial:
      "Bir bot seç ve kareye koy. Aynı karedeki iki temel bot hibrite dönüşür.",
    "unit.energy": "Enerji Dronu",
    "unit.pulse": "Nabız Tareti",
    "unit.firewall": "Güvenlik Duvarı",
    "unit.cryo": "Kriyo Soğutucu",
    "unit.tesla": "Tesla Bobini",
    "unit.superReactor": "Süper Reaktör",
    "unit.doublePlasma": "Çifte Plazma",
    "unit.titanShield": "Titan Kalkan",
    "unit.absoluteZero": "Mutlak Sıfır",
    "unit.thunderSpire": "Gök Gürültüsü",
    "unit.combatGenerator": "Savaş Jeneratörü",
    "unit.energyShield": "Enerji Kalkanı",
    "unit.cryoReactor": "Kriyo Reaktör",
    "unit.teslaGenerator": "Tesla Jeneratör",
    "unit.armorTurret": "Zırhlı Taret",
    "unit.cryoBlaster": "Kriyo Blaster",
    "unit.plasmaArc": "Plazma Yayı",
    "unit.iceWall": "Buz Duvarı",
    "unit.shockBarrier": "Şok Bariyeri",
    "unit.stormPrism": "Fırtına Prizması",
    "unitDesc.energy": "Düzenli olarak parlayan enerji küreleri üretir.",
    "unitDesc.pulse": "Hattı boyunca hızlı plazma atar.",
    "unitDesc.firewall": "Düşmanları tutan yüksek HP holografik bariyer.",
    "unitDesc.cryo": "Buz darbeleri hasar verir ve yavaşlatır.",
    "unitDesc.tesla": "Zincir yıldırım yakındaki düşmanlara ve hatlara sıçrar.",
    "enemy.bug": "Böcek Bug",
    "enemy.spam": "Spam Bot",
    "enemy.miner": "Madenci Yengeç",
    "enemy.boss": "Truva Patron",
    "enemy.minibug": "Mini böcek",
    "perk.turretDamage": "+%25 taret hasarı",
    "perkDesc.turretDamage": "Tüm atıcılar koşu boyunca daha sert vurur.",
    "perk.cryoSplash": "Kriyo sıçrama",
    "perkDesc.cryoSplash": "Buz komşu hatlara taşar ve hasar verir.",
    "perk.energyDrop": "+150 enerji",
    "perkDesc.energyDrop": "Anında enerji bonusu.",
    "perk.fusionCooldown": "Hızlı füzyon",
    "perkDesc.fusionCooldown": "Füzyon beklemesi %40 kısalır.",
    "perk.chainPlus": "Yıldırım +2 hedef",
    "perkDesc.chainPlus": "Zincir yıldırım iki ekstra düşmana sıçrar.",
    "perk.droneRecharge": "Dron yenileme",
    "perkDesc.droneRecharge": "Harcanmış bir Antivirüs Dronunu geri getirir.",
    "perk.coreHeal": "Çekirdek onarımı",
    "perkDesc.coreHeal": "Sunucu Çekirdeği %20 HP yeniler.",
    "perk.critChance": "+%20 kritik",
    "perkDesc.critChance": "Her saldırının çift hasar şansı.",
    "up.damage": "Üs hasarı",
    "up.coreHp": "Çekirdek HP",
    "up.startEnergy": "Başlangıç enerjisi",
    "up.energySpeed": "Enerji hızı",
    "up.crit": "Kritik şansı",
    "shop.noAds": "Reklamsız",
    "shop.starterPack": "Başlangıç paketi",
    "shop.comfortBundle": "Konfor paketi",
    "shop.progressPack": "İlerleme paketi",
    "shop.permX2": "Kalıcı ×2",
    "shop.autoCollect": "Otomatik enerji",
    "shop.adSkip": "Reklam geçiş bileti",
    "shop.crystalsSmall": "Kristal kesesi",

    "shop.crystalsLarge": "Kristal sandığı",
    "shop.rewardBoost": "Güçlü ödül",
    "shop.chestBronze": "Bronz sandık",
    "shop.chestSilver": "Gümüş sandık",
    "shop.chestGold": "Altın sandık",
    "shopDesc.noAds":
      "Geçiş reklamlarını ve bannerları kapatır. İsteğe bağlı ödüllü reklamlar kalır.",
    "shopDesc.starterPack": "Yalnızca bir kez: 320 kristal ve 3 geçiş bileti. Kristaller kuleleri güçlendirir.",
    "shopDesc.comfortBundle": "Otomatik toplama ve kalıcı ×2 hız. Ayrı almaktan daha ucuz.",
    "shopDesc.progressPack": "260 kristal, 1 geçiş bileti ve 1 güçlü ödül jetonu.",
    "shopDesc.permX2": "Tekrar reklam olmadan ×2 hız.",
    "shopDesc.autoCollect": "Enerji küreleri kendiliğinden toplanır.",
    "shopDesc.adSkip": "3 ödüllü reklam geçişi.",
    "shopDesc.crystalsSmall": "Kule geliştirmeleri için 180 kristal.",
    "shopDesc.crystalsLarge": "Geliştirmeler için 560 kristal. Küçük keseden daha avantajlı.",
    "shopDesc.rewardBoost": "Bir jeton: sonraki bölüm kartı güçlü sürümde verilir.",
    "shopDesc.chestBronze": "170 kristal ve 1 geçiş bileti.",
    "shopDesc.chestSilver": "360 kristal ve 2 geçiş bileti.",
    "shopDesc.chestGold": "500 kristal, 2 geçiş bileti ve 1 güçlü ödül jetonu.",
    place: "Yerleştir",
    cancelPlace: "İptal",
    recycleNow: "Kaldır",
    pickTile: "Bir kareye dokun",
    takeFree: "Ücretsiz al",
    takeAd: "Reklamla ×5",
    takeDonate: "Bağışla ×5",
    rewardFree: "Ücretsiz",
    rewardBoosted: "Güçlü sürüm",
    rewardLocked: "Satın alma yok",
    doubleReward: "Reklamla ×2 kristal",
    continueAd: "Reklamla devam",
    coreShort: "ÇEKİRDEK",
    shopChests: "Satın almalar isteğe bağlı. Kristaller ve güçlü ödüller sonraki bölümleri kolaylaştırır.",
    superBoss: "SÜPER PATRON",
    superBossHint: "Çok güçlü bir düşman. Zafer büyük ödül verir.",
    superReward: "Süper patron yenildi",
    fuseTier: "Füzyon",
    fuseAgain: "Hibrit yeniden birleştirilebilir",
    fuseGained: "Yeni özellik",
    "fuseProp.pierce": "Delme",
    "fuseProp.slow": "Yavaşlatma",
    "fuseProp.splash": "Sıçrama",
    "fuseProp.chain": "Zincir",
    "fuseProp.freeze": "Dondurma",
    "fuseProp.knock": "Geri itme",
    "fuseProp.guard": "Koruma",
    "fuseProp.energy": "Enerji",
    "fuseProp.aura": "Kendi temposu",
    rareFieldBonus: "Tüm kulelere nadir bonus",
    rareFieldHint: "Yaklaşık her 25 füzyonda bir. Alan toplamı sınırlıdır.",
    "fuseProp.crit": "Kritik",
    progressRewards: "Bölüm ödülleri",
    "card.critChance": "Kritik şansı",
    "card.turretDamage": "Taret hasarı",
    "card.fireRate": "Atış hızı",
    "card.coreHp": "Çekirdek HP",
    "card.startEnergy": "Başlangıç enerjisi",
    "card.fusion": "Füzyon gücü",
    "card.range": "Menzil",
    "card.slow": "Yavaşlatma",
    "card.unitHp": "Bot HP",
    "card.energySpeed": "Enerji geliri",
    "cardDesc.critChance": "Kalıcı bonus: {v} kritik şansı.",
    "cardDesc.turretDamage": "Kalıcı bonus: {v} hasar.",
    "cardDesc.fireRate": "Kalıcı bonus: {v} atış hızı.",
    "cardDesc.coreHp": "Kalıcı bonus: {v} çekirdek HP.",
    "cardDesc.startEnergy": "Kalıcı bonus: bölüm başında {v}.",
    "cardDesc.fusion": "Kalıcı bonus: {v} hibrit gücü.",
    "cardDesc.range": "Kalıcı bonus: {v} menzil.",
    "cardDesc.slow": "Kalıcı bonus: {v} yavaşlatma.",
    "cardDesc.unitHp": "Kalıcı bonus: {v} bot HP.",
    "cardDesc.energySpeed": "Kalıcı bonus: {v} enerji geliri.",
  },
  Ot = { ru: _s, en: ea, tr: ta };
let Ge = "ru";
function zt(a) {
  ((Ge = a), (document.documentElement.lang = a));
}
function Et() {
  return Ge;
}
function u(a) {
  return (
    Ot[Ge][a] ?? Vt[Ge][a] ?? Qt[Ge][a] ?? Ot.ru[a] ?? Vt.ru[a] ?? Qt.ru[a] ?? a
  );
}
function ee(a) {
  return u(`unit.${a}`);
}
function sa(a) {
  return u(`shop.${a}`);
}
const $e = 5,
  ft = 1e3,
  Zt = 150,
  aa = 3.2,
  na = 0.45,
  ye = [
    "energy",
    "crystal",
    "pulse",
    "sniper",
    "boxer",
    "saw",
    "firewall",
    "cryo",
    "tesla",
    "dj",
  ],
  bs = {
    energy: 1,
    pulse: 1,
    crystal: 2,
    firewall: 2,
    boxer: 2,
    cryo: 3,
    tesla: 3,
    saw: 3,
    sniper: 4,
    dj: 4,
  },
  ia = {
    damage: 0,
    fireRate: 0,
    range: 0,
    projectile: "none",
    slow: 0,
    slowTime: 0,
    chain: 0,
    splash: !1,
    freeze: 0,
    genInterval: 0,
    genAmount: 0,
    blocks: !1,
    contactZap: !1,
    contactSlow: !1,
    melee: !1,
    aoe: !1,
    pierce: !1,
    reflect: 0,
    auraSpeed: 0,
    auraDamage: 0,
    knockback: 0,
    crystal: !1,
  };
function ae(a, e) {
  return { id: a, ...ia, ...e };
}
const x = {
    energy: ae("energy", {
      cost: 50,
      hp: 180,
      genInterval: 6.4,
      genAmount: 25,
      color: "#ffd23a",
      accent: "#fff3a8",
      role: "eco",
    }),
    crystal: ae("crystal", {
      cost: 75,
      hp: 200,
      genInterval: 7.6,
      genAmount: 10,
      crystal: !0,
      color: "#7dffb2",
      accent: "#e8fff4",
      role: "eco",
    }),
    pulse: ae("pulse", {
      cost: 100,
      hp: 220,
      damage: 22,
      fireRate: 0.72,
      range: 980,
      projectile: "plasma",
      color: "#2ee6ff",
      accent: "#d4fbff",
      role: "ranged",
    }),
    sniper: ae("sniper", {
      cost: 150,
      hp: 200,
      damage: 46,
      fireRate: 1.45,
      range: 1400,
      projectile: "laser",
      pierce: !0,
      color: "#b6ff4a",
      accent: "#f4ffd0",
      role: "ranged",
    }),
    boxer: ae("boxer", {
      cost: 100,
      hp: 340,
      damage: 34,
      fireRate: 0.48,
      range: 175,
      melee: !0,
      knockback: 34,
      color: "#ff6a3a",
      accent: "#ffd0b0",
      role: "melee",
    }),
    saw: ae("saw", {
      cost: 125,
      hp: 300,
      damage: 16,
      fireRate: 0.38,
      range: 150,
      melee: !0,
      aoe: !0,
      color: "#ff4f8a",
      accent: "#ffd0e4",
      role: "melee",
    }),
    firewall: ae("firewall", {
      cost: 75,
      hp: 720,
      blocks: !0,
      reflect: 10,
      color: "#ff9a3c",
      accent: "#ffe0b0",
      role: "tank",
    }),
    cryo: ae("cryo", {
      cost: 125,
      hp: 240,
      damage: 14,
      fireRate: 1.15,
      range: 980,
      projectile: "frost",
      slow: 0.45,
      slowTime: 2.2,
      splash: !0,
      color: "#7af0d8",
      accent: "#e8fff8",
      role: "control",
    }),
    tesla: ae("tesla", {
      cost: 150,
      hp: 230,
      damage: 30,
      fireRate: 1.35,
      range: 280,
      chain: 3,
      color: "#e056ff",
      accent: "#ffd0ff",
      role: "control",
    }),
    dj: ae("dj", {
      cost: 125,
      hp: 230,
      damage: 8,
      fireRate: 2.6,
      range: 190,
      aoe: !0,
      auraSpeed: 0.35,
      auraDamage: 0.2,
      color: "#ff5ad6",
      accent: "#ffe08a",
      role: "support",
    }),
  },
  ra = {
    "energy+energy": "superReactor",
    "pulse+pulse": "doublePlasma",
    "firewall+firewall": "titanShield",
    "cryo+cryo": "absoluteZero",
    "tesla+tesla": "thunderSpire",
    "energy+pulse": "combatGenerator",
    "energy+firewall": "energyShield",
    "cryo+energy": "cryoReactor",
    "energy+tesla": "teslaGenerator",
    "firewall+pulse": "armorTurret",
    "cryo+pulse": "cryoBlaster",
    "pulse+tesla": "plasmaArc",
    "cryo+firewall": "iceWall",
    "firewall+tesla": "shockBarrier",
    "cryo+tesla": "stormPrism",
  },
  Gt = [],
  ys = {};
for (let a = 0; a < ye.length; a++)
  for (let e = a; e < ye.length; e++) {
    const t = ye[a],
      s = ye[e],
      n = vs(t, s),
      i = ra[n] ?? `hyb_${n.replace("+", "_")}`;
    (Gt.push(i), (ys[n] = i), (x[i] = oa(i, t, s)));
  }
function oa(a, e, t) {
  const s = x[e],
    n = x[t],
    i = e === t,
    r = Math.round(
      (s.damage + n.damage) * (i ? 1.2 : 0.92) + (s.damage || n.damage ? 6 : 0),
    ),
    o = s.fireRate || 99,
    l = n.fireRate || 99,
    d =
      r > 0 || s.chain || n.chain || s.melee || n.melee
        ? Math.max(0.28, Math.min(o, l) * (i ? 0.78 : 0.9))
        : 0;
  return {
    id: a,
    cost: s.cost + n.cost,
    hp: Math.round((s.hp + n.hp) * (i ? 0.78 : 0.64)),
    damage: r,
    fireRate: d,
    range: Math.max(s.range, n.range, s.melee || n.melee ? 180 : 0),
    projectile:
      s.pierce || n.pierce
        ? "laser"
        : s.projectile !== "none"
          ? s.projectile
          : n.projectile,
    slow: Math.max(s.slow, n.slow),
    slowTime: Math.max(s.slowTime, n.slowTime),
    chain: s.chain + n.chain + (i && s.chain ? 2 : 0),
    splash: s.splash || n.splash || s.aoe || n.aoe,
    freeze: Math.max(s.freeze, n.freeze, i && s.slow ? 0.45 : 0),
    genInterval:
      s.genInterval && n.genInterval
        ? Math.min(s.genInterval, n.genInterval) * 0.72
        : s.genInterval || n.genInterval
          ? (s.genInterval || n.genInterval) * 1.05
          : 0,
    genAmount:
      Math.max(s.genAmount, n.genAmount) +
      (i && s.genAmount ? 15 : s.genAmount && n.genAmount ? 8 : 0),
    blocks: s.blocks || n.blocks,
    contactZap: s.contactZap || n.contactZap || s.chain > 0 || n.chain > 0,
    contactSlow: s.contactSlow || n.contactSlow || s.slow > 0 || n.slow > 0,
    color: la(s.color, n.color),
    accent: s.accent,
    parents: [e, t],
    role: "hybrid",
    melee: s.melee || n.melee,
    aoe: s.aoe || n.aoe || s.splash || n.splash,
    pierce: s.pierce || n.pierce,
    reflect: Math.max(s.reflect, n.reflect) + (s.blocks || n.blocks ? 4 : 0),
    auraSpeed:
      Math.max(s.auraSpeed, n.auraSpeed) *
      (i && s.auraSpeed ? 1.28 : s.auraSpeed || n.auraSpeed ? 1.1 : 0),
    auraDamage:
      Math.max(s.auraDamage, n.auraDamage) *
      (i && s.auraDamage ? 1.25 : s.auraDamage || n.auraDamage ? 1.08 : 0),
    knockback: Math.max(s.knockback, n.knockback),
    crystal: s.crystal || n.crystal,
  };
}
function la(a, e) {
  const t = Xt(a),
    s = Xt(e);
  return `#${t
    .map((n, i) =>
      Math.round((n + s[i]) / 2)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}
function Xt(a) {
  return [1, 3, 5].map((e) => parseInt(a.slice(e, e + 2), 16));
}
function vs(a, e) {
  return [a, e].sort().join("+");
}
function re(a) {
  return ye.includes(a);
}
function be(a, e) {
  if (re(a) && re(e)) return ys[vs(a, e)] ?? null;
  if (!a || !e || a === "recycle" || e === "recycle") return null;
  if (!re(a) && re(e)) return a;
  if (re(a) && !re(e)) return e;
  if (!re(a) && !re(e)) return a;
  return null;
}
function unitSpec(a) {
  return a?.spec || x[a.id] || x.pulse;
}
const FUSE_PROPS = [
  "pierce",
  "slow",
  "splash",
  "chain",
  "freeze",
  "knock",
  "guard",
  "energy",
  "aura",
  "crit",
];
function roleProp(a) {
  const e = x[a]?.role;
  return e === "eco"
    ? "energy"
    : e === "ranged"
      ? "pierce"
      : e === "melee"
        ? "knock"
        : e === "tank"
          ? "guard"
          : e === "control"
            ? "slow"
            : e === "support"
              ? "aura"
              : "crit";
}
function traitStacks(a, e) {
  return (a?.traits || []).filter((t) => t === e).length;
}
function nextFuseProp(a, e) {
  const t = {};
  for (const n of a.traits || []) t[n] = (t[n] || 0) + 1;
  const s = roleProp(e);
  if (!t[s]) return s;
  const n = FUSE_PROPS.find((i) => !t[i]);
  if (n) return n;
  let i = FUSE_PROPS[(a.tier || 1) % FUSE_PROPS.length],
    r = t[i] || 0;
  for (const o of FUSE_PROPS) {
    const l = t[o] || 0;
    l < r && ((i = o), (r = l));
  }
  return i;
}
function fuseBonusFor(a, e) {
  const t = nextFuseProp(a, e);
  const cost = Math.max(50, x[e]?.cost || 50);
  const tier = Math.max(1, a.tier || 1);
  const scale = cost / 100 / (1 + (tier - 1) * 0.22);
  return {
    prop: t,
    damage: Math.max(0.004, 0.035 * scale),
    rate: Math.max(0.003, 0.025 * scale),
    hp: Math.max(0.004, 0.03 * scale),
  };
}
function fusionCost(unit, donorId) {
  const base = x[donorId]?.cost || 50;
  if (!unit || re(unit.id)) return base;
  return base + Math.floor((unit.tier || 1) * 8);
}
function applyUnitSpec(a) {
  const e = x[a.id];
  const t = a.tier || (re(a.id) ? 0 : 1);
  const s = traitStacks(a, "pierce"),
    n = traitStacks(a, "slow"),
    i = traitStacks(a, "splash"),
    r = traitStacks(a, "chain"),
    o = traitStacks(a, "freeze"),
    l = traitStacks(a, "knock"),
    d = traitStacks(a, "guard"),
    h = traitStacks(a, "energy"),
    m = traitStacks(a, "aura"),
    v = traitStacks(a, "crit");
  const k = 1 + (a.bonusDamage || 0) + Math.min(4, s) * 0.03;
  const L = Math.min(1.8, 1 + (a.bonusRate || 0) + Math.min(3, m) * 0.04);
  const C = 1 + Math.min(0.8, a.bonusHp || 0) + Math.min(3, d) * 0.05;
  a.spec = {
    ...e,
    damage: e.damage * k,
    fireRate: Math.max(0.12, (e.fireRate || 1) / L),
    hp: Math.round(e.hp * C),
    range: e.range * (1 + Math.min(0.9, Math.max(0, t - 1) * 0.02)),
    chain: e.chain + Math.min(3, r),
    pierce: e.pierce || s > 0,
    splash: e.splash || i > 0,
    splashRadius: e.splash ? 70 : 46,
    laneBound: !e.splash && !e.chain && (i > 0 || r > 0),
    slow: Math.max(e.slow || 0, n ? Math.min(0.72, 0.16 + Math.min(5, n) * 0.06) : 0),
    slowTime: Math.max(e.slowTime || 0, n ? 1.05 + Math.min(5, n) * 0.16 : 0),
    freeze: Math.max(e.freeze || 0, o ? Math.min(0.7, 0.34 + Math.min(4, o) * 0.07) : 0),
    knockback: (e.knockback || 0) + Math.min(4, l) * 10,
    blocks: e.blocks || d > 0,
    genInterval: e.genInterval || (h ? Math.max(4.6, 7.4 - Math.min(3, h) * 0.2) : 0),
    genAmount: Math.min(48, (e.genAmount || 0) + (h ? 4 + Math.min(3, h) * 2 : 0)),
    auraSpeed: e.auraSpeed || 0,
    auraDamage: Math.min(0.15, e.auraDamage || 0),
    critBonus: Math.min(0.15, v * 0.03),
  };
  return a.spec;
}
function fusePropName(a) {
  return u("fuseProp." + a);
}
function fusePropLabel(a, e) {
  const t = traitStacks({ traits: e }, a);
  return t > 1 ? fusePropName(a) + " ×" + t : fusePropName(a);
}
function nextFuseLabel(a, e) {
  const t = nextFuseProp(a, e);
  const s = traitStacks(a, t) + 1;
  return s > 1 ? fusePropName(t) + " ×" + s : fusePropName(t);
}
const ie = {
    bug: {
      id: "bug",
      hp: 70,
      shield: 0,
      speed: 34,
      damage: 18,
      reward: 4,
      scale: 1,
    },
    spam: {
      id: "spam",
      hp: 120,
      shield: 140,
      speed: 26,
      damage: 22,
      reward: 7,
      scale: 1.05,
    },
    miner: {
      id: "miner",
      hp: 440,
      shield: 0,
      speed: 16,
      damage: 34,
      reward: 12,
      scale: 1.18,
    },
    boss: {
      id: "boss",
      hp: 3400,
      shield: 0,
      speed: 12,
      damage: 70,
      reward: 40,
      scale: 1.85,
    },
    minibug: {
      id: "minibug",
      hp: 36,
      shield: 0,
      speed: 42,
      damage: 10,
      reward: 2,
      scale: 0.72,
    },
    sprinter: {
      id: "sprinter",
      hp: 42,
      shield: 0,
      speed: 64,
      damage: 14,
      reward: 5,
      scale: 0.92,
    },
    hacker: {
      id: "hacker",
      hp: 110,
      shield: 0,
      speed: 28,
      damage: 16,
      reward: 8,
      scale: 1,
    },
    swarm: {
      id: "swarm",
      hp: 230,
      shield: 0,
      speed: 22,
      damage: 20,
      reward: 9,
      scale: 1.12,
    },
  },
  da = [
    "turretDamage",
    "cryoSplash",
    "energyDrop",
    "fusionCooldown",
    "chainPlus",
    "droneRecharge",
    "coreHeal",
    "critChance",
  ];
function gs(a, e) {
  return Math.round(
    {
      damage: 20,
      coreHp: 18,
      startEnergy: 18,
      energySpeed: 20,
      crit: 22,
      fireRate: 22,
      range: 16,
      slow: 16,
      fusion: 20,
      unitHp: 18,
    }[a] *
      (1 + 0.4 * e + 0.06 * Math.pow(e, 1.5)),
  );
}
const Yt = [
    { id: "starterPack", yans: 29, crystals: 320, skips: 3, boosts: 0 },
    { id: "comfortBundle", yans: 49, crystals: 0, skips: 0, boosts: 0 },
    { id: "progressPack", yans: 35, crystals: 260, skips: 1, boosts: 1 },
    { id: "noAds", yans: 49, crystals: 0, skips: 0, boosts: 0 },
    { id: "permX2", yans: 39, crystals: 0, skips: 0, boosts: 0 },
    { id: "autoCollect", yans: 25, crystals: 0, skips: 0, boosts: 0 },
    { id: "adSkip", yans: 15, crystals: 0, skips: 3, boosts: 0 },
    { id: "crystalsSmall", yans: 19, crystals: 180, skips: 0, boosts: 0 },
    { id: "crystalsLarge", yans: 49, crystals: 560, skips: 0, boosts: 0 },
    { id: "rewardBoost", yans: 9, crystals: 0, skips: 0, boosts: 1 },
    { id: "chestBronze", yans: 19, crystals: 170, skips: 1, boosts: 0 },
    { id: "chestSilver", yans: 36, crystals: 360, skips: 2, boosts: 0 },
    { id: "chestGold", yans: 59, crystals: 500, skips: 2, boosts: 1 },
  ],
  dt = {
    arena_bg:
      "data:image/webp;base64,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",
    bot_energy:
      "data:image/webp;base64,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",
    bot_crystal:
      "data:image/webp;base64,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",
    bot_pulse:
      "data:image/webp;base64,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",
    bot_sniper:
      "data:image/webp;base64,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",
    bot_boxer:
      "data:image/webp;base64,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",
    bot_saw:
      "data:image/webp;base64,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",
    bot_firewall:
      "data:image/webp;base64,UklGRq44AABXRUJQVlA4WAoAAAAQAAAA7wAA7wAAQUxQSFwKAAAB58WgbSRH5xx/1OUrgYjI4bdchyArCCEiIpEkSZKU1EwplUqlpV1X8LhtmyI5/f89PbIWN2RjizvBHRJe7oJDBHd3Yri7u8aQzRLbdFU9z/Xfzcxud/V0zdvfEf2fAPl///+////PlWPj48vHL7r/60Cnfnb9ceNzB5iRW+/YS4H77rgyG1CO3Ad4731Q62HqPTD14cqxFBs9/i/Xd712fjEjB8m9UaB5BdymI9NpaN68G3fs3LH7IL2nd34wPjq7O/EUbuYhfDSaRkNXT9HTvOsOoOtPn01uVhxgztg7N4UmJsEHtU56m1kw+HzFjOY7Sve8m6VPc5LDRsFOYcvCGWwglIbSSp8HCZRonul5vR7Gl2eWQLvNyoCczY0e90ZBM3mWTJdFoEuj1Xwyjlby3IijZAtrTz/9oqf2E6dxZEGjC+aNthtpcHV5kSurijhp21u/TB/4Zednr27fMt5IIeecCxaJcX1zVs3NzFyvWllzG/Hlxf75o489OCfLZvACIQQ1U9UQAsDzf8pqrPER2mcUIEzvOW281eVPHGaW3sOhW5fW1gIC/Va993R+fvdFIo0fvM0GggJPHlVTi/B9p7t5B0w9dD5KoSFg948MFIB6A5SivTF1xoABmAZKDPDPGlrY58pWf3Bx/ZxNqDFyzqmf7VidObugfn6uOc6un5/q7vSB64z/cWFuPmhNUO919DtCza2pnQ24OjPlmNq5teb4dU7t3FJvymeNwSrwnAxaz/6n1/b6ubnunq+fO+pNua5+rtZaM46sH9mD1RjWqJ+LnGewehA3YG0n1JrWT3sHWmvUz5wcqzFjT1Y7SwnUeOBuqd0jcHXmOKNm5t218ydq3XFsrazYTu07O65GWn8Dr2b1lnNKfcydxAJ1b+yfVxsL9hOof51aJ3W5DpT6d5wsdfkIqiTBeE1kz+FIQs/RNfECniQ0dEE9LMeThsquoXq4y1wiBN6QWmx/Z5YInkfqYSmBZLi7HpaZT4d7imiOLFxa4JKsUgvRFMmWXb1+/Yb1t77w+RSFvr7+nAplbxBSo7F+189Kb/VFArtvmlsVWY9LjCUfAnjXGdQoNDgF/tmsyJ+CT4Z7O8ZzgplRugVl51A1ZJ9ZKtwiIs2d5oj1EA9X5BlCGhiniMj7BKI1v39ZNZp7zJKAQy2REadE7Jiohlya+xQwpkRkPT4mtScr0v4ZS4JfRWSDuZiARjWuwZMMT+Pj0qwSQ1NqyTD3oFpc1qzEcXgSoSHLyInaWF2F3+ZmSQDBXbQIH5dybwWew0jIT7C4As/Ht5mchFRiD2yL7jkcSal9LVsocj6epFe+a8Wz4k3ubr0SEo9gE7Fk9xueyZzUd6yJJHsLDQTS33FGHNnbeAAbBE6KovEmjgFR7fl2DGfiGCB3n1fenEOeATLAfWNl3c1AgQUm15QzH8+AGWBzo4xLCbFYMmGBzxeXsBeLwzyaTOCZbBZ2fK7EqA4OktKOrYXdhY8Cpu6QP6LpZJYX9hQhgsB9E3NExFlC8VNRyywQoeMi6bwYn1CTRS3Hx/GbLqM/qg1K67rIY/jk+z0hjrXdFmLJtxOLwXNDN/nQNPWIM/BUjyPJU8/iUN7IumXPmU884gy81kOW4wajZ6X3BpwNPmqfNXo1XgJvgw6BsV6SXTQNId0sFhuagcjYrYdIoKmiiFSZmJHI2J+dJc/Oot43i+SeWYicjUsbb8uKOhkfyfOzab5rmjgsKWpRHiI5axatT1GSVtk9VJQ8TojjxlncyWHS1nG9FL4RHwOBR7KZtHNP8lxX3G2R4Hkpm8HZhPT5Z+XI2TSDb9DUCba5uKNyszjwzOn1VfoQOG+oKDlALMEu6/V5AhGmX8yKeltjMfb3WDAZLH0MlhW1Eh/NT93ahzASOA9nFNX+1IdYprIu6wkksHqOKUpWETSS6ZGOxrRZCsE9WWHyJ7A49je77CWB1D45R8pc/J1ZFHuk6xpC+jj+IeWOojGY6zL2rVoK3ViSbCeUF7i8y1M4Uuj6stbiSjM32e5Y5jyDwBWlqTvIeul8Cx0Isi/RcoDnpPN8AgOBfFSO2nOnniGdza9UB4QjrZScP0j3k/EkseffpbUIJWjYu6DHt2ZppJxTmtxGXpCZGquk+7EYSWy4ReXN3UtuhQD+VOm5FZ9Ke5vlydgeUJuVsWvXN/Ok5/wDjlTaJTE2/rgfdGaa80WjIb3bdxGSaWcUIsP35njrYt4HBz8MywyP24ExYIgs+hjw3gc6v1srM8wuBM/gIY3zf1GAyeOWnLi4JTNc/TGmxBicd5pUIjJ++y23/0Vmew84ojQ6raBQK7uiKvRhghJl4LajTj1qi/lCjFAfyqsVu5ecODX8OiwiYxBCCKoGmJlqCAFegFAfV1XrXhyRek6XzuXf0j2EoHQPF8ixh/FWD4GzKzWBt0iU96Tn5ZufefvbvUbn4T2fbtt8ZyYizZshWD0srVLrc6fEqeGdRq/O1uiSVROrli9dMNyQ3qd8Sy165lbp3wQiDSyWCLPN+60W5lWo5dQi8ayTONfj0+Yqc8Tp+avEuWoyWNK0Pw8ah7FOIj2AkTQn4ojSc79EOu+A1YCZH63Ot2pxmO4dieQmHP1feT+rzIgjEjwLI9lYC577pbL34olTmRpKCMefKzP8NRqJ4wZJiqsqczSOaK5JieDXVOZeC5GYTS1JCLUfpKoZ0ar9LLGur4PARZWRPJrAmmgewPc9tQ+kqtl4NKZfNqJ5qP+Z04mqZK+jsTi9RGJtf2/a7wJ/lapu5TCRqn2XRbMMT59XdjeqclTILZbAqRLtSut3lk+NSFU3E4g08KzEe0LfC9wtVW1iRGrh4MKIltHngj0ulR2xaAJPSMQLDvQ3DTZSnafRWKAVkzyK62ucKdV9hxCJ548SdWvSrH95vUgq/F40jivikp/oX543pMKN79Fo1sb1W/X0a+PX4SrJJyGeM+O6A9evNOwek0q/SOhPN/Uvz1FS7cbLWBSqO1px3dm3HFdJ1efnZjE4/i59y0JMOU9lVWtNKzEqn2aRrY8JNB7PVqn8cVgMps80JDaLxvjxX+Sx5Dwj1d+CxgDzJfa7yTVYJAey3+E1Cs8W6YPvEKLwzejmfwfgnJaH8ke5CjSCnM3SD9+IZFriz5a9/HoOqGnXErzdKDKxg2BleTZLX/w4DrUsvs4lF17wGT2Dc95mp97lMEdE2q9jVk7OFumLQ3vQ8iywQyqbtdvtofbE+x/RGTRoz9AJsPtK6cz+eYhQhucZ6Y/znbfSAnzVrs4Mz7xy7Z2HmfW31627siU9F/6M18Jytkm/3I5TK8UCX7zRlD7ZHh0ZW/27F7/88uMHLx4bHR0dbcjMW9eBFuR4WvrnPYA5b8WYU9gkNXrODlQLUGWb9NO5j+0A8J1B1Xpr8MBXq6RWW9vA22wUv0767Zrrb/cUemjjuVK7x34NXmcSPD8eKf14bPHixYuP/8M9m9/6+pfJzl1bz1k8KnXcWjsJ3vuAee8d7ByRQTe76TtmuPVCGYTb4+Mrfsdrx42Pj8v/bRJWUDggLC4AAFCMAJ0BKvAA8AA+YSiQRSQioZdMZXRABgS2N26v8A1ISqQfe/Ms436o/Of2/9meyLoE6s8oHn39Je1L/KfsP7j/6h/hvYG/qP+H/Xr12PU7+7XqG/pf+v/bv3a/9t+3vug/v//A9gf+7/9304PYz/wX/B////u+Cn+bf63//+vd7LP9w/7n7ze2B///YA///tucBt/Zvxk90Xgz+V8G/x36X/Lf3n9yPY8xj9mGqJ8x/Dn8r/Ieh/fP8i/8r1BfaX+u9QZ9Ppj6B3tt9r/4Ph76lnh//se4D+ZfldeFr+M/3fsBfy//Bf+/+++7b/ff/X/aef36p/+XuGfzj+9/+H11f//7x/2a///u6/us2ZZK/VX6p/OC0EwMyyV+qv1T+cFdmdFrnbbREbRnI18rZUgWuXdQ1P5wV4GQwvnrL16cXXTr2At/V2cDKfbGheQr4XrQFRNmkdTfsEbVCRJnGB6sRhP2P6DtSjds9X972UTyPq0Evfa4n1tkLBiKGFKQyH1iLBRRi4elxKzfa3QkoDiZkeQxBX8pzAtO+TzPZ5MsyNxsbYcsysEYvkbuGcW3hPDqHHvn/qGZ6U+4Kw2PLybgDyV8/o31NpQeI1ghVrqwjZz1OT3AJy9L8A2V3Csf1H+wBU+Fyv6RHKOc8JMbc+ReszJgHEI8AkULtBnmLrroQ6gNGsiUOamRNJMe7Ieq3Nu1bEHdYKpmRXN+m9SrPk1qd4KSfDAOPbfNbUAVK4Wa/5pSfs/zh6qjuuYYYkfhcYgerQWEPZR2j4cADPAc1TyCg8cxZUNJISQdRr3MFlhH2B/D4RyT2S52BrnLPMEFHTsrw8WNzKjEjGblctvojv+M/lS15tLLFOZ0wUnEWFISxiEShV+3YtaLw2c5bJrbePxifgVAjpaG7InTTP//tlmOiM3VDp7h0h9RcoO6Sj+/at+wA0l37HbjexmRATjvfswSpJorY7Z7gzrbppdQ1uSQNVNTU4yhlp0xno+9KFetZbyKMZAeem8PUP4NCOP1JWtttJtUFEqzp/wHpud18bqtapBC68wmymi+NdtNWnfqcm48ZCh7wAREt6BsRurhfl5+XyN9rnMo7mQtXoJb3JWaxtxzkUv7FkbvJvDb9F3oDeHXPlk9KUPBCyrmlVPXqhaaNNvoSheLupCMr/vAHF0H+MS5Xc331udNFjuFsQfQCWhgyc6OTRdabpTlt9bBtschuqDXqycnYhnL+wkhm+MiZR0CIDRbe964rSTuzUiT9S7WB1jCpb5G7AVf3d1U3R/SgqVieIYG+upnuncpRS7FcA4/QFk+8Hia4JGFGG6uvE2T52gn/7GEr5XTaecKuihg6X1zPpRrIHt65Mn1WiF+nhkkzuMedbdNsjAgIvD/NS5pKkmYBebVoJEqeAXDdUZiA3k8HxS+IKJnp0QlK4cvnDCUYl1We1ejUYlHWnRASCipYtnEBcW68DPBvCJ5dM/B8qvuau32na4/+Ubf9RM/P9y82hPx3epaAAD+/tAcAAAAStTlRHe577ypyrWmqTNR0UXd2A06F7n4fYdfnqxU6OnUi4BJB2d28HihrdO5E37b/c+93vznavuMQXfZXAQP4Gw7t7JvB9VkV24zur9kovt9Eh9qHvo4AG2VMdzXqhmjqzd8S2itpHAR3q4I0viE3UmS1YL7VeN/ioOwDXcIi1+tIG0j4F5Nm+/6yYeX/otg3ae1ycRuTY0raAKKveIrwFaJvCbabN2fHbST/oO+yeddahXXIgFOXf1uy5wdwvYbvkju78vgU0YFs6kN2myfC4k6u7VFDDu8vY/thQBuivhfJWvVNdBmfXgXgHGf4QElXpp3UqnF7BAR4deYCuoGos4dkPconBhxwRXpTNPRCQGwyw2k88mPzXpUmalq5o4EZ5AxvJBxOPpwbVCWaHvpbUJf/vmUnfGvefJ+97d6Q2n0WFXM39ehj1ppmcKJsKzuz0VQnuzGWJ8B7HPa46PwefbIpuCtL0raPdMueITSXhUq4tV/N4bh9d2cZxt5vO7S495a/n2WKr2uga5SJKJWwyaKZ6b9nx18eJ99vCbYWQIVIcIPDqOACc5RbM1k5aqA044k/g74+V08ei9kkZUoE+sG16Q9qDOyxun+7BQFbjjyF16GdEYfliniIhwcChSXospmXR087UmoDooglMtgyOPvc20Wl9wr013OP0/6ntmEQb/QizPRrAhq/Hp2VSv/con/O8CAL7WQ/qVjGwIqflJshycTBcyjoJtE13z/3cKtV+3g/65gj+xo5NuXPPft0yZXX7MigdmfgAn7YjTLHxwCeYpmgyxKVMJhNV3XrBydyvXnXTRliN3p/Anp1pQUlacRXAS85A13bXNf/ZZ3fIG43GxeAZ7LyhO5qpH8Tsp0n5tHc0TniSOaMUXpuU+QxYnJK/6YOIuRCO1gfXSPgXhVXH3cYdrSLLOzHYHvBXyT9fzXc6rPguEwY3sfjuqWtq+oloy9wIgD5iNrGatUt1kZUhJGR+wLAvGR5Jb9tAqqYOyeaamMai90feFD3WSkRFbrgRTJSIH9YwR5RfGe6fN6KoNUf8X/L2+f+e1634qRDGUxfeAFqAaATLC7V5weIlGjS8yAZceOV/8KXUQs0gYWv1Uu+O37I5OPa5SF2UIMkcbgeeAy3wKSO8x/hWIuFE+FYEYrT4OGPMXCh+NEbKFLcuwRUhijdTfgs5cRvkFqPuAJEmdR8+o3bJWKk9dukveP07Wg5kD1hRaCW6GeJyT+GpGk3YUyPVaRLZqKCJkGWZA6vsa2e7uYyZPT6mZcQJp5ATvBweCiStuDFk+zju2dS6yzjldf2DN+//xO/419J8Y/p/DTJGOa61HghG89vjb7tLLSjZf/8R8vKxxPDIh/fGdLQqv/nsTLHmUq1xIJb/N9oBe2AhE8izRQfTa3jblLveRhxQJhDhKHh70hYnrovL7wigQg4LjZP10ozC3kepYx3ZrSLxxYfUHuh/THyHUyBX7hRAasnpDBKWODN42YfGtlE/cP3hceb05ku1RixfjtgdZOiwPkJifJVdsfeLw5QpxYz/+Xjd2bv1bLLjSJjeDCkcJ4PKqBhUn1ABv70u/RsCtM0lJkH2U+/6BwJbxyqLFEcZrV6vZdEWofs4PXRx2GHy2vUoZsjS2Jhiqmhil++3zreUMK72tr5l+1X45lXwjmfpmCtbDERQjHScLbZ2bNVuOlqiExs19chXnkxCHJqDsKXF25IZxLQZpe21St5D3L/+aGitvclVBSAN1MPxHwyyWw1/hTVSgjwWY+UDscB3HAi0iGF+HQc4D9K9fw4BaXxXqEMBLvZG4/ImRJF+2IxQaPWkFDNik2yTRv8sVk7bBueVmBd7JDI4X+aQkqI1tlf0ttdsGq7Zjlwd5Y2bipqryj/BtV+uLAFf2vDy8R09jCWLMYkFir5zHET0kM+JUqedvtgqN7ouM4OZRDeYq+1cD1pVXfLJj316iiOvfXC+HW5hvOtrOd5vDGXHuTC9nr1GTrF/mnLwaZ+TWKQuo1zf7pHRe3618sEyX+qtqKkApLAtDmajauJWD+64ZWT7Nm76l5dBQw5ylpv3nxE4/u4xklvyDHIfxsAe7aknJyXQtvyhk6XHsEbvNc9i64e7QJ6vh6j0MhOfMxQb8LIRsFuOr42Cqs3xGhxG3Fq0qeITmpHniJttbl14BFtxxXn/684QwrjEmWtr7let0BUWsgH4XCJC0tJDWJsKZ+D3JkRRf7PidROPjjioFWeB//Xd3Rvukd1vXvxbiAc5j7ZF5l/5lnR9QkU1yLmckDdp6ylRVSOSWuhplbggFEYqbLRZV+J3zsOiZrCuM/ABxDcC8XboKCIsfGcm4EEnD0rNUOaIOdOjXAaCvUQGTGj1Lge6ZX6EHgX6fxl8+6+c9I5wwQjvKQ+a/pCvZrSL1x/ZJj3IhRuq0Tw9/G9tPQNuxdmobomMVXNZOn039cO7lyFsxf7pjpO7BXrhksvNAo2QzxyzNAdrWN8xppFnB2OgGzaHn3LEP5BX5T4e9KQzoutfQMZKHAHhxCnshMJq9cVdeF4mFlxG3bC1oRwFFsydBPHwwYtLwhW74qbOW5G0dklp8tJxlRD5hIiMDKgFS/0vcmEoPH1WgW7KIUzB1YXD9OM9egToZhqWHCcaaRzEgZVPXFr0yb0o7somRMi0ps3XGa3vX/REXI+1skBQrTWDHCa42T1xTaUVseKy1NFFtiLHJ2Ug7BXnUOswG3GbN+8HfND49VNnVr1yKzbTHwJqhuJQkjgeR2IKsAGgto/N6W6pBSgZfmzOlpp2Z6fXK/oe9Npc/S15uxMqXqnQW9gSmIDwUuONkPwf8PW41+RNA6xZkoESkGmuiVTJfp04fBnLwVM5SVqrlHxqfkE6nb3P4uBMKEWOZFmePI9vqVK7aaAXFf9zpRTtXIddkWXbbmHYqfA3XGNmVMOgKQBtdH45U7fmAaO6Wob0PLbBNz67EZyHC0apwVcAPx7rh74bpgLiz2eKpDpKWLGZPKmUnjcqGPK0RVF7a6Gl8ZlZFX5t3uFjeDCEP4cR6bsappl4AudBa+RouDUEZyIuzAdwY8H+BW13O5lqvjlS1Zp9E8+/nd6AF0HNtX60IlwYzv2M2EAiKFpSk1GgNJ7L+e8Czt8iUr8RuZ1T+YuyBF0oDxlmH656xIz34INGszc8VH8t+37qw2Ld8GCfvBzvIIeQIn9pGVV/XreRf+RBycpxwJMED6AdEs85KIY8RkQA262lO33GH6ylssEvpoBvtKSuzAyF7aaId6byDhljGbou/Zd6GyUZ555ubjXtTsNUhNeme/8YZVdmnH6+hlsKTE7hNqAZN/S/9FSuRXlLuwl79f2TlN3KL6Kgmo22CR5XbLg2FXLDqv8auvU3n83aDYK+peT5MLa6JuhkSkLU1EhjLBQKrqImSQLnijRliSx26EeEql9ase6bU4mAkE4lpb7hq+R2wrqP1mQcl00OM3a+iZ1JEKOUeJa5tl0kPzJAUQ14xmG5ty8CTyN/w2VC6dUsnHH/Rueo/DVY5HitmRlfPVf2TPxCv4zvKrMVFqJHEY4md3WygJvJ5UIkiMoaGnR2vXectYTY8e/OgyDW+VhUzuk2ZXklUDfh8nQORlovB0dTlvUISKD+XJ2e2FH8LKH0SNRmK9zMPQ9NPcui8RSzo4B9boT66njJy+tbuQX+tHnQ/ZDS4GsBHxCNblsdKESI28mTRG0HKFPFJMq6Jyi7lu51QPBOar8ZE8FU7qSNkQ8sVnWfASqEYLfuDB0rLTJFOkG/esP/RTW/Ak4XYIVnNHtbxE6QUnGwmmjckcPXhREeqhFF9Qgwv9djK31bfQ4fqsg6rP9mMfs1EPXZhBVutaCQ7n+nsWmFc7vROyUOBADkUh4KvaU1nC5hWpvu0VVQoR65jZ8a5SdyOSxhQRgQtWwXF/065cC+8S+CryJsybZNIZ/uIGx/fvNGy7puouh+Lmnt9viSjcuWZ+omJhpEm9SIzK7lvFPhqIGF3PTHZOSFFwUyBZ3CvicFw3Hq+4V7BLm6P6YRoWENrPrzJ+U2LonC8Sl2ROUJS/qBfGWj+jhvf+jVasiar6dC7CmSkG1v1TjUFFIU6ENKJCRbc3QY32GwxXyiXC2cX45C03z1vu177ExKY8+L2ph0X5uwq8iXd4PBht0uP0+/t8N8NqRuSdS1Qq47ve4duX3ntgqYo2zDdEX+msIv0j5iPqHi8EXB6vhNGyIWlHg1CVxb14IgRu7sz4LTr+Ag6Hi9+JozRMADiIdg0pOHAnpGhqOeaNFRIcanxx3A6+YWQo/7TF516TjDpAdQcfhnljd2ln9+XaCB9mIghpeRSr5ItscMPn/zV0yTzIzNnFySfMxbyVBc6SPxxn7Og+7SfWnjU6S/jYHTI9LBmrGlbiyaItNgFxWBpCNtP9xJutYz5GkNeDvIPZot6p2A2J/0l+F9se+WN8O/YYJCAoVoyIgP+HDHi1Ih0yHAu2jN5GXfIHH5M4zys7tANKx+SBjQWEN7rR6PqUZ1aqVgpEaAwY06oggC9XWikGz1MKFNDXDSBcO0cn+SH1YPYeyr3oOllvrhG72ASCvOdl2nqtqp/M1pHb8YZ5nKZ8VpF3/Iev+BkEyFPX8AvMJjCHeh+KLEEdwDOZxCOyel8lwDV4mptYFr+HOzn075alKvYYPcvJfLCtlIzum/zp4V5HwSPSICrOq1lYU8GrNDSG5IO0kf2qJKXhTKDNFn0qWvIatgzLzGC0UNoRzJDHeRviXJUxE79xb+De/TuYvFSYr5kvGBicYBnosq72qaA5kHIzZljtLqjekcTnRWyTH9turGJhlKYBPizpV15Nve+nIfoly6vTf6t8Yj9taqWvYF/XeByfMA/Xs2ntvGvBSIgpcC+Xfkle3oc53iNQw955vukWPI6ErJwJq9a0yR8sxNKktptAXM4ZX00dyOHYUmvH+8r6kOAZ754E/yX4nDJR3oxKWDPNmvhP15fRJuNLk9KuxbTt04noSr06B1OqW04vEQ2WFXKRrU4ANEpUJW0p7Nn1ILZQ8bqkTV5QcqC0bad/xHuXQarmAmKzxlCuwRXOqeGS8Ce9BKZo3UT/WQgjNG/QlwiA9dHYAPL72o8eBGluZroJppganzABhDD9K///kxx27VazYkerqwGdwq3Kj1MzmzW1Fq6HVV8UYu2zoEp84OX6DzupkuwqOsTyawyUK1w4SbkeRyEBifOpShrsfv0XHW4L54CdiMDjzh+g8IJ7/VYnKYxeZ4Z/4nALQ+7VR1XvbLUA9YBragv2eTLVbqP+aO+PT2qI2tQfW8/BUqiTIBGgGtSpe/hjXUbQ4s7xeVFlKaI77Qth8it3/lVT4VU4WCdkm6wM3kvNfuZFqnKfRBYPXAKg1Q/vZonA7Uw1JvPA8wJD/2GvYHowS72ixJHIcqqKbGACwisYg+kWbOJAcDmnuwSmo8w94l+hAertEfUqb7BmxF84QXZILBNPtXwBJwrEDLr52+AcA2VIz2TXnFG43XYRopo+KZPEMeM8Xh2RPvKCLG769xWB/swbOJLC/+w0iSlcj3JoQ2B96Zu6KnjASbbNwhd30e7azVB3iNXNUpbhjJ7wc8wS+poaGp4aJjseDNhz5W/WyLyF2uDb6HCobWYQJKs/dHhZp1aGbsGWyfNN6zN2+5JdYTfhbQ3vKPyiTlNSM7Wli7nXDTC24qqKodzPEXqy61Oy3vCeuWvDpnVoJvitqqhD/b7HQqRI/7wTHZYVgB4I5FJmQ0pcxJThIo2Alfzgtp1do33/SfFVXSizeJHEl8qtvZqWiMjXN2Av2ZDL/WbUry9q8dUjQ3RxUuGLFatyG/b9EyNwyMVkMWEkBb2hI3q8dXLlIcmyCb8eF1Dnv7zf4letGymT9MBy3pizBLnnjxKjaPHsP+AHoO0sPi0ftNtwokkdfacVNdJ4wbBW71OxNvZoGBM8U95HXGw18QF7ywK95NYOgSBm1wbJgoaVOkjC+mVe1FSpD8HiRso/hET/ec0oWxn31lbWRt7J1NM4uJcOpjuZoFZ44gTs1oQJcOrPpzzxdtb8M6QNT0kKw5fuTur8VbcaDlxnBioMaYeWuocjETEIxmaQVgNh7Ao36XgAG+cFBb9eHY8SscG6Qy7siYMbF1jEL/XdpqLLlRWtt2x1y+ItDunkn6Z5B/JGCsTU5NdQ/q64W2oXeLxRvPYtoDGOuvah5w6eNY3moSCcCp+OMVVIgjzue+MxK4GQ2sm4Mcgzxn4itkL6m7M6QfbHsppkENAEC+iX0S8cmqV2f7wzm+Hs3UvXLZ6EtJMIdp3EGnK9F7PaGSvrGy87EEkyYS0gvjMjzfYkIsaX+VH/jaD/zQUmD4qcIZu+oTXNWjAEuhgcpTssWto7i/s5Cy2FjEO29Lw+rsYsB08qe6of347hKWIH1pIFkDoyizA1VKSCNu4FtNkrqoZhmC+1//9WASVKBruBCpTKW3RPgH5WU8nWLVvpXKQnvqMhsKb/EMh6g/m0JQvKULAgzcVUb6XwJ029g9yP5aXVOMID0BPrucPXHYSaIYY3EJLz98njX90MR6J9XFnGvznVyb/0ZqqOmFan2h4Brm3+9ahtWyR3QtrkO7xXqhVlQd4C1Ln5+qChdSmq66KP2oQUi+yZ+krLxXlWcyxjPfJwolwbvwojpZLBD62+k/Fo+USwfeknOx9tOHmzC7kWhvJend5pwAtGAKvZ2P1P8g02IUp4QaPoyHuPgzdezDTJ4eGJ8bTIL9q+A/DF79ga0YSWNN8/W0YUz/ZCYVnLutTnbfNYCGzM2XN2ligbdEei17Hv+Zm0Pk/cjTid4HTG2oXVfSCrTAH3mCR7e6AujCj7G/EBlq8zH3AK/kGRIBZOC2pE3BEtjDMotflzpT2W4THEp0K9qjVh0dGNekWcgbH49yleDzX4M2uLTvkmt8En2LhwSpF5M0Ehkx9z0KS1X9rG+crHJccWXv2CrlLqH6/9GKYd2LFabbsQGxXNelHk9g6Cvu1tOsUPW58WUqMRstXRRAbOAyMOr0KOPBZl3vKQic3dCdPKV1W0K03+6Y4ykmobEXX4qvzOINaIZvFqMXHwjlW1dx/B8bzkClchVoyjQ5aMXCSh5aSehSVymXKfgLn05qd/o08Xmza+lMq2jD646uxictrOPby9utQm5PCIqOaY+qo514zVUyHLJG02fe4XyvWIoxNO0DwT3SXzbZpPgOb/cef1/g0LwRIGv4yp8aYt7HCUzesnXQap/+s/RsbGoMspoa0GjZcNtrklGB65HggVEDpRLRz2hRj+L25QaQARx3/40uyMCuf8PtKIXFdX/q/4u1WAdVsp/PPO09XlgESrF0DWG26rTiW8Jdyfx/Sz1p0wq4Z6xCISpY7xffL1pX43IL+5c/kriMzK9ociOZFKB2qIcS7R9zDXKYPYIedAFTCT4/BvkYSl4KRb/lRptWxv+pz7H8AFairqGBqBW53JtGVtgUHEXzmDg7/Cogm/rmEMncIyZ68JI+M1UYcWaPqe6vjDRBjmyjiTCrtGYV+ossIyoRzxWAsQMptxMq1ARDaD21U427k0po5yWXBlLVr6IbnNLXpkS0uHRMBgxDUOVQSVsW5sbMOY/S9RR7RbfspHwPQObCNBcbrHZhxM2iYs9I0ATkUychBiNCZCGSkkwpp3uF8ELCb+/AI2MmbiFfGJqQZBow4IiCOlNk0aVnx8hUnhW9tWZfVO1za9uF7UezrpwL++GmSVlI6VLFzAyYwSuC7Px+auMWPm9ypXkEjL1CeH96fEFmkJr4ShjaCIVgdPBwWbRZ638MK/x28QdDLGUV/VNgGYmGaFcQp8Ek0XfzSTGjk9ZbxI2/ZV13M3Q9SThRfPfgevy1rY6zFxrlss5f2W7F0JH/yRbF8GMBUCeHQAQgksv7cDT9HvK6scVv94Vka0R2Us+n6W6lfgu/50IrDBWhYhkuqC4+1oiNk8U7z4ZNEOGcHCj+U37B9bhn+r+3OPILZkw0yDmsek5vCiAKFwLPl/iacsIa58xj0gvozR3cIRrnRLfjhNtS25TG+151t94r2ARv+ASOQogX6siPFgIsxFFvOYtklJ0G4CS0otz61fwSKdqbbclCsiSdzYiS6qgIFuO/eK275Av8kPY76npC4fN/gu3LXWhW6aV15M4XTvJAR3Qmjy5fmSAJDXtp4OkSMMdI0+CCpC7bFSQXJLKMTTm7ZC3Rbi7urLosckSs0brnxQWBhpCcHI01Yj7GTwpJf6uhlEEqXCKni3rtVcgQbjVHlyQkAjpgUxCujJIf+jqoSi+90GmXWMCIYais2XrAkYOjzl3xtWhXrsVkLoNyN/nPhc0ndOBNVRHUT+fHmaMFgnoveitmtA8Ibv1/ax3JBNJJUU6FRH5ZOKXkyf/lBcxbnBH62wbGYcDpEQUFJMA2iNoXZz5yU37t53l5/+g9Wv7sVL937IInP8cgZk5Isq+zdKv5HOp7K4tzSzFRptq37hxnB6biAavihGcYbdwBJzNEfjEmTTURDvClFOemQ2u9Dl+J0YDY1ctjyL0nSUnyaq0zxC+W/7wwETDrrsyrRFJTW6Ia3ekYi3O0mstxqGO2ujSBJHH2GoPQNlXpk6xqveqg3oHT5+Pm2b83sofktjqzt05oTELWjDk3PeLrCqYH9ccvo+/eauP8UJ29iXSjs0BchoTfL5EFa7WN1WjX3CF1R/p9k+cBtsgb9AWMzeijwUhGQC5F7I2nbKaKHSHU2zdLLi/ODw7A5kM2pQ4cTG/6deSA/fnFLzbzek8LoRwqcDsD/6GJx4RkcnQaohTZJl4pF5oYu4dzobWLaUBripoOtt5cyp4ofQbMYCkbRet2FAyKd78NlZYddOKsnKg0LuZ4NmrNmOJ7Q93SvRjHrZIXIWD40RO5h8ztQNwOJr8IY/SOBlyaaF17O/KGvHuoOrn+zLaFKZST9AzYABfz5bGCer1fWPsskA70tbR9c684dm4IhEmWA1mmK4FIrY5vqHdU+YY6Zs+GCDVUSxMACny526eMeoIhPBVT3Xn+tyjETc0jKz8zbBO6YAuIHtlTktNUJ6C/oqcQqSORJU+DNjxBPobyoQq0uEFmRFR4LMuENryP4Z5hfxV1MMpqPFu8eylI1QkavUbkQ4qetbEAiVnssZlayD6jItzcil5+gcvUSFqP1iwPGulvFoMMYojFh9p6pS2Yxkd2jaJECKvL63eMAmcqFfcnEXYki0Mw2jHyrxa8Ctnz6pR6Jth8aV/MAQ6jAuqz037Z3BI6DKoxVZniK/hpV44QM+04qq2Np1I4ivUXeu4wKP7Af6CRQ/DgDVjVQCjEHgjrqLff4y/PAEuh8pvVR8jtSU5Ba9M2nYqSiZyipbVI8eufdk9rpQN7otXNDjOdGVm/3WXxH/vyKLZOUQ90EqVfEkG2yoiBONBrl5592wwNfJrQar2Q1zleMR/SSVuStZPSjTddxK/K7Y5Le7t90LCqZ7GV7SEGSsCEomLXbHuOITWt3oTqAtgaWS9j79tjiqkxyDWXLxixAl+EnbipfIWi0a5UzhxnWgoV0/o0zfWmtXEFN2iIkMI+8bq4eVct60koCvg5mTb2WYUHGK0ihcI0EBxuQByRIBeDGNIAJpjO+gsjN0fmttsY8Y9CAnkv2s2pM41EkyqwgntH55VbQGMzyLx48qq+Lf8UgeiNWXNXopRAr3sf83+eo86CLGSfysC+3L0tCwvMti8Vc3bMCtnsrt9qDPOrd+20RAx1y8oU7vW74A4v5KYoejezxdiTbG5NXAIKjxK59MNHqZ8yvCKmSHry0QQszkOXPYJz/3yJGkd6hRmFCebMP7ltngvWBVTVfaqixcf9wTuv4CMIn4ePLrXVZD1+pLsHdU57zd/w0vSKK1ADeHYRhrs7GKb+PQRmFju9ZZaV2cdeUcY0/s43DCH7y0OE9y9bgs7cvXDyaTGcTG+bgR0X5OHRjMCPmEkz8N83Yy7DqeelH+i4S5eIuppbb/25W9krRW8EQH+G+x6l/dAuGSL4+w3E0TiYcdsz4CNOBO+L3Tdb7e0bRm/J8zf2T7c6EkvN1yp1w0LVnrGEglJZd1x+oX0ch/PpV4Y81aMH0iQkORHXcH+/a0avti/hIwwDTocn4+YrFG13eaqJbbY8Xa8BMSUbpfDrAhOFeV7zRuhlrOX1gB29GRbUMr+kUrw60kxUZPHbB7tkvu2DpOVz0fY1QY1Xs4mMhkFM163manzm9aCq6NcCdWky6u3abALW8xxLsKDjES1UdXbrLJhMtRGBL0k9Sal438O8ZjKlNr+lCXfK+K4UxtItwQAJfjczmULwbOwwWa/96LmxJsQzyhkIv5y6Beg0z15Y3k6NCfljCUviykKMsnKqhu7vLKTjnLtgcvH4XrruI00WvEInpBhIVeTFx1Grl5GfEfUogCkOD60GHEJ4uMbOF/rcpSIvBxKpbpWnerfcEWkRfDav+32U6DSeE8LscyiltCu5VXMoZ6Zz1PqP9z0AU9KYKMX0iPx6XhhXudjywR4609pkdw709CdJk0/EgcMrlLg9RXo541SdaM4ycGdQeag170nKr5+VkoQDOzPWH3HrlfTd3BvpJs1OayTXV6DVXbAjk21RibZqTShdia+sa56JYlTRZpw1tT3D1BG9mwRcnqm7aTOqsdQkHpcJNzknRTqsWyIGCrnD2Z/aTrO/G9nPFxsD638QFRwT7xBI8nX64/d6+ThSiGe912DB9dPBDl87Fxeej7fQQqq7eqj+Kr++cDevdIEvPcT3drT9B0Y0OZr5OYT/MJgzGWAW+oal2hpov3LECNUuFP22zRF2tkws6tSabLYwYkezpPR5Ex4ihfcQ6Cnd7hEnlqGc487bcPfOiXJ4kixGyKHy3VL3hkmsbHFGJkKmaCyyiStgDBLcWOZK+aZP1nSQCeOJQOwB4H9O/a8nUbKFeya/uuB75Rl7Kv0ArXcQ3yJF7E1Hn1u8AEtwvRU758tCZYmiiIysB7X3HmK0w6/HcxRf9S94UsqcQedDKfU+oI89Snb6roNhFDhjA5lTmTjeJP0D/aRgk+GWwTBGTRr6A0L14n6rbpY4Cghf+CmsWIVBlKEV/58uJuLVNcxMD4AIcjPVsD7g1K/qC+Ni7v/Y6snQL7ihtljxO0tgxd4oZY7Moh3cRsx7+E0ILgy7ClHfd5+HuWLfeCJOnxYbYGnIW9j5So8T9Iz/BXSagPbvy1gq6oIikv5Se4RJckICQWHwKYBkSLiHqmHF3Ma07yj2GndW9gYXizZhudzeELPAZ+EEQxr2vUkYeUyelsHo4Y/Cm9vwuFx8LRIuI65S9sVRlU1VL9QnD+Qx4sKM2MW2apJjAzBrZ7LrhBvtbZT0dohXzC2u2XZE73tmQP2YeYCunrkPN80d0ylNw92h2IDblkfCWe91aRSYis1aWuKb0aRS47mFryMnE1Sxx/nfMHSt6WCNUvRKC5uBnldtiiMDLBIJPMVlQkhQtLdfSICybWSaudHVDm7NFaHWrSvQimj1VH7DOXBO31Xd6Rbi6YnlURK4AJRqAJj9nFEnvmnQJeweJCxKqaWdrCYHo0R62OoAN/YgTbFc6cL10MAATMGC5LtEWbOMogk/WwhsR2CnJaNn++YnhgInHFuQkTP3tBlxStK1xMYVa0db+XQHDYfJW+SYuBdMlRY/nFIU0QGWZE25iAF/owBuER4LFyDXHBu5+19l8stlX8qNB0LkSqvvJG5ru8QIeaM2jY4Plj2V3nxJxjCe34hg3fpY1U1RiLvhPFL9v2a2BGK6tuXwXvRM51V50LgGgf7PaMHtWsLG7Ez1fBn2dG9AcLBl01c9PYVoMqKgOy3OqyxwuG4RyA83nh+2ffCmjnXrJnueIzRLxe4CWTJ/nD86nDZN6g85zqOvMT1DxJGgToSpPKiMhSj4XQUq3DS478z77Rnr312+5tUeRr10a4yc9AaL8kacfMf1XqPwp8vtMUt3gwBMBXQkMOzl1PC3Xl0IIRSA09zo5gXm/BJuqylAClsUYbqPzd5BthrrM5w69PNsriaKy7/cbtEiYA2ociLp68844c2VClaDhqK2v6k3C7lIe9jSOTdtcJmvOztaW8OCdp+h8CTQDbndphIgIv4eSQYd3pfIvxgdrK95bIB+rRx+SxDFIoZhphxAIQcMbqY8K2GPEz/VwjtO2U9Sn3OnCwsN34tsy98bjuHsthicS4ezgmUVP9U7YGZGr5EiQkI3gVdDRyQuDYiLxB4eMz+hNfHGr79D24JpUZNGzLGH4wHKoIh2rkpFpQQFefX3MFTHlNaPq4nRQwsRgGLw1dI11j6Xi5ur7hhXE9xir2MyOzZcQh3UFRS7OLxrpZ2m3Ug0/EwkGwxr/0MudBoNS9Vba6q8PgUIRuQ3nNPo6E52uyexVUpA5K0y3tvft2xqxjTx28HUF/tKRmv51Ki+Ln1aZuNjjQC+6inUTXH8h+LrDY3RvSeZQ1abVATEWr6+CNxMeLmczStrReatVCOC4JZKjsrXxQEogceUZ4l0Zh3XfSlBACGGwduNmo1eLaaAo0HJcohGHFvW1x7VrL+LGXRr4bVvMxSKqFOYCOmLUyiZaXEf8igobItRuKiDLx9JP583tdUbUh0Nqc06CJor6yvciliClGcYBHtGqnxhP1tw879QCnO8cD5hxzkP5Z/U+9769JLb7t9VRrsS+f0B1G7spVcrSlvvp2A1t37wZ7qapydGVhP/twHbUAAOsBZJun7b4rUWencpUzcP4Ch/QkyqB2+K5W9Ne2kBL8Fyjk9L7+lykVZgdwrTjNxiZg859sEmzCTu+WyalNN4gl26wStOAwbN+5r/oOYST2ifWilYMNiQkLSDLawBSWvA9V0tooDS/uZ854AWolsSVUrCXwSlPpfI+lM895kdeo6HGKYqwJ0QruVODtCImnxMfab9lPmTCPF6BfAutKS0TsjVnZNryvJXynX+Jn4Nn/6x+KGcQnnOhalbsmfos+e2Lzn8FaEwqUuki2XQ1Y2/dg/qiYk8gLmYyo+9Tx9PI9FDDBnvnuAZKiSa94TYEwLVzM7IPvX49boA+wL3oO8FC3312J/5SqeqZRaquZJZZi+de38SGJ3ikjM3lDIkU4A50WI5ZBwG4U7bN3D8bJR39S49aMAtGMwApnzzv18nQc9FkQuXrkQMowoSzSPlzHtn9WKac1mmientfHAjWOLwMyqbvWbWL7zUXefHYVxbscxyKhoUYsDluaYiynCmi1ZM+jDdGges6LISmtpdtfrRz4Wshe4Rc7k4xiP9FSynevgoK32Q6oAd5gu79ypMfRfUwcCAOVrTSOMIO1UIEydZFpnxKKy2InKcrXW5bMlMGOP2wLM2voWjrjvJYaoL3Md950EwE5+XoAFu5gH5MpdgQR2pMNBUguxeuEdnbOL4h2uK+BU4JA3cPtdtY9qqhK8HdBmnmsFJ3CXHnDAxIEAi2NI7E22g87NYhXXgEdxq/STVFx/HJYcQnqxNgjwKnOjP7pkw/70M7j0/34FlUqMTT9AFa6nWHwh6guMnrKalhbgunrMsngG+Vm+tc7K7Lj8Kn5tFFXW58e/13IfhXoeBEAFdXz1YPJidX1p2HT0r0VMGkcHUkWT+1y7CxR5G7GYY6zCxgO6M+z0Z9qBvnKPaIJaA2+lMOVkV2TR/4pCVYwvIshieH17BG941x1epNS37UkmpfbrlcpTvN6E63GjiIGD1HXJd4IIpCGoFwCyoDsdM6iDg7k7qxNFMtY05Hksyai6rRP+x+3w7oKYNQzarnDTOwK+AszFnHP3G1Pm/p2eL/bN2An5vzNU9DiS3660JUKCxtlHJC67c7q32KC3ug7k+6wuv2eIV6iAy+avjYqzqAjM4Hh9+jlnUY3yWe6B5QCsAXpiO1ZXpNQli9EUUvRknBFmaz7yEAfhz2i0DzOSy7Fhu+Pp5mSnCWyLrEn2pyG2/ZpR8CJMw+DeKWUCAlsQCKBleCL8TmarJNySK0Laser8PYXftbqaNmwAiptHSnTIItp4AFxKLAAA+RJgE+yIejoJemPFNaH4dlGP1NXgW3AAz92M/+QJhJ9pahLXgsPujRV4LvX8lcwNMUhUnMWiwC3x2Vlhvc9Qd+qKE8libUNfnLv+U3Je280ZUa/YsTsXlyvgUPLbiJsgLGIYS8v7ZIaWHp8ie946gJw5C3K6IAwEfdOZKDO0O/YbHZDrr+Kccc3F/4vEmWoEpaIwAAAAA==",
    bot_cryo:
      "data:image/webp;base64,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",
    bot_tesla:
      "data:image/webp;base64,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",
    bot_dj:
      "data:image/webp;base64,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",
    enemy_bug:
      "data:image/webp;base64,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",
    enemy_spam:
      "data:image/webp;base64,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",
    enemy_crab:
      "data:image/webp;base64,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",
    enemy_trojan:
      "data:image/webp;base64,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",
    enemy_sprint:
      "data:image/webp;base64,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",
    enemy_hacker:
      "data:image/webp;base64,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",
    enemy_swarm:
      "data:image/webp;base64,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",
  },
  Jt = new Map();
function ke(a) {
  let e = Jt.get(a);
  return (
    e ||
      ((e = new Image()),
      (e.decoding = "async"),
      (e.src = dt[a]),
      Jt.set(a, e)),
    e
  );
}
Object.keys(dt).forEach((a) => {
  ke(a);
});
const st = {
    energy: "bot_energy",
    crystal: "bot_crystal",
    pulse: "bot_pulse",
    sniper: "bot_sniper",
    boxer: "bot_boxer",
    saw: "bot_saw",
    firewall: "bot_firewall",
    cryo: "bot_cryo",
    tesla: "bot_tesla",
    dj: "bot_dj",
  },
  ca = {
    bug: "enemy_bug",
    minibug: "enemy_bug",
    spam: "enemy_spam",
    miner: "enemy_crab",
    boss: "enemy_trojan",
    sprinter: "enemy_sprint",
    hacker: "enemy_hacker",
    swarm: "enemy_swarm",
  };
function ua() {
  return ke("arena_bg");
}
function As(a) {
  return ke(st[a]);
}
function Le(a) {
  const pair = at(a);
  const key = st[a] || (pair && st[pair[0]]) || "bot_pulse";
  return dt[key] || "";
}
function at(a) {
  const e = x[a];
  return e?.parents ? [e.parents[0], e.parents[1]] : null;
}
function ks(a) {
  const e = at(a);
  return ke(e ? st[e[0]] : (st[a] ?? "bot_pulse"));
}
function nt(a) {
  return ke(ca[a] ?? "enemy_bug");
}
function ue(a) {
  return a.complete && a.naturalWidth > 0;
}
function ha() {
  const a = Object.keys(dt).map((e) => ke(e));
  return Promise.all(
    a.map((e) =>
      e.complete
        ? Promise.resolve()
        : new Promise((t) => {
            (e.addEventListener("load", () => t(), { once: !0 }),
              e.addEventListener("error", () => t(), { once: !0 }));
          }),
    ),
  ).then(() => {});
}
const pa = (a = Et()) => (a === "en" ? 1 : a === "tr" ? 2 : 0),
  ve = (a) => a[pa()],
  fa = {
    map: ["Карта уровней", "Level map", "Bölüm haritası"],
    level: ["Уровень", "Level", "Bölüm"],
    waves: ["Волны", "Waves", "Dalgalar"],
    bosses: ["Боссы", "Bosses", "Bosslar"],
    finalWave: [
      "выходят в разное время, не все сразу",
      "arrive at different times, not all at once",
      "aynı anda değil, farklı zamanlarda gelir",
    ],
    bossWhen: ["Волна", "Wave", "Dalga"],
    play: ["Играть", "Play", "Oyna"],
    replay: ["Пройти снова", "Replay", "Tekrar oyna"],
    locked: ["Закрыто", "Locked", "Kilitli"],
    lockedHint: [
      "Пройди предыдущий уровень, чтобы открыть этот.",
      "Beat the previous level to unlock this one.",
      "Bu bölümü açmak için önceki bölümü geç.",
    ],
    completed: ["Пройдено", "Completed", "Tamamlandı"],
    current: ["Текущий уровень", "Current level", "Mevcut bölüm"],
    hint: [
      "Наведи курсор на уровень или нажми на него, чтобы увидеть боссов. Перетаскивай карту, чтобы двигаться дальше.",
      "Hover over or tap a level to see its bosses. Drag the map to explore further.",
      "Bossları görmek için bir bölümün üzerine gel veya dokun. İlerlemek için haritayı sürükle.",
    ],
    reward: [
      "Награда за первое прохождение",
      "First clear reward",
      "İlk geçiş ödülü",
    ],
    replayReward: ["Награда за повтор", "Replay reward", "Tekrar ödülü"],
    back: ["К карте", "To map", "Haritaya dön"],
    unlocked: ["открыт", "unlocked", "açıldı"],
    returning: [
      "Возвращение на карту…",
      "Returning to the map…",
      "Haritaya dönülüyor…",
    ],
    cleared: ["Пройдено", "Cleared", "Geçilen"],
    nextLevel: ["Следующий уровень", "Next level", "Sonraki bölüm"],
    nextHook: [
      "Дальше уровень {n}: боссов {b}, они выходят в разное время.",
      "Next is level {n}: {b} bosses, arriving at different times.",
      "Sırada bölüm {n}: {b} boss, farklı zamanlarda gelir.",
    ],
    lost: [
      "Улучши башни и попробуй снова.",
      "Upgrade your towers and try again.",
      "Kulelerini geliştir ve tekrar dene.",
    ],
    earlier: ["Назад", "Back", "Geri"],
    later: ["Вперёд", "Forward", "İleri"],
    basic: ["Без особых способностей", "No special traits", "Özel yetenek yok"],
    hp: ["Здоровье", "Health", "Can"],
    language: ["Язык", "Language", "Dil"],
    stars: ["Звёзды", "Stars", "Yıldızlar"],
    endlessUp: [
      "Улучшения не имеют предела. Каждые 5 уровней одного улучшения дают дополнительный бонус.",
      "Upgrades have no limit. Every 5 upgrade levels grant an extra bonus.",
      "Geliştirmelerin sınırı yok. Her 5 geliştirme seviyesinde ek bonus kazanırsın.",
    ],
    milestone: ["Бонус на уровне", "Bonus at level", "Bonus seviyesi"],
    milestones: ["Бонусы", "Milestones", "Bonuslar"],
    help: [
      "Выбирай уровни на карте и проходи их по порядку. Каждый уровень состоит из нескольких волн и заканчивается битвой с боссами.",
      "Choose levels on the map and play them in order. Each level has several waves and ends with a boss fight.",
      "Haritadan bölümleri seç ve sırayla oyna. Her bölüm birkaç dalgadan oluşur ve boss savaşıyla biter.",
    ],
    sector: ["Сектор", "Sector", "Sektör"],
    freeze: ["Башня заморожена!", "Tower frozen!", "Kule donduruldu!"],
    total: ["Кристаллы", "Crystals", "Kristaller"],
  };
function w(a) {
  return ve(fa[a]);
}
const Ee = {
    speed: {
      name: ["Скорость", "Speed", "Hız"],
      desc: [
        "Двигается на 45% быстрее",
        "Moves 45% faster",
        "%45 daha hızlı hareket eder",
      ],
      icon: "»",
    },
    armor: {
      name: ["Броня", "Armor", "Zırh"],
      desc: [
        "Получает на 30% меньше урона",
        "Takes 30% less damage",
        "%30 daha az hasar alır",
      ],
      icon: "◆",
    },
    shield: {
      name: ["Щит", "Shield", "Kalkan"],
      desc: [
        "Энергощит поглощает урон",
        "Energy shield absorbs damage",
        "Enerji kalkanı hasarı emer",
      ],
      icon: "◈",
    },
    summons: {
      name: ["Призыв", "Summons", "Çağırma"],
      desc: [
        "Периодически призывает мини-вирусы",
        "Periodically summons mini viruses",
        "Düzenli olarak mini virüsler çağırır",
      ],
      icon: "+",
    },
    ranged: {
      name: ["Дальняя атака", "Ranged", "Menzilli"],
      desc: [
        "Стреляет по башням на своей линии",
        "Shoots towers in its lane",
        "Kendi hattındaki kulelere ateş eder",
      ],
      icon: "➶",
    },
    split: {
      name: ["Деление", "Split", "Bölünme"],
      desc: [
        "При гибели распадается на три вируса",
        "Splits into three viruses when defeated",
        "Yenilince üç virüse bölünür",
      ],
      icon: "⁂",
    },
    regen: {
      name: ["Регенерация", "Regeneration", "Yenilenme"],
      desc: [
        "Восстанавливает здоровье со временем",
        "Restores health over time",
        "Zamanla canını yeniler",
      ],
      icon: "✚",
    },
    freeze: {
      name: ["Заморозка", "Freeze", "Dondurma"],
      desc: [
        "Временно замораживает башню",
        "Temporarily freezes a tower",
        "Bir kuleyi geçici olarak dondurur",
      ],
      icon: "❄",
    },
    enrage: {
      name: ["Ярость", "Enrage", "Öfke"],
      desc: [
        "Ускоряется при здоровье ниже 50%",
        "Speeds up below 50% health",
        "Canı %50'nin altına düşünce hızlanır",
      ],
      icon: "✦",
    },
    drain: {
      name: ["Похититель", "Energy drain", "Enerji emme"],
      desc: [
        "Периодически крадёт энергию, но не ниже 150",
        "Periodically steals energy, but not below 150",
        "Düzenli olarak enerji çalar, ama 150'nin altına indirmez",
      ],
      icon: "⚡",
    },
  },
  ma = Object.keys(Ee),
  kt = [
    {
      sprite: "boss",
      name: ["Троян-колосс", "Trojan Colossus", "Truva Devi"],
      hp: 1,
      speed: 12,
      size: 1.05,
    },
    {
      sprite: "bug",
      name: ["Червь-мутант", "Mutant Worm", "Mutant Solucan"],
      hp: 0.92,
      speed: 14,
      size: 1.5,
    },
    {
      sprite: "spam",
      name: ["Спам-владыка", "Spam Overlord", "Spam Hükümdarı"],
      hp: 1.05,
      speed: 12,
      size: 1.55,
    },
    {
      sprite: "miner",
      name: ["Краб-бастион", "Crab Bastion", "Yengeç Kalesi"],
      hp: 1.2,
      speed: 5.25,
      size: 1.65,
      rangedCdMul: 2,
    },
    {
      sprite: "sprinter",
      name: ["Импульс-гонщик", "Pulse Racer", "Darbe Yarışçısı"],
      hp: 0.85,
      speed: 16,
      size: 1.45,
    },
    {
      sprite: "hacker",
      name: ["Фантом-хакер", "Phantom Hacker", "Hayalet Hacker"],
      hp: 0.95,
      speed: 13,
      size: 1.5,
    },
    {
      sprite: "swarm",
      name: ["Матка роя", "Swarm Matriarch", "Sürü Ana"],
      hp: 1.1,
      speed: 11.5,
      size: 1.6,
    },
    {
      sprite: "miner",
      name: ["Бронепоезд", "Armor Train", "Zırhlı Tren"],
      hp: 1.35,
      speed: 9.5,
      size: 1.72,
      prefer: ["armor", "shield"],
    },
    {
      sprite: "hacker",
      name: ["Нулевой вирус", "Null Virus", "Sıfır Virüs"],
      hp: 1.02,
      speed: 13.5,
      size: 1.52,
      prefer: ["drain", "freeze"],
    },
    {
      sprite: "swarm",
      name: ["Рой-тиран", "Swarm Tyrant", "Sürü Tiranı"],
      hp: 1.18,
      speed: 12,
      size: 1.68,
      prefer: ["summons", "split"],
    },
    {
      sprite: "sprinter",
      name: ["Шип-бегун", "Spike Runner", "Diken Koşucu"],
      hp: 0.9,
      speed: 17.5,
      size: 1.48,
      prefer: ["speed", "enrage"],
    },
    {
      sprite: "spam",
      name: ["Бастион-щит", "Shield Bastion", "Kalkan Burcu"],
      hp: 1.22,
      speed: 10,
      size: 1.7,
      prefer: ["shield", "armor"],
    },
    {
      sprite: "bug",
      name: ["Реген-колосс", "Regen Colossus", "Yenilenme Devi"],
      hp: 1.28,
      speed: 11,
      size: 1.74,
      prefer: ["regen", "armor"],
    },
    {
      sprite: "boss",
      name: ["Шторм-троян", "Storm Trojan", "Fırtına Truva"],
      hp: 1.12,
      speed: 12.5,
      size: 1.2,
      prefer: ["ranged", "freeze"],
    },
    {
      sprite: "boss",
      name: ["Пожиратель ядер", "Core Eater", "Çekirdek Yiyen"],
      hp: 1.16,
      speed: 12.2,
      size: 1.22,
      prefer: ["drain", "enrage"],
    },
  ];
function ws(a) {
  let e = a >>> 0;
  return () => {
    e = (e + 1831565813) >>> 0;
    let t = e;
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Ps(a, e = 0) {
  let t = Math.imul(a ^ 2654435769, 2246822507) ^ Math.imul(e + 1, 3266489909);
  return (
    (t ^= t >>> 13),
    (t = Math.imul(t, 668265263)),
    (t ^ (t >>> 16)) >>> 0
  );
}
function ba(a, e, t) {
  a = ((a % 360) + 360) % 360;
  const s = e * Math.min(t, 1 - t),
    n = (i) => {
      const r = (i + a / 30) % 12,
        o = t - s * Math.max(-1, Math.min(r - 3, Math.min(9 - r, 1)));
      return Math.round(o * 255)
        .toString(16)
        .padStart(2, "0");
    };
  return "#" + n(0) + n(8) + n(4);
}
const ya = [
    "Зо",
    "Ве",
    "Кра",
    "Ми",
    "То",
    "Ни",
    "Рак",
    "Лу",
    "Зе",
    "Фа",
    "Дро",
    "Ки",
    "Ша",
    "Бо",
    "Три",
    "Не",
  ],
  va = [
    "Zo",
    "Ve",
    "Kra",
    "Mi",
    "To",
    "Ni",
    "Rak",
    "Lu",
    "Ze",
    "Fa",
    "Dro",
    "Ki",
    "Sha",
    "Bo",
    "Tri",
    "Ne",
  ];
function ga(a) {
  let e = 3,
    t = 4096;
  for (; a >= t;) ((a -= t), (e += 1), (t *= 16));
  let s = a;
  e <= 4 && (s = (a * 251 + 37) % t);
  const n = [];
  for (let i = 0; i < e; i++) (n.push(s % 16), (s = Math.floor(s / 16)));
  return n;
}
function waveCount(a) {
  const e = Math.max(1, Math.floor(a || 1));
  return e <= 2 ? 3 : e <= 6 ? 4 : e <= 14 ? 5 : Math.min(12, 5 + Math.floor((e - 14) / 4));
}
function bossCount(a) {
  const e = Math.max(1, Math.floor(a || 1));
  if (e <= 2) return 1;
  if (e <= 4) return 2;
  if (e <= 8) return 3;
  if (e <= 40) return 3 + Math.floor((e - 8) / 2);
  return 19 + Math.floor((e - 40) / 4);
}
function expectedProgress(a) {
  const e = Math.max(1, Math.floor(a || 1));
  let t = 2;
  for (let s = 1; s < e; s++) {
    const n = waveCount(s);
    t += n * wt(s, !1) + 12 + Math.floor(s * 2.2);
  }
  const s = {
      damage: 0,
      fireRate: 0,
      fusion: 0,
      unitHp: 0,
      coreHp: 0,
      startEnergy: 0,
      crit: 0,
      range: 0,
    },
    n = ["damage", "fireRate", "fusion", "unitHp", "startEnergy", "coreHp", "crit", "range"];
  let i = Math.floor(t * 0.78);
  for (;;) {
    let r = null,
      o = 1 / 0;
    for (let l = 0; l < n.length; l++) {
      const d = n[l],
        h = gs(d, s[d]),
        m = h * (1 + l * 0.18) + s[d] * 6;
      h <= i && m < o && ((r = d), (o = m));
    }
    if (!r) break;
    ((i -= gs(r, s[r])), (s[r] += 1));
  }
  const r = e <= 1 ? 1 : e === 2 ? 2 : Math.min(7, 2 + Math.floor((e - 1) / 2)),
    o = 1 + s.damage * 0.07 + Math.floor(s.damage / 5) * 0.15,
    l = 1 + s.fireRate * 0.05 + Math.floor(s.fireRate / 5) * 0.1,
    d = 1 + s.fusion * 0.1 + Math.floor(s.fusion / 5) * 0.15,
    h = 1 + 0.007 * (e - 1),
    m = e <= 2 ? 2.3 : e < 7 ? 3.3 : 4.3,
    v =
      (22 / 0.72) *
      o *
      l *
      d *
      (1 + 0.05 * r) *
      (1 + 0.08 * Math.max(0, r - 1)) *
      h *
      m,
    k =
      220 *
      (1 + s.unitHp * 0.1 + Math.floor(s.unitHp / 5) * 0.15) *
      (1 + Math.max(0, r - 1) * 0.05);
  return { crystals: t, upgrades: s, tier: r, dps: v, unitHp: k };
}
const Ve = new Map();
function Ie(a) {
  const e = Math.max(1, Math.floor(a || 1)),
    t = Ve.get(e);
  if (t) return t;
  const s = ws(Ps(e)),
    n = waveCount(e),
    g = expectedProgress(e),
    i =
      e <= 2
        ? 1 + 0.16 * (e - 1)
        : Math.max(1.25, (g.dps / expectedProgress(1).dps) * 0.48),
    r =
      e === 1
        ? 1
        : e === 2
          ? 1.1
          : Math.min(3.2, 1.08 + 0.028 * (e - 2) + 0.22 * (g.unitHp / 220 - 1));
  const o = bossCount(e);
  const l = [],
    d = [0, 1, 2, 3, 4];
  for (let m = d.length - 1; m > 0; m--) {
    const v = Math.floor(s() * (m + 1));
    [d[m], d[v]] = [d[v], d[m]];
  }
  for (let m = 0; m < o; m++) {
    const v = e === 1 ? 0 : (e * 3 + m * 5) % kt.length,
      k = kt[v];
    let L =
      e === 1 ? 0 : e <= 2 ? 1 : e <= 6 ? 2 : e <= 16 ? 3 : 4;
    e > 6 && m > 0 && s() < 0.35 && (L -= 1);
    const C = [...ma],
      G = [];
    for (const pref of k.prefer || [])
      if (G.length < L && C.includes(pref)) {
        G.push(pref);
        C.splice(C.indexOf(pref), 1);
      }
    for (let Y = G.length; Y < L && C.length; Y++)
      G.push(C.splice(Math.floor(s() * C.length), 1)[0]);
    const heavy = ["armor", "shield", "regen", "ranged"];
    if (heavy.every((trait) => G.includes(trait))) {
      const drop = G.indexOf("regen");
      drop >= 0 && G.splice(drop, 1);
    }
    const pack = o <= 1 ? 1 : Math.min(3.5, 1.12 + Math.log2(o) * 0.46),
      pressure = o <= 1 ? 1 : Math.max(0.38, 1.08 / Math.sqrt(o)),
      Y = e === 1 ? 12 : e === 2 ? 15 : e % 5 === 0 ? 19 : e < 6 ? 16 : 18,
      j = e >= 5 && e % 5 === 0 && m === o - 1,
      F = Math.max(e === 1 ? 820 : 360, (g.dps * Y * pack * (j ? 1.28 : 1)) / o),
      firstWave = o === 1 ? n : 2,
      wave =
        o === 1 || m === o - 1
          ? n
          : Math.min(n, firstWave + Math.floor((m * Math.max(1, n - firstWave)) / Math.max(1, o - 1)));
    l.push({
      key: e + "-" + m,
      sprite: k.sprite,
      archetype: v,
      traits: G,
      color: ba(e * 137.508 + m * 113 + s() * 40, 0.9, 0.6),
      size: Math.round(k.size * (0.92 + s() * 0.2) * 100) / 100,
      hp: Math.round(F * k.hp),
      speed: k.speed * (j ? 0.86 : 1) * (e <= 2 ? 0.96 : 1),
      lane: e === 1 ? 2 : d[m % d.length],
      wave,
      spawnAt: 4,
      syllables: ga((e - 1) * 3 + m),
      super: j,
      threat:
        (e === 1 ? 0.92 : e === 2 ? 1.08 : Math.min(1.72, 1.12 + 0.016 * (e - 2))) * pressure,
      shotDamage: Math.round((e <= 2 ? 16 : 20) * (e === 1 ? 0.85 : 1) * pressure),
      shotCd:
        (e <= 2 ? 3.2 : Math.max(1.9, 2.8 - e * 0.012)) * (k.rangedCdMul || 1),
      abilityCd: e <= 2 ? 7.2 : Math.max(4.8, 6.8 - e * 0.02),
      regen: e <= 2 ? 0.004 : Math.min(0.01, 0.005 + e * 0.00006),
      drain: Math.max(6, Math.round((e <= 2 ? 12 : Math.min(36, 16 + e)) * pressure)),
      expectedTier: g.tier,
    });
  }
  const slot = {};
  for (const boss of l) {
    const nSlot = slot[boss.wave] || 0;
    const gap = o <= 4 ? 4.4 : Math.max(2.4, 5.2 - Math.log2(o) * 0.35);
    ((boss.spawnAt = (e === 1 ? 4 : 3.2) + nSlot * gap), (slot[boss.wave] = nSlot + 1));
  }
  const h = {
    level: e,
    waves: n,
    bosses: l,
    hpScale: i,
    dmgScale: r,
    firstReward: 12 + Math.floor(e * 2.2),
    midBoss: null,
  };
  return (Ve.size > 300 && Ve.clear(), Ve.set(e, h), h);
}
function Ss(a) {
  const e = Et() === "ru" ? ya : va;
  return (
    a.syllables.map((s, n) => (n === 0 ? e[s] : e[s].toLowerCase())).join("") +
    " · " +
    ve(kt[a.archetype].name)
  );
}
function Aa(a, e, t, s) {
  const n = Ie(a);
  let i;
  if (a === 1 && e <= 2) i = s(e, t);
  else {
    const r = ws(Ps(a, e + 10)),
      o = e === n.waves;
    let l = 4 + e + Math.min(20, Math.floor((a - 1) * (a <= 2 ? 0.8 : 1.65)));
    (e === 1 && (l = Math.max(3, l - 2)),
      o && (l = Math.max(3, Math.ceil(l * 0.6))),
      a === 1 && (l = 5),
      a === 2 && (l = Math.max(l, 6)));
    const d = ["bug", "bug", "bug"];
    ((a >= 2 || e >= 2) && d.push("sprinter", "spam"),
      a >= 3 && d.push("hacker"),
      a >= 4 && d.push("miner", "swarm"));
    const h = a === 1 ? 12 : 14 + Math.min(8, a * 0.3);
    i = [];
    for (let m = 0; m < l; m++) {
      const v = d[Math.floor(r() * d.length)],
        k = a === 1 ? 1 + (m % 3) : Math.floor(r() * 5);
      i.push({ t: (e === 1 ? 4 : 1.5) + (m / l) * h, lane: k, id: v });
    }
  }
  return (
    n.bosses.forEach((r, o) => {
      (r.wave || n.waves) === e &&
        i.push({
          t: r.spawnAt || (a === 1 ? 4 : 5),
          lane: r.lane,
          id: "boss",
          boss: o,
        });
    }),
    i.sort((r, o) => r.t - o.t)
  );
}
function wt(a, e) {
  return e ? 1 : 2 + Math.floor(Math.sqrt(a - 1) / 2);
}
const ka = [
    "damage",
    "fireRate",
    "range",
    "energySpeed",
    "coreHp",
    "crit",
    "slow",
    "fusion",
    "startEnergy",
    "unitHp",
  ],
  Kt = {
    damage: { name: ["Урон башен", "Tower damage", "Kule hasarı"], icon: "💥" },
    fireRate: {
      name: ["Скорость атаки", "Fire rate", "Atış hızı"],
      icon: "⚡",
    },
    range: { name: ["Дальность", "Range", "Menzil"], icon: "🎯" },
    energySpeed: {
      name: ["Доход энергии", "Energy income", "Enerji geliri"],
      icon: "🔋",
    },
    coreHp: { name: ["HP ядра", "Core HP", "Çekirdek HP"], icon: "❤️" },
    crit: {
      name: ["Критический удар", "Critical hits", "Kritik vuruş"],
      icon: "✨",
    },
    slow: {
      name: ["Сила замедления", "Slow strength", "Yavaşlatma gücü"],
      icon: "❄️",
    },
    fusion: {
      name: ["Сила гибридов", "Fusion bonus", "Birleşme bonusu"],
      icon: "🧬",
    },
    startEnergy: {
      name: ["Стартовая энергия", "Starting energy", "Başlangıç enerjisi"],
      icon: "🔌",
    },
    unitHp: {
      name: ["Прочность башен", "Tower durability", "Kule dayanıklılığı"],
      icon: "🛡️",
    },
  };
function wa(a, e) {
  return Math.max(0, a[e] ?? 0);
}
function Pt(a) {
  return Math.floor(a / 5);
}
function Hs(a) {
  const e = (s) => wa(a, s),
    t = (s) => Pt(e(s));
  return {
    damage: 1 + e("damage") * 0.07 + t("damage") * 0.15,
    fireRate: 1 + e("fireRate") * 0.05 + t("fireRate") * 0.1,
    range: 1 + e("range") * 0.08 + t("range") * 0.1,
    energy: 1 + e("energySpeed") * 0.06 + t("energySpeed") * 0.1,
    core: e("coreHp") * 100 + t("coreHp") * 150,
    crit: 0.05 + Math.min(0.7, e("crit") * 0.03),
    critDamage: 2 + Math.max(0, e("crit") * 0.03 - 0.7) * 2 + t("crit") * 0.25,
    slow: 1 + e("slow") * 0.12 + t("slow") * 0.2,
    fusion: 1 + e("fusion") * 0.1 + t("fusion") * 0.15,
    startEnergy: e("startEnergy") * 25 + t("startEnergy") * 50,
    unitHp: 1 + e("unitHp") * 0.1 + t("unitHp") * 0.15,
  };
}
function Pa(a) {
  return { name: ve(Kt[a].name), icon: Kt[a].icon };
}
function $t(a, e) {
  const t = Hs({ [a]: e }),
    s = (n) => "+" + Math.round((n - 1) * 100) + "%";
  switch (a) {
    case "damage":
      return s(t.damage);
    case "fireRate":
      return s(t.fireRate);
    case "range":
      return s(t.range);
    case "energySpeed":
      return s(t.energy);
    case "coreHp":
      return "+" + t.core + " HP";
    case "crit":
      return Math.round(t.crit * 100) + "% · ×" + t.critDamage.toFixed(2);
    case "slow":
      return s(t.slow);
    case "fusion":
      return s(t.fusion);
    case "startEnergy":
      return "+" + t.startEnergy + " ⚡";
    case "unitHp":
      return s(t.unitHp);
  }
}
const CARD_TYPES = [
  { id: "critChance", free: 0.01, boost: 0.05, kind: "pct" },
  { id: "turretDamage", free: 0.02, boost: 0.1, kind: "pct" },
  { id: "fireRate", free: 0.01, boost: 0.05, kind: "pct" },
  { id: "coreHp", free: 20, boost: 100, kind: "hp" },
  { id: "startEnergy", free: 10, boost: 50, kind: "energy" },
  { id: "fusion", free: 0.02, boost: 0.1, kind: "pct" },
  { id: "range", free: 0.02, boost: 0.1, kind: "pct" },
  { id: "slow", free: 0.02, boost: 0.1, kind: "pct" },
  { id: "unitHp", free: 0.02, boost: 0.1, kind: "pct" },
  { id: "energySpeed", free: 0.02, boost: 0.1, kind: "pct" },
];
function cardById(a) {
  return CARD_TYPES.find((e) => e.id === a) || CARD_TYPES[0];
}
function rewardKey(a, e) {
  return (e ? "E" : "L") + a;
}
function levelCards(a, e = !1) {
  const t = Math.max(1, Math.floor(a || 1));
  const s = (t * 17 + (e ? 91 : 3)) % CARD_TYPES.length;
  const n = [];
  for (let i = 0; i < CARD_TYPES.length && n.length < 3; i++) {
    const r = CARD_TYPES[(s + i * (2 + (t % 3))) % CARD_TYPES.length];
    n.includes(r.id) || n.push(r.id);
  }
  while (n.length < 3) n.push(CARD_TYPES[n.length].id);
  return n;
}
function formatCardValue(a, e) {
  const t = cardById(a);
  const s = e ? t.boost : t.free;
  if (t.kind === "hp") return "+" + s + " HP";
  if (t.kind === "energy") return "+" + s + " ⚡";
  return "+" + Math.round(s * 100) + "%";
}
function cardTitle(a) {
  return u("card." + a);
}
function cardDesc(a, e) {
  return u("cardDesc." + a).replace("{v}", formatCardValue(a, e));
}
function levelRewardBonus(a) {
  const e = {
    damage: 0,
    fireRate: 0,
    range: 0,
    energy: 0,
    core: 0,
    crit: 0,
    slow: 0,
    fusion: 0,
    startEnergy: 0,
    unitHp: 0,
  };
  const t = a?.levelRewards && typeof a.levelRewards == "object" ? a.levelRewards : {};
  for (const s of Object.values(t)) {
    if (!s || typeof s != "object") continue;
    const n = cardById(s.card);
    const i = s.tier === "boost" ? n.boost : n.free;
    if (n.id === "turretDamage") e.damage += i;
    else if (n.id === "fireRate") e.fireRate += i;
    else if (n.id === "range") e.range += i;
    else if (n.id === "energySpeed") e.energy += i;
    else if (n.id === "coreHp") e.core += i;
    else if (n.id === "critChance") e.crit += i;
    else if (n.id === "slow") e.slow += i;
    else if (n.id === "fusion") e.fusion += i;
    else if (n.id === "startEnergy") e.startEnergy += i;
    else if (n.id === "unitHp") e.unitHp += i;
  }
  return e;
}
function applyRewardFx(a, e) {
  const t = levelRewardBonus(e);
  return {
    damage: a.damage + t.damage,
    fireRate: a.fireRate + t.fireRate,
    range: a.range + t.range,
    energy: a.energy + t.energy,
    core: a.core + t.core,
    crit: Math.min(0.85, a.crit + t.crit),
    critDamage: a.critDamage,
    slow: a.slow + t.slow,
    fusion: a.fusion + t.fusion,
    startEnergy: a.startEnergy + t.startEnergy,
    unitHp: a.unitHp + t.unitHp,
  };
}
const Qe = new Map();
function it(a) {
  const e = Qe.get(a.key);
  if (e) return e;
  const t = nt(a.sprite);
  if (!ue(t)) return null;
  const s = document.createElement("canvas");
  ((s.width = 192), (s.height = 192));
  const n = s.getContext("2d");
  n.drawImage(t, 0, 0, 192, 192);
  const i = document.createElement("canvas");
  ((i.width = 192), (i.height = 192));
  const r = i.getContext("2d");
  return (
    r.drawImage(t, 0, 0, 192, 192),
    (r.globalCompositeOperation = "source-in"),
    (r.fillStyle = a.color),
    r.fillRect(0, 0, 192, 192),
    (n.globalAlpha = 0.32),
    n.drawImage(i, 0, 0),
    (n.globalAlpha = 1),
    Qe.size > 160 && Qe.clear(),
    Qe.set(a.key, s),
    s
  );
}
function _t(a, e) {
  const t = () => {
    const s = it(e);
    if (!s) return;
    const n = a.getContext("2d");
    n &&
      (n.clearRect(0, 0, a.width, a.height),
      n.drawImage(s, 0, 0, a.width, a.height));
  };
  (t(), it(e) || nt(e.sprite).addEventListener("load", t, { once: !0 }));
}
let St = !0,
  Se = null;
function Sa() {
  St = !0;
}
function He(a) {
  return a.replace(
    /[&<>"']/g,
    (e) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        e
      ] ?? e,
  );
}
function Ht(a, e) {
  return Number(a.mapStars?.[e - 1] ?? 0) || 0;
}
function es(a) {
  return "★".repeat(a) + "☆".repeat(Math.max(0, 3 - a));
}
function Ha(a, e) {
  const t = e.save,
    s = Math.max(1, t.mapLevel ?? 1),
    n = window.innerHeight < 500 || window.innerWidth < 800,
    i = n ? 132 : 178;
  let r = Math.max(1, s - 4),
    o = s + 17,
    l = null;
  const d = a.querySelector(".map-scroll"),
    intro = St;
  (!St &&
    Se &&
    Se.level === s &&
    ((r = Se.start), (o = Se.end), (l = d ? d.scrollLeft : Se.scroll)),
    (St = !1),
    a.classList.add("map-menu"),
    (a.innerHTML = `
    <div class="map-root">
      <header class="map-head">
        <div class="map-brand"><h1>${He(e.title)}</h1><span>${w("map")} · ${w("sector")} ${Math.ceil(s / 10)} · ${w("cleared")} ${Math.max(0, s - 1)} · ${w("nextLevel")} ${s}</span></div>
        <div class="map-tools">
          <div class="map-crystals">💎 ${t.crystals}</div>
          <div class="map-langs" role="group" aria-label="${w("language")}">
            ${[
              ["ru", "Русский"],
              ["en", "English"],
              ["tr", "Türkçe"],
            ]
              .map(
                ([b, name]) =>
                  `<button data-map-lang="${b}" class="${t.lang === b ? "active" : ""}" aria-pressed="${t.lang === b}" aria-label="${name}" title="${name}">${name}</button>`,
              )
              .join("")}
          </div>
        </div>
      </header>
      <div class="map-scroll">
        <div class="map-track"><svg class="map-path" preserveAspectRatio="none" aria-hidden="true"></svg></div>
      </div>
      <div class="map-level-card hidden" role="dialog" aria-live="polite"></div>
      <div class="map-controls">
        <button class="map-arrow" data-dir="-1" aria-label="${w("earlier")}">‹</button>
        <button class="map-focus">◎ ${w("current")}</button>
        <button class="map-arrow" data-dir="1" aria-label="${w("later")}">›</button>
        <span class="map-hint">${w("hint")}</span>
      </div>
      <footer class="map-nav">
        <button class="menubtn primary" data-act="play">▶ ${w("play")} · ${w("level")} ${s}</button>
        ${e.nav.map((b) => `<button class="menubtn${b.gold ? " gold" : ""}" data-act="${b.act}" ${b.disabled ? "disabled" : ""}>${He(b.label)}</button>`).join("")}
      </footer>
      ${e.headerExtra}
    </div>
  `));
  const h = a.querySelector(".map-scroll"),
    m = a.querySelector(".map-track"),
    v = a.querySelector(".map-path"),
    k = a.querySelector(".map-level-card");
  let L = 0,
    C = !1,
    G = 0,
    F = !1,
    W = null,
    Y = !1;
  const N = (b) => 46 + Math.sin((b - 1) * 0.85) * (n ? 16 : 25),
    g = (b) => (n ? 75 : 110) + (b - r) * i,
    P = () => {
      Se = { start: r, end: o, scroll: h.scrollLeft, level: s };
    };
  function z() {
    (window.clearTimeout(G),
      k.classList.add("hidden"),
      (L = 0),
      (C = !1),
      m
        .querySelectorAll(".map-node.selected")
        .forEach((b) => b.classList.remove("selected")));
  }
  function D(b, E) {
    if ((window.clearTimeout(G), L === b && !k.classList.contains("hidden"))) {
      C = C || E;
      return;
    }
    ((L = b), (C = E));
    const S = Ie(b),
      de = b > s,
      U = b < s,
      q = U ? S.waves * wt(b, !0) : S.firstReward + S.waves * wt(b, !1);
    (k.style.setProperty("--boss", S.bosses[0].color),
      (k.innerHTML = `
      <div class="lc-head">
        <div><h2>${w("level")} ${b}</h2>
          <div class="lc-sub"><span>${w("waves")}: <b>${S.waves}</b></span>
          <span>${de ? "🔒 " + w("locked") : U ? `<span class="lc-stars">${es(Ht(t, b))}</span>` : w("current")}</span></div>
        </div>
        <button class="lc-close" aria-label="${ve(["Закрыть", "Close", "Kapat"])}">×</button>
      </div>
      <div class="lc-label">${w("bosses")}: <b>${S.bosses.length}</b> <small>— ${w("finalWave")}</small></div>
      <div class="lc-bosses${S.bosses.length > 6 ? " many" : ""}">
        ${S.bosses
          .map(
            (j, me) => `
          <div class="lc-boss" style="--boss:${j.color}">
            <canvas width="96" height="96" data-boss="${me}"></canvas>
            <div class="lc-info">
              <b>${He(Ss(j))}</b>
              <small>${w("hp")}: ${j.hp} · ${w("bossWhen")} ${j.wave || S.waves} · ${Math.round(j.spawnAt || 4)}${f.lang === "en" ? "s" : f.lang === "tr" ? " sn" : "с"}</small>
              <div class="lc-traits">${j.traits.length ? j.traits.map((he) => `<span class="trait" title="${He(ve(Ee[he].desc))}"><i>${Ee[he].icon}</i> ${He(ve(Ee[he].name))}</span>`).join("") : `<span class="trait">${w("basic")}</span>`}</div>
              ${j.traits.length ? `<div class="lc-desc">${j.traits.map((he) => He(ve(Ee[he].desc))).join(" · ")}</div>` : ""}
            </div>
          </div>`,
          )
          .join("")}
      </div>
      <div class="lc-foot">
        <span>${w(U ? "replayReward" : "reward")}: <b>${q} 💎</b></span>
        ${de ? `<p>${w("lockedHint")}</p>` : `<button class="menubtn primary" data-map-play="${b}">▶ ${w(U ? "replay" : "play")}</button>`}
      </div>
    `),
      k.classList.remove("hidden"),
      k
        .querySelectorAll("canvas[data-boss]")
        .forEach((j) => _t(j, S.bosses[Number(j.dataset.boss)])));
    const _ = m.querySelector('[data-level="' + b + '"]');
    if (
      (m
        .querySelectorAll(".map-node.selected")
        .forEach((j) => j.classList.remove("selected")),
      _?.classList.add("selected"),
      _)
    ) {
      const j = _.getBoundingClientRect(),
        me = a.getBoundingClientRect();
      k.classList.toggle("left", j.left + j.width / 2 > me.left + me.width / 2);
    }
    (k.querySelector(".lc-close")?.addEventListener("click", z),
      k.querySelector("[data-map-play]")?.addEventListener("click", () => {
        b <= s && launchLevel(b, () => e.onPlay(b));
      }));
  }
  function I() {
    const b = m.clientHeight || 400,
      E = m.clientWidth || g(o) + 120;
    (v.setAttribute("viewBox", `0 0 ${E} ${b}`),
      v.setAttribute("width", String(E)),
      v.setAttribute("height", String(b)));
    let S = "",
      de = "";
    for (let U = r; U < o; U++) {
      const q = g(U),
        _ = g(U + 1),
        j = (N(U) / 100) * b,
        me = (N(U + 1) / 100) * b,
        he = (q + _) / 2,
        Ft = `M${q},${j} C${he},${j} ${he},${me} ${_},${me} `;
      ((S += Ft), U < s && (de += Ft));
    }
    v.innerHTML = `<path d="${S}" class="path-glow"/><path d="${S}" class="path-base"/><path d="${de}" class="path-done"/>`;
  }
  function J() {
    const b = Math.max(h.clientWidth, g(o) + (n ? 100 : 150));
    ((m.style.width = b + "px"),
      m.querySelectorAll(".map-node").forEach((S) => S.remove()));
    const E = document.createDocumentFragment();
    for (let S = r; S <= o; S++) {
      const de = Ie(S),
        U = S < s ? "done" : S === s ? "current" : "locked",
        q = document.createElement("button");
      ((q.className =
        "map-node " +
        U +
        (de.bosses.length > 1 ? " multi" : "") +
        (L === S ? " selected" : "")),
        (q.dataset.level = String(S)),
        (q.style.left = g(S) + "px"),
        (q.style.top = N(S) + "%"),
        q.style.setProperty("--boss", de.bosses[0].color),
        q.setAttribute(
          "aria-label",
          w("level") + " " + S + (U === "locked" ? " · " + w("locked") : ""),
        ),
        (q.innerHTML = `
        <span class="node-circle"><canvas width="96" height="96"></canvas><span class="node-num">${S}</span>${U === "locked" ? '<span class="node-lock">🔒</span>' : ""}</span>
        <span class="node-stars">${U === "done" ? es(Ht(t, S)) : U === "current" ? "▶" : ""}</span>
        ${de.bosses.length > 1 ? `<span class="node-bosses">${de.bosses.length}</span>` : ""}
      `),
        _t(q.querySelector("canvas"), de.bosses[0]),
        q.addEventListener("pointerenter", (_) => {
          if (_.pointerType !== "mouse" || F) return;
          if (!k.classList.contains("hidden") && L && L !== S) return;
          D(S, !1);
        }),
        q.addEventListener("pointerleave", (_) => {
          _.pointerType !== "mouse" ||
            C ||
            (window.clearTimeout(G),
            (G = window.setTimeout(() => {
              C || z();
            }, 350)));
        }),
        q.addEventListener("click", (_) => {
          (_.stopPropagation(), !Y && D(S, !0));
        }),
        E.append(q));
    }
    (m.append(E), I(), P());
  }
  function Pe(b = !1) {
    (s < r || s > o) && ((r = Math.max(1, s - 4)), (o = s + 17), J());
    const E = Math.max(0, g(s) - h.clientWidth * (s <= 3 ? 0.22 : 0.32));
    h.scrollTo({ left: E, behavior: b ? "smooth" : "auto" });
  }
  function Te() {
    if (!(h.clientWidth <= 0)) {
      if (h.scrollLeft + h.clientWidth > h.scrollWidth - i * 1.5)
        ((o += 12), J());
      else if (h.scrollLeft < i * 0.35 && r > 1 && h.scrollLeft >= 0) {
        const b = r;
        r = Math.max(1, r - 12);
        const E = (b - r) * i;
        (J(), (h.scrollLeft += E), W && (W.left += E));
      }
    }
  }
  (k.addEventListener("pointerenter", (b) => {
    b.pointerType === "mouse" && window.clearTimeout(G);
  }),
    k.addEventListener("pointerdown", (b) => b.stopPropagation()),
    k.addEventListener("pointermove", (b) => b.stopPropagation()),
    k.addEventListener("click", (b) => b.stopPropagation()),
    k.addEventListener("pointerleave", (b) => {
      b.pointerType === "mouse" &&
        !C &&
        (window.clearTimeout(G), (G = window.setTimeout(z, 300)));
    }),
    h.addEventListener("pointerdown", (b) => {
      (b.pointerType === "mouse" && b.button !== 0) ||
        ((W = {
          id: b.pointerId,
          x: b.clientX,
          y: b.clientY,
          left: h.scrollLeft,
        }),
        (F = !1),
        (Y = !1));
    }),
    h.addEventListener("pointermove", (b) => {
      if (!W || W.id !== b.pointerId) return;
      const E = b.clientX - W.x,
        S = b.clientY - W.y;
      (!F &&
        Math.abs(E) > 9 &&
        Math.abs(E) > Math.abs(S) &&
        ((F = !0),
        (Y = !0),
        z(),
        h.setPointerCapture(b.pointerId),
        h.classList.add("dragging")),
        F && ((h.scrollLeft = W.left - E), Te()));
    }));
  const qe = () => {
    ((W = null),
      (F = !1),
      h.classList.remove("dragging"),
      window.setTimeout(() => {
        Y = !1;
      }, 0));
  };
  (h.addEventListener("pointerup", qe),
    h.addEventListener("pointercancel", qe),
    h.addEventListener("click", () => z()),
    h.addEventListener(
      "wheel",
      (b) => {
        b.preventDefault();
        const E = Math.abs(b.deltaX) > Math.abs(b.deltaY) ? b.deltaX : b.deltaY;
        ((h.scrollLeft += E), Te());
      },
      { passive: !1 },
    ));
  let Fe = !1;
  (h.addEventListener("pointerdown", () => {
    Fe = !0;
  }),
    h.addEventListener("wheel", () => {
      Fe = !0;
    }),
    h.addEventListener("scroll", () => {
      (P(), Fe && Te());
    }),
    a.querySelectorAll(".map-arrow").forEach((b) => {
      b.addEventListener("click", () => {
        ((Fe = !0), z());
        const E = Number(b.dataset.dir);
        h.scrollBy({ left: E * h.clientWidth * 0.7, behavior: "smooth" });
      });
    }),
    a.querySelector(".map-focus")?.addEventListener("click", () => {
      (z(), Pe(!0));
    }),
    a.querySelectorAll(".map-nav [data-act]").forEach((b) => {
      b.addEventListener("click", () => e.onNav(b.dataset.act || ""));
    }),
    a.querySelectorAll("[data-map-lang]").forEach((b) => {
      b.addEventListener("click", () => e.onLang(b.dataset.mapLang));
    }),
    J(),
    l !== null ? (h.scrollLeft = l) : Pe(),
    intro && playMapIntro(a));
  const qt = new ResizeObserver(() => {
    if (!m.isConnected) {
      qt.disconnect();
      return;
    }
    I();
  });
  qt.observe(m);
}
class Ma {
  constructor() {
    p(this, "ctx", null);
    p(this, "master", null);
    p(this, "muted", !1);
    p(this, "hiddenMute", !1);
  }
  unlock() {
    try {
      const e = this.ensure();
      e.state === "suspended" && !this.hiddenMute && e.resume().catch(() => {});
      if (__PLAYGAMA__ && !this.music) this.playFile("music", true);
    } catch {}
  }
  setMuted(e) {
    ((this.muted = e), this.applyGain());
    if (this.music) {
      this.music.muted = !!e || this.hiddenMute;
      if (__PLAYGAMA__ && !this.music.muted && !this.hiddenMute) this.music.play().catch(() => {});
    } else if (__PLAYGAMA__ && !e && !this.hiddenMute) this.playFile("music", true);
  }
  setHidden(e) {
    ((this.hiddenMute = e),
      this.applyGain(),
      this.music && (this.music.muted = !!e || this.muted),
      e
        ? (this.music?.pause(), this.ctx?.suspend().catch(() => {}))
        : this.muted || (this.music?.play().catch(() => {}), this.ctx?.resume().catch(() => {})));
  }
  playFile(name, loop = false) {
    if (!__PLAYGAMA__ || this.muted || this.hiddenMute) return false;
    try {
      const audio = new Audio("./sfx/" + name + ".ogg");
      audio.loop = loop;
      audio.volume = 0.7;
      audio.play().catch(() => {});
      if (loop) this.music = audio;
      return true;
    } catch {
      return false;
    }
  }
  click() {
    if (this.playFile("click")) return;
    this.tone(620, 0.05, "square", 0.04);
  }
  shoot() {
    if (this.playFile("shoot")) return;
    this.tone(880, 0.06, "sawtooth", 0.035, 420);
  }
  freeze() {
    if (this.playFile("freeze")) return;
    this.tone(520, 0.12, "sine", 0.04, 180);
  }
  zap() {
    if (this.playFile("zap")) return;
    (this.noise(0.08, 0.05), this.tone(1400, 0.07, "square", 0.03, 400));
  }
  fusion() {
    if (this.playFile("fusion")) return;
    (this.tone(392, 0.08, "triangle", 0.05),
      this.tone(523, 0.1, "triangle", 0.05, void 0, 0.07),
      this.tone(784, 0.16, "triangle", 0.05, void 0, 0.14));
  }
  pickup() {
    if (this.playFile("pickup")) return;
    this.tone(980, 0.08, "sine", 0.05, 1400);
  }
  explosion() {
    if (this.playFile("explosion")) return;
    (this.noise(0.18, 0.08), this.tone(140, 0.16, "sawtooth", 0.05, 50));
  }
  hit(e = !1, t = !1) {
    if (this.playFile("hit")) return;
    (this.tone(t ? 180 : 260, e ? 0.07 : 0.045, "square", e ? 0.045 : 0.028, t ? 70 : 140),
      e && this.noise(0.05, 0.03));
  }
  bossDown() {
    if (this.playFile("boss")) return;
    (this.noise(0.22, 0.09),
      this.tone(196, 0.12, "sawtooth", 0.05, 80),
      this.tone(392, 0.16, "triangle", 0.05, void 0, 0.08),
      this.tone(587, 0.22, "triangle", 0.05, void 0, 0.16));
  }
  waveClear() {
    if (this.playFile("wave")) return;
    (this.tone(523, 0.1, "triangle", 0.05),
      this.tone(659, 0.12, "triangle", 0.05, void 0, 0.1),
      this.tone(784, 0.18, "triangle", 0.05, void 0, 0.2));
  }
  bossAlarm() {
    if (this.playFile("alarm")) return;
    (this.tone(220, 0.18, "square", 0.05),
      this.tone(180, 0.22, "square", 0.05, void 0, 0.2));
  }
  place() {
    if (this.playFile("place")) return;
    this.tone(340, 0.07, "triangle", 0.04, 220);
  }
  ensure() {
    if (!this.ctx) {
      const e = window.AudioContext || window.webkitAudioContext;
      ((this.ctx = new e()),
        (this.master = this.ctx.createGain()),
        this.master.connect(this.ctx.destination),
        this.applyGain());
    }
    return this.ctx;
  }
  applyGain() {
    this.master &&
      (this.master.gain.value = this.muted || this.hiddenMute ? 0 : 0.9);
  }
  tone(e, t, s, n, i, r = 0) {
    if (this.muted || this.hiddenMute) return;
    const o = this.ensure(),
      l = o.currentTime + r,
      d = o.createOscillator(),
      h = o.createGain();
    ((d.type = s),
      d.frequency.setValueAtTime(e, l),
      i && d.frequency.exponentialRampToValueAtTime(Math.max(40, i), l + t),
      h.gain.setValueAtTime(1e-4, l),
      h.gain.exponentialRampToValueAtTime(n, l + 0.01),
      h.gain.exponentialRampToValueAtTime(1e-4, l + t),
      d.connect(h),
      h.connect(this.master),
      d.start(l),
      d.stop(l + t + 0.02));
  }
  noise(e, t) {
    if (this.muted || this.hiddenMute) return;
    const s = this.ensure(),
      n = s.createBuffer(1, Math.floor(s.sampleRate * e), s.sampleRate),
      i = n.getChannelData(0);
    for (let d = 0; d < i.length; d++) i[d] = Math.random() * 2 - 1;
    const r = s.createBufferSource(),
      o = s.createGain(),
      l = s.createBiquadFilter();
    ((l.type = "lowpass"),
      (l.frequency.value = 900),
      (r.buffer = n),
      (o.gain.value = t),
      r.connect(l),
      l.connect(o),
      o.connect(this.master),
      r.start());
  }
}
const R = { x: 214, y: 198, w: 1028, h: 430 },
  Nt = R.w / 9,
  Dt = R.h / 5;
function K(a, e) {
  return { x: R.x + (e + 0.5) * Nt, y: R.y + (a + 0.5) * Dt };
}
function ne(a) {
  return R.y + (a + 0.5) * Dt;
}
function ts(a, e) {
  if (a < R.x || e < R.y || a > R.x + R.w || e > R.y + R.h) return null;
  const t = Math.min(8, Math.max(0, Math.floor((a - R.x) / Nt)));
  return { lane: Math.min(4, Math.max(0, Math.floor((e - R.y) / Dt))), col: t };
}
const _e = 176,
  Me = R.x + R.w + 36,
  Oe = R.x - 8;
class Ra {
  constructor(e, t, s) {
    p(this, "screen", "menu");
    p(this, "energy", Zt);
    p(this, "coreHp", ft);
    p(this, "coreMax", ft);
    p(this, "wave", 1);
    p(this, "endless", !1);
    p(this, "level", 1);
    p(this, "replayLevel", !1);
    p(this, "droneSerial", 0);
    p(this, "time", 0);
    p(this, "waveTime", 0);
    p(this, "spawnIndex", 0);
    p(this, "spawns", []);
    p(this, "units", []);
    p(this, "enemies", []);
    p(this, "projectiles", []);
    p(this, "orbs", []);
    p(this, "particles", []);
    p(this, "floaters", []);
    p(this, "bolts", []);
    p(this, "drones", []);
    p(this, "selected", null);
    p(this, "hover", null);
    p(this, "hoverLabel", "");
    p(this, "hoverOk", !1);
    p(this, "shake", 0);
    p(this, "fusionCd", 0);
    p(this, "passiveCd", 3.5);
    p(this, "speed", 1);
    p(this, "paused", !1);
    p(this, "crystalsEarned", 0);
    p(this, "runKills", 0);
    p(this, "perkOffer", []);
    p(this, "perks", ss());
    p(this, "pointer", { x: 0, y: 0, down: !1 });
    p(this, "dragId", null);
    p(this, "message", "");
    p(this, "messageT", 0);
    p(this, "tutorial", !1);
    p(this, "guideStep", 0);
    p(this, "guideHold", !1);
    p(this, "guideTile", null);
    p(this, "tip", "");
    p(this, "tipT", 0);
    p(this, "coreLabel", "");
    p(this, "coreTip", "");
    p(this, "cardHover", null);
    p(this, "pendingFuse", null);
    p(this, "pendingPlace", null);
    p(this, "placeLock", !1);
    p(this, "tileTapLock", !1);
    p(this, "continueUsed", !1);
    p(this, "rewardKey", "");
    p(this, "inspectUid", null);
    p(this, "previewFirst", !1);
    p(this, "tipsSeen", new Set());
    p(this, "guideCollected", !1);
    p(this, "uid", 1);
    p(this, "save");
    p(this, "audio");
    p(this, "events");
    p(this, "bossSpawned", !1);
    ((this.save = e), (this.audio = t), (this.events = s), this.resetDrones());
  }
  get levelSpec() {
    return Ie(this.level);
  }
  fx() {
    return applyRewardFx(Hs(this.save.upgrades), this.save);
  }
  syncSave(e) {
    this.save = e;
  }
  startRun(e, t = !1, s = 1) {
    ((this.endless = e),
      (this.level = Math.max(1, Math.floor(s))),
      (this.replayLevel = !e && this.level < (this.save.mapLevel ?? 1)),
      (this.tutorial = t && !e),
      (this.guideStep = this.tutorial ? 1 : 0),
      (this.guideHold = this.tutorial),
      (this.guideTile = this.tutorial ? { lane: 2, col: 1 } : null),
      this.tipsSeen.clear(),
      (this.guideCollected = !1),
      (this.tip = ""),
      (this.screen = "play"),
      (this.energy =
        Zt +
        this.fx().startEnergy +
        (e ? 0 : Math.min(300, (this.level - 1) * 20))),
      (this.coreMax = ft + this.fx().core),
      (this.coreHp = this.coreMax),
      (this.wave = e ? 11 : 1),
      (this.time = 0),
      (this.units = []),
      (this.enemies = []),
      (this.projectiles = []),
      (this.orbs = []),
      (this.particles = []),
      (this.floaters = []),
      (this.bolts = []),
      (this.selected = null),
      (this.pendingPlace = null),
      (this.placeLock = !1),
      (this.tileTapLock = !1),
      (this.continueUsed = !1),
      (this.rewardKey = ""),
      (this.fusionCd = 0),
      (this.fusionCount = 0),
      (this.fieldBonus = { damage: 0, rate: 0 }),
      (this.passiveCd = 2.4),
      (this.crystalsEarned = 0),
      (this.runKills = 0),
      (this.perks = ss()),
      (this.paused = !1),
      (this.speed = 1),
      this.resetDrones(),
      this.beginWave(),
      this.events.onHud());
  }
  update(e) {
    const t =
      Math.min(0.05, e) *
      (this.screen === "play" && !this.paused ? this.speed : 1);
    ((this.time += e),
      (this.shake = Math.max(0, this.shake - e * 18)),
      (this.messageT = Math.max(0, this.messageT - e)),
      this.tickFx(e),
      (this.tipT = Math.max(0, this.tipT - e)),
      this.tipT <= 0 && (this.tip = ""),
      this.refreshGuide(),
      !(this.screen !== "play" || this.paused) &&
        ((this.fusionCd = Math.max(0, this.fusionCd - t)),
        this.guideHold || (this.waveTime += t),
        this.guideHold || this.spawnDue(),
        this.passive(t),
        this.updateUnits(t),
        this.guideHold ? this.freezeEnemies(t) : this.updateEnemies(t),
        this.updateProjectiles(t),
        this.updateDrones(t),
        this.updateOrbs(t),
        this.checkWaveEnd(),
        this.updateHover()));
  }
  select(e) {
    ((this.selected = this.selected === e ? null : e),
      (this.inspectUid = null),
      (this.pendingFuse = null),
      (this.pendingPlace = null),
      this.audio.click(),
      this.events.onHud());
  }
  inspect(e) {
    ((this.inspectUid = e),
      e != null && (this.selected = null),
      (this.pendingFuse = null),
      (this.pendingPlace = null),
      this.events.onHud());
  }
  pointerMove(e, t) {
    ((this.pointer.x = e),
      (this.pointer.y = t),
      (this.hover = ts(e, t)),
      this.updateHover());
  }
  setHoverTile(e) {
    ((this.hover = e), this.updateHover());
  }
  pointerDown(e, t) {
    ((this.pointer.x = e),
      (this.pointer.y = t),
      (this.pointer.down = !0),
      (this.tileTapLock = !1),
      this.screen !== "play" || this.paused || this.tryCollect(e, t));
  }
  clearSelection() {
    ((this.selected = null),
      (this.cardHover = null),
      (this.pendingFuse = null),
      (this.pendingPlace = null),
      (this.dragId = null),
      this.updateHover(),
      this.events.onHud());
  }
  tapHovered() {
    if (this.screen !== "play" || this.paused || !this.hover || this.placeLock || this.tileTapLock)
      return;
    const e = this.units.find(
      (t) => t.lane === this.hover.lane && t.col === this.hover.col,
    );
    if (!this.selected) {
      e && this.inspect(e.uid);
      return;
    }
    this.placeLock = !0;
    const t = this.applyTile(this.hover.lane, this.hover.col);
    ((this.placeLock = !1),
      (this.pendingPlace = null),
      (this.pendingFuse = null),
      t && (this.tileTapLock = !0),
      t || this.events.onHud());
  }
  collectOrbUid(e) {
    const t = this.orbs.find((s) => s.uid === e);
    t &&
      (this.collectOrb(t), (this.orbs = this.orbs.filter((s) => s.life > 0)));
  }
  skipTutorial() {
    ((this.tutorial = !1),
      (this.guideStep = 0),
      (this.guideHold = !1),
      (this.guideTile = null),
      this.events.onHud());
  }
  unitUnlocked(e) {
    return re(e)
      ? (this.endless ? this.wave : Math.max(this.wave, this.level)) >= bs[e]
      : !0;
  }
  fusionFocus() {
    return this.selected && this.selected !== "recycle" ? this.selected : this.cardHover;
  }
  compatibleUnits() {
    const e = this.fusionFocus();
    return e ? this.units.filter((t) => be(t.id, e)) : [];
  }
  fusionRecipes(e) {
    if (!e || e === "recycle") return [];
    const t = [];
    for (const n of [
      "energy",
      "crystal",
      "pulse",
      "sniper",
      "boxer",
      "saw",
      "firewall",
      "cryo",
      "tesla",
      "dj",
    ]) {
      if (!this.unitUnlocked(n)) continue;
      const i = be(e, n);
      i && t.push({ partner: n, hybrid: i });
    }
    const s = new Set(this.units.filter((n) => re(n.id)).map((n) => n.id));
    return (
      t.sort((n, i) => Number(s.has(i.partner)) - Number(s.has(n.partner))),
      t.slice(0, 4)
    );
  }
  almanacUnlocked() {
    return !this.tutorial || this.wave >= 3;
  }
  pointerUp() {
    ((this.dragId = null), (this.pointer.down = !1));
  }
  beginDrag(e) {
    this.select(e);
  }
  applyPerk(e) {
    if (
      (e === "turretDamage" && (this.perks.turretDamage += 0.25),
      e === "cryoSplash" && (this.perks.cryoSplash = !0),
      e === "energyDrop" && (this.energy += 150),
      e === "fusionCooldown" && (this.perks.fusionMul *= 0.6),
      e === "chainPlus" && (this.perks.chainPlus += 2),
      e === "droneRecharge")
    ) {
      const t = this.drones.find((s) => !s.ready && !s.active);
      t && (t.ready = !0);
    }
    (e === "coreHeal" &&
      (this.coreHp = Math.min(this.coreMax, this.coreHp + this.coreMax * 0.2)),
      e === "critChance" && (this.perks.critBonus += 0.2),
      this.audio.click());
  }
  takePerks(e) {
    for (const t of e) this.applyPerk(t);
    ((this.screen = "play"),
      (this.wave += 1),
      this.beginWave(),
      this.events.onHud());
  }
  rerollPerks() {
    ((this.perkOffer = as()), this.events.onPerk(this.perkOffer));
  }
  beginWave() {
    if (
      ((this.waveTime = 0),
      (this.spawnIndex = 0),
      (this.bossSpawned = !1),
      (this.spawns = this.endless
        ? is(this.wave, this.tutorial)
        : Aa(this.level, this.wave, this.tutorial, is)),
      this.tutorial && this.wave === 2)
    ) {
      ((this.energy += 100), (this.guideStep = 4), (this.guideHold = !0));
      const e = this.units.find((t) => t.id === "pulse");
      ((this.guideTile = e
        ? { lane: e.lane, col: e.col }
        : { lane: 2, col: 2 }),
        this.showTip(u("tipFusionReady")));
    }
    (this.spawns.some((e) => e.id === "boss") && this.audio.bossAlarm(),
      this.spawns.some((e) => e.super || this.levelSpec.bosses?.[e.boss]?.super) &&
        (this.toast(u("superBoss")), this.showTip(u("superBossHint")), this.audio.bossAlarm()),
      this.toast(
        this.endless
          ? `${u("endlessWave")} ${this.wave}`
          : `${u("wave")} ${this.wave}`,
      ));
  }
  spawnDue() {
    for (
      ;
      this.spawnIndex < this.spawns.length &&
      this.spawns[this.spawnIndex].t <= this.waveTime;
    ) {
      const e = this.spawns[this.spawnIndex++];
      this.spawnEnemy(
        e.id,
        e.lane,
        void 0,
        e.boss === "mid"
          ? this.levelSpec.midBoss
          : e.boss !== void 0
            ? this.levelSpec.bosses[e.boss]
            : void 0,
        !!e.super,
      );
    }
  }
  spawnEnemy(e, t, s = Me + Math.random() * 18, n, superFlag = !1) {
    const i = ie[e],
      r = ns(this.wave),
      o = this.levelSpec,
      l = this.endless
        ? this.wave <= 1
          ? r.hp
          : Math.pow(1.45, this.wave - 2) *
            (this.wave > 10 ? Math.pow(1.12, this.wave - 10) : 1)
        : this.level === 1
          ? this.wave === 1
            ? 0.55
            : this.wave === 2
              ? 0.85
              : 0.9
          : o.hpScale * (this.wave === 1 ? 0.8 : 0.9 + 0.04 * this.wave),
      d = Math.max(1, Math.round((n ? n.hp : i.hp * l) * ((n && n.super) || superFlag ? (n && n.super ? 1 : 3.1) : 1))),
      h = n
        ? n.traits.includes("shield")
          ? Math.round(d * 0.3)
          : 0
        : this.endless
          ? i.shield
          : Math.round(i.shield * Math.sqrt(o.hpScale)),
      m = {
        uid: this.uid++,
        id: e,
        lane: t,
        x: s,
        hp: d,
        maxHp: d,
        shield: h,
        maxShield: h,
        boss: n,
        abilityCd: 4,
        shotCd: n && kt[n.archetype]?.rangedCdMul ? 3 * kt[n.archetype].rangedCdMul : 3,
        slow: 0,
        slowT: 0,
        freezeT: 0,
        hitFlash: 0,
        walk: Math.random() * 6,
        spawnCd: e === "boss" ? 4.5 : e === "hacker" ? 0.8 : 0,
        chewing: !1,
        dead: !1,
        holdX: e === "hacker" ? R.x + R.w * 0.52 : 0,
        super: !!((n && n.super) || superFlag),
      };
    (this.enemies.push(m),
      e === "boss" && (this.bossSpawned = !0),
      e === "spam" && this.showTipOnce("spam", u("tipSpam")));
  }
  dmgMul() {
    return this.endless
      ? this.wave <= 1
        ? 1
        : Math.pow(1.18, this.wave - 1)
      : this.levelSpec.dmgScale * (1 + 0.03 * (this.wave - 1));
  }
  passive(e) {
    const t = this.fx().energy;
    ((this.passiveCd -= e * t),
      this.passiveCd <= 0 &&
        ((this.passiveCd = 6.6),
        this.spawnOrb(R.x + 90 + Math.random() * (R.w - 180), R.y + 70 + Math.random() * (R.h - 140), 25)));
  }
  updateUnits(e) {
    for (const t of this.units) {
      const s = unitSpec(t);
      if (
        ((t.recoil = Math.max(0, t.recoil - e * 6)),
        (t.flash = Math.max(0, t.flash - e * 3)),
        (t.cheer = Math.max(0, t.cheer - e * 2.4)),
        s.genInterval > 0 && ((t.genCd -= e * this.fx().energy), t.genCd <= 0))
      ) {
        t.genCd = s.genInterval;
        const i = K(t.lane, t.col);
        (this.spawnOrb(i.x + 10, Math.max(R.y + 36, i.y - 8), s.genAmount), (t.cheer = 1));
      }
      if (s.damage <= 0 && s.chain <= 0 && !s.melee && !s.auraSpeed) continue;
      if ((t.frozenT ?? 0) > 0) {
        t.frozenT = Math.max(0, (t.frozenT ?? 0) - e);
        continue;
      }
      if (((t.fireCd -= e * this.fx().fireRate), t.fireCd > 0)) continue;
      this.tryFire(t) && (t.fireCd = (s.fireRate || 1) / this.auraMul(t).speed);
    }
  }
  auraMul(e) {
    let t = 1,
      s = 1;
    for (const n of this.units) {
      if (
        n.uid === e.uid ||
        Math.abs(n.lane - e.lane) > 1 ||
        Math.abs(n.col - e.col) > 1
      )
        continue;
      const i = unitSpec(n);
      ((t += i.auraSpeed || 0), (s += i.auraDamage || 0));
    }
    const field = this.fieldBonus || { damage: 0, rate: 0 };
    return {
      speed: Math.min(1.25, t) * (1 + Math.min(0.08, field.rate || 0)),
      damage: Math.min(1.15, s) * (1 + Math.min(0.08, field.damage || 0)),
    };
  }
  tryFire(e) {
    const t = unitSpec(e),
      s = K(e.lane, e.col),
      n = this.auraMul(e).damage * (re(e.id) ? 1 : this.fx().fusion * (1 + 0.05 * Math.min(8, Math.max(0, (e.tier || 1) - 1)))),
      i = t.range * this.fx().range;
    if (
      t.melee ||
      (t.auraSpeed > 0 &&
        t.damage > 0 &&
        t.projectile === "none" &&
        t.chain <= 0)
    ) {
      const l = this.enemies
        .filter(
          (d) =>
            !d.dead &&
            Math.abs(d.lane - e.lane) <= (t.aoe ? 1 : 0) &&
            d.x >= s.x - 8 &&
            d.x - s.x <= i,
        )
        .sort((d, h) => d.x - h.x);
      if (!l.length) return !1;
      for (const d of t.aoe ? l : l.slice(0, 1)) {
        const h = this.rollDamage(t.damage * n, e);
        (this.hurt(d, h.amount, h.crit, t.pierce),
          t.knockback && (d.x = Math.min(Me, d.x + t.knockback)),
          t.slow > 0 && this.applySlow(d, t.slow, t.slowTime));
      }
      return (
        (e.recoil = 1),
        (e.flash = 0.5),
        this.ring(s.x, s.y, t.accent),
        this.burst(s.x + 18, s.y, t.color, t.aoe ? 10 : 6),
        this.audio.shoot(),
        !0
      );
    }
    if (t.pierce) {
      const l = this.enemies.filter(
        (d) => !d.dead && d.lane === e.lane && d.x > s.x,
      );
      if (!l.length) return !1;
      for (const d of l) {
        const h = this.rollDamage(t.damage * n, e);
        this.hurt(d, h.amount, h.crit, !0);
      }
      return (
        this.bolts.push({
          points: [
            { x: s.x, y: s.y },
            { x: Me, y: s.y },
          ],
          life: 0.16,
        }),
        (e.recoil = 1),
        this.audio.shoot(),
        !0
      );
    }
    if (t.chain > 0 && t.projectile === "none") {
      this.chainLane = t.laneBound ? e.lane : null;
      const l = this.nearestEnemy(s.x, e.lane, i);
      return l
        ? (this.chainLightning(
            e,
            l,
            t.damage,
            t.chain + this.perks.chainPlus,
            t.slow,
            t.slowTime,
          ),
          (e.recoil = 1),
          (e.flash = 0.6),
          this.audio.zap(),
          !0)
        : !1;
    }
    const r = this.firstEnemyInLane(e.lane, s.x);
    if (!r || r.x - s.x > i) return !1;
    const o = this.rollDamage(t.damage * n, e);
    return (
      this.projectiles.push({
        x: s.x + 16,
        y: s.y - 4,
        vx: t.projectile === "frost" ? 340 : 460,
        lane: e.lane,
        kind: t.projectile === "frost" ? "frost" : "plasma",
        life: 2.2 * this.fx().range,
        damage: o.amount,
        slow: t.slow,
        slowTime: t.slowTime,
        freeze: t.freeze,
        splash: t.splash || (t.projectile === "frost" && this.perks.cryoSplash),
        splashRadius: t.splashRadius || 70,
        laneBound: !!t.laneBound,
        crit: o.crit,
      }),
      t.chain > 0 &&
        ((this.chainLane = t.laneBound ? e.lane : null),
        this.chainLightning(
          e,
          r,
          t.damage * 0.55,
          t.chain + this.perks.chainPlus,
          t.slow,
          t.slowTime,
        )),
      (e.recoil = 1),
      t.projectile === "frost" ? this.audio.freeze() : this.audio.shoot(),
      !0
    );
  }
  freezeEnemies(e) {
    for (const t of this.enemies)
      ((t.hitFlash = Math.max(0, t.hitFlash - e * 4)), (t.walk += e * 4));
  }
  updateEnemies(e) {
    for (const t of this.enemies) {
      if (t.dead) continue;
      if (
        ((t.hitFlash = Math.max(0, t.hitFlash - e * 4)),
        (t.slowT = Math.max(0, t.slowT - e)),
        (t.freezeT = Math.max(0, t.freezeT - e)),
        t.slowT <= 0 && (t.slow = 0),
        (t.walk += e * 8),
        t.boss)
      )
        this.updateBoss(t, e);
      else if (t.id === "boss" && ((t.spawnCd -= e), t.spawnCd <= 0)) {
        t.spawnCd = 5.2;
        const i = Math.max(
          0,
          Math.min(4, t.lane + (Math.random() < 0.5 ? -1 : 1)),
        );
        (this.spawnEnemy("minibug", i),
          this.burst(t.x, ne(t.lane), "#c060ff", 10));
      }
      if (t.freezeT > 0) continue;
      if (t.id === "hacker" && t.x <= t.holdX) {
        if (((t.x = t.holdX), (t.spawnCd -= e), t.spawnCd <= 0)) {
          t.spawnCd = 1.7;
          const i = this.units.find((r) => r.lane === t.lane);
          i &&
            ((i.hp -= ie.hacker.damage * this.dmgMul()),
            (i.flash = 0.6),
            this.projectiles.push({
              x: t.x,
              y: ne(t.lane),
              vx: -280,
              lane: t.lane,
              kind: "glitch",
              life: 1.4,
              damage: ie.hacker.damage,
              slow: 0,
              slowTime: 0,
              freeze: 0,
              splash: !1,
              crit: !1,
              hostile: !0,
            }),
            i.hp <= 0 && this.removeUnit(i));
        }
        continue;
      }
      const s = this.blockerAhead(t);
      if (s) {
        t.chewing = !0;
        const i = unitSpec(s);
        ((s.hp -= ie[t.id].damage * this.dmgMul() * (t.boss?.threat || 1) * e * 0.55),
          (s.flash = 0.4),
          i.contactSlow && this.applySlow(t, i.slow, i.slowTime),
          (i.contactZap || i.reflect > 0) &&
            s.fireCd <= 0 &&
            (this.hurt(
              t,
              this.rollDamage(Math.max(i.damage, i.reflect)).amount,
              !1,
            ),
            (s.fireCd = i.fireRate || 0.8),
            this.audio.zap()),
          s.hp <= 0 && this.removeUnit(s));
        continue;
      }
      t.chewing = !1;
      let n = ie[t.id].speed * ns(this.wave).speed * (1 - t.slow);
      if (!this.endless) {
        const i = t.boss ? t.boss.speed : ie[t.id].speed;
        let r =
          this.level === 1 && this.wave === 1 && !t.boss
            ? 0.48
            : this.level === 1
              ? 0.85
              : Math.min(1.35, 0.95 + this.level * 0.02);
        (t.boss?.traits.includes("speed") && (r *= 1.45),
          t.boss?.traits.includes("enrage") &&
            t.hp < t.maxHp * 0.5 &&
            (r *= 1.5),
          (n = i * r * (1 - t.slow)));
      }
      ((t.x -= n * e), t.x <= Oe && this.breach(t));
    }
    this.enemies = this.enemies.filter((t) => !t.dead);
  }
  breach(e) {
    const t = this.drones[e.lane];
    if (t.ready && !t.active) {
      ((t.ready = !1),
        (t.active = !0),
        (this.droneSerial += 1),
        (t.serial = this.droneSerial),
        (t.x = _e),
        this.toast(u("droneLaunch")),
        this.showTipOnce("drone", u("tipDrone")),
        this.audio.explosion());
      return;
    }
    t.active ||
      ((e.x = Oe),
      (e.chewing = !0),
      (this.coreHp -= ie[e.id].damage * this.dmgMul() * (e.boss?.threat || 1) * 0.35),
      (this.shake = Math.max(this.shake, e.id === "boss" ? 10 : 4)),
      this.coreHp <= 0 && ((this.coreHp = 0), this.finish(!1)));
  }
  updateProjectiles(e) {
    for (const t of this.projectiles) {
      if (((t.x += t.vx * e), (t.life -= e), t.hostile)) continue;
      const s = this.enemies.find(
        (n) =>
          !n.dead &&
          n.lane === t.lane &&
          Math.abs(n.x - t.x) < 16 &&
          n.x > R.x - 20,
      );
      if (s) {
        if (
          (this.hurt(s, t.damage, t.crit),
          t.slow > 0 && this.applySlow(s, t.slow, t.slowTime),
          t.freeze > 0 && (s.freezeT = Math.max(s.freezeT, t.freeze)),
          t.splash)
        ) {
          for (const n of this.enemies)
            n.dead ||
              n.uid === s.uid ||
              ((t.laneBound ? n.lane === s.lane : Math.abs(n.lane - s.lane) <= 1) &&
                Math.abs(n.x - s.x) < (t.splashRadius || 70) * Math.sqrt(this.fx().range) &&
                (this.hurt(n, t.damage * 0.55, !1),
                t.slow > 0 && this.applySlow(n, t.slow * 0.8, t.slowTime)));
          this.burst(s.x, ne(s.lane), "#cfe8ff", 8);
        }
        t.life = 0;
      }
    }
    this.projectiles = this.projectiles.filter(
      (t) => t.life > 0 && t.x < Me + 40 && t.x > R.x - 80,
    );
  }
  updateDrones(e) {
    for (const t of this.drones)
      if (t.active) {
        t.x += 520 * e;
        for (const s of this.enemies)
          if (!s.dead && s.lane === t.lane && s.x <= t.x + 10)
            if (s.boss) {
              const n = String(t.serial ?? 0) + ":" + t.lane;
              s.droneHit !== n &&
                ((s.droneHit = n),
                (s.x = Math.min(Me, s.x + 260)),
                this.hurt(s, s.maxHp * 0.35, !1, !0));
            } else this.kill(s, !1);
        t.x > Me + 20 && ((t.active = !1), (t.x = _e));
      }
  }
  updateOrbs(e) {
    for (const t of this.orbs)
      ((t.life -= e),
        t.vy !== 0 &&
          ((t.y += t.vy * e), t.y >= t.bob && ((t.y = t.bob), (t.vy = 0))),
        (this.save.autoCollect || t.life <= 0) && this.collectOrb(t));
    this.orbs = this.orbs.filter((t) => t.life > 0);
  }
  checkWaveEnd() {
    if (
      this.spawnIndex < this.spawns.length ||
      this.enemies.length > 0 ||
      this.drones.some((t) => t.active)
    )
      return;
    const e = this.endless
      ? this.wave <= 2
        ? this.wave
        : 2 + Math.floor(this.wave / 2) + (this.bossSpawned ? 12 : 0)
      : wt(this.level, this.replayLevel);
    ((this.crystalsEarned += e),
      this.audio.waveClear(),
      this.events.onWaveClear(this.wave, e));
    if (!this.endless && this.wave >= this.levelSpec.waves) {
      (this.tutorial && this.finishTutorial(), this.offerLevelReward(!1));
      return;
    }
    if (this.tutorial && this.wave === 1) {
      ((this.wave += 1), this.beginWave(), this.events.onHud());
      return;
    }
    if (this.endless && this.bossSpawned) {
      this.offerLevelReward(!0);
      return;
    }
    (this.tutorial && this.wave >= 2 && this.finishTutorial(),
      (this.wave += 1),
      this.beginWave(),
      this.events.onHud());
  }
  offerLevelReward(e) {
    const t = rewardKey(e ? this.wave : this.level, e);
    const s = this.save.levelRewards && this.save.levelRewards[t];
    if (s) {
      if (e) {
        ((this.wave += 1), this.beginWave(), this.events.onHud());
        return;
      }
      this.finish(!0);
      return;
    }
    ((this.rewardKey = t),
      (this.screen = "perk"),
      this.showTipOnce("perk", u("tipPerk")),
      (this.perkOffer = levelCards(e ? this.wave : this.level, e)),
      this.events.onPerk(this.perkOffer));
  }
  claimLevelReward(e, t) {
    if (this.screen !== "perk" || !this.perkOffer.includes(e)) return;
    const s = this.save.levelRewards && typeof this.save.levelRewards == "object"
      ? this.save.levelRewards
      : (this.save.levelRewards = {});
    if (s[this.rewardKey]) return;
    ((s[this.rewardKey] = { card: e, tier: t === "boost" ? "boost" : "free" }),
      this.events.onRewardClaimed?.());
    if (this.endless) {
      ((this.screen = "play"),
        (this.wave += 1),
        this.beginWave(),
        this.events.onHud());
      return;
    }
    this.finish(!0);
  }
  finish(e) {
    if (!e && !this.continueUsed && this.coreHp <= 0) {
      ((this.screen = "defeat"), this.events.onDefeat(this.crystalsEarned));
      return;
    }
    ((this.screen = e ? "victory" : "defeat"),
      e
        ? this.events.onVictory(this.crystalsEarned)
        : this.events.onDefeat(this.crystalsEarned));
  }
  continueRun() {
    if (this.continueUsed || this.screen !== "defeat") return !1;
    for (const e of this.enemies)
      e.dead || (e.x = Math.min(Me, Math.max(e.x, R.x + R.w * 0.55)));
    return (
      (this.continueUsed = !0),
      (this.coreHp = Math.max(1, Math.round(this.coreMax * 0.5))),
      (this.screen = "play"),
      (this.paused = !1),
      this.resetDrones(),
      this.events.onHud(),
      !0
    );
  }
  applyTile(e, t) {
    if (!this.selected) return !1;
    const s = this.units.find((d) => d.lane === e && d.col === t);
    if (this.selected === "recycle") {
      if (!s) return !1;
      const d = Math.round(s.invested * na);
      return (
        (this.energy += d),
        this.removeUnit(s),
        this.float(K(e, t).x, K(e, t).y - 20, `+${d}⚡`, "#ffe08a", 1),
        this.audio.place(),
        this.events.onHud(),
        !0
      );
    }
    const n = x[this.selected];
    if (!this.unitUnlocked(this.selected))
      return (this.toast(u("lockedWave")), !1);
    const fuseCost = s ? fusionCost(s, this.selected) : n.cost;
    if (this.energy < fuseCost) return (this.toast(u("needEnergy")), !1);
    if (!s)
      return (
        (this.energy -= n.cost),
        this.placeUnit(this.selected, e, t, n.cost),
        (this.selected = null),
        (this.cardHover = null),
        (this.pendingFuse = null),
        (this.pendingPlace = null),
        (this.dragId = null),
        this.updateHover(),
        this.audio.place(),
        this.events.onHud(),
        !0
      );
    const i = be(s.id, this.selected);
    if (!i) return (this.toast(u("occupied")), !1);
    if (this.fusionCd > 0) return (this.toast(u("fusionBusy")), !1);
    this.energy -= fuseCost;
    const r = s.invested + fuseCost;
    if (!re(s.id) && i === s.id) {
      const d = fuseBonusFor(s, this.selected);
      ((s.tier = (s.tier || 1) + 1),
        (s.traits = [...(s.traits || []), d.prop]),
        (s.bonusDamage = (s.bonusDamage || 0) + d.damage),
        (s.bonusRate = (s.bonusRate || 0) + d.rate),
        (s.bonusHp = (s.bonusHp || 0) + d.hp),
        (s.lastProp = d.prop),
        (s.invested = r),
        applyUnitSpec(s));
      const h = Math.round(
        x[s.id].hp * this.fx().unitHp * (1 + (this.fx().fusion - 1) * 0.5) * (1 + Math.min(0.8, s.bonusHp || 0) + Math.min(3, traitStacks(s, "guard")) * 0.05),
      );
      ((s.maxHp = h), (s.hp = Math.min(h, s.hp + Math.min(36, Math.round(h * 0.12)))), (s.flash = 1));
      this.noteFusion();
      ((this.fusionCd =
        (aa * this.perks.fusionMul) / (1 + (this.fx().fusion - 1) * 0.5)),
        (this.selected = null),
        (this.cardHover = null),
        (this.pendingFuse = null),
        (this.pendingPlace = null),
        this.audio.fusion(),
        this.burst(K(e, t).x, K(e, t).y, "#ffe08a", 16),
        this.ring(K(e, t).x, K(e, t).y, "#7af7ff"),
        this.float(
          K(e, t).x,
          K(e, t).y - 28,
          `${u("fuseTier")} ${s.tier} · ${fusePropLabel(d.prop, s.traits)}`,
          "#ffe08a",
          1.25,
        ),
        this.toast(`${u("fuseGained")}: ${fusePropLabel(d.prop, s.traits)}`),
        this.events.onHud());
      return !0;
    }
    this.removeUnit(s);
    const o = this.placeUnit(i, e, t, r);
    const d = fuseBonusFor(o, this.selected);
    ((o.traits = [d.prop]),
      (o.lastProp = d.prop),
      (o.bonusDamage = d.damage),
      (o.bonusRate = d.rate),
      (o.bonusHp = d.hp),
      applyUnitSpec(o));
    const h = Math.round(
      x[o.id].hp *
        this.fx().unitHp *
        (1 + (this.fx().fusion - 1) * 0.5) *
        (1 + Math.min(0.8, o.bonusHp || 0) + Math.min(3, traitStacks(o, "guard")) * 0.05),
    );
    ((o.maxHp = h), (o.hp = h), (o.flash = 1), this.noteFusion(),
      (this.fusionCd =
        (aa * this.perks.fusionMul) / (1 + (this.fx().fusion - 1) * 0.5)));
    const l = K(e, t);
    return (
      this.burst(l.x, l.y, "#ffe08a", 22),
      this.ring(l.x, l.y, "#7af7ff"),
      this.float(l.x, l.y - 28, u("hybridBurst"), "#ffe08a", 1.35),
      this.float(
        l.x,
        l.y - 48,
        `${u("fuseTier")} ${o.tier} · ${fusePropLabel(d.prop, o.traits)}`,
        "#9af6ff",
        1,
      ),
      (this.selected = null),
      (this.cardHover = null),
      (this.pendingFuse = null),
      (this.dragId = null),
      this.updateHover(),
      this.audio.fusion(),
      this.events.onDiscover(i),
      this.events.onHud(),
      !0
    );
  }
  placeUnit(e, t, s, n) {
    const i = x[e],
      r = Math.round(
        i.hp *
          this.fx().unitHp *
          (re(e) ? 1 : 1 + (this.fx().fusion - 1) * 0.5),
      ),
      o = {
        uid: this.uid++,
        id: e,
        lane: t,
        col: s,
        hp: r,
        maxHp: r,
        fireCd: 0.2,
        genCd: i.genInterval > 0 ? 1.2 : 0,
        recoil: 0,
        flash: 0.5,
        cheer: 0,
        invested: n,
        tier: re(e) ? 0 : 1,
        traits: [],
        lastProp: "",
        bonusDamage: 0,
        bonusRate: 0,
        bonusHp: 0,
      };
    return (applyUnitSpec(o), this.units.push(o), o);
  }
  removeUnit(e) {
    this.units = this.units.filter((s) => s.uid !== e.uid);
    const t = K(e.lane, e.col);
    this.burst(t.x, t.y, "#8aa0c8", 8);
  }
  updateHover() {
    if (
      ((this.hoverLabel = ""),
      (this.hoverOk = !1),
      !this.hover || !this.selected || this.screen !== "play")
    )
      return;
    const e = this.units.find(
      (s) => s.lane === this.hover.lane && s.col === this.hover.col,
    );
    if (this.selected === "recycle") {
      ((this.hoverOk = !!e), (this.hoverLabel = e ? u("recycle") : ""));
      return;
    }
    if (!e) {
      this.hoverOk = this.energy >= x[this.selected].cost;
      return;
    }
    const t = be(e.id, this.selected);
    t
      ? ((this.hoverOk =
          this.fusionCd <= 0 && this.energy >= fusionCost(e, this.selected)),
        (this.hoverLabel = `${u("fusionReady")} → ${re(e.id) ? ee(t) : ee(e.id) + " · " + u("fuseTier") + " " + ((e.tier || 1) + 1)} · ${fusionCost(e, this.selected)}⚡`))
      : (this.hoverLabel = u("occupied"));
  }
  tryCollect(e, t) {
    const s = this.orbs.find((n) => Math.hypot(n.x - e, n.y - t) < 34);
    return s
      ? (this.collectOrb(s),
        (this.orbs = this.orbs.filter((n) => n.life > 0)),
        !0)
      : !1;
  }
  collectOrb(e) {
    e.got ||
      ((e.got = !0),
      (this.energy += e.value),
      (this.guideCollected = !0),
      (e.life = 0),
      this.float(e.x, e.y - 10, `+${e.value}`, "#ffe08a", 1),
      this.audio.pickup(),
      this.events.onHud());
  }
  spawnOrb(e, t, s) {
    const n = Math.max(R.x + 36, Math.min(R.x + R.w - 36, e));
    const i = Math.max(R.y + 42, Math.min(R.y + R.h - 28, t));
    this.orbs.push({
      uid: this.uid++,
      x: n,
      y: i - 16,
      vy: 36,
      value: s,
      life: 12,
      bob: i,
    });
  }
  noteFusion() {
    this.fusionCount = (this.fusionCount || 0) + 1;
    if (this.fusionCount % 25 !== 0) return;
    const field = this.fieldBonus || { damage: 0, rate: 0 };
    field.damage = Math.min(0.08, (field.damage || 0) + 0.02);
    field.rate = Math.min(0.08, (field.rate || 0) + 0.02);
    this.fieldBonus = field;
    this.toast(`${u("rareFieldBonus")}. ${u("rareFieldHint")}`);
  }
  chainLightning(e, t, s, n, i, r) {
    this.chainLane = unitSpec(e).laneBound ? e.lane : null;
    const o = K(e.lane, e.col),
      l = [{ x: o.x, y: o.y - 10 }],
      d = new Set();
    let h = t,
      m = Math.max(1, n);
    for (; h && m > 0;) {
      (d.add(h.uid), l.push({ x: h.x, y: ne(h.lane) }));
      const v = this.rollDamage(s);
      (this.hurt(h, v.amount, v.crit),
        i > 0 && this.applySlow(h, i, r),
        (m -= 1),
        (h = this.nextChain(h, d)));
    }
    this.bolts.push({ points: l, life: 0.18 });
  }
  nextChain(e, t) {
    let s = null,
      n = 150 * Math.sqrt(this.fx().range);
    for (const i of this.enemies) {
      if (i.dead || t.has(i.uid) || Math.abs(i.lane - e.lane) > 1) continue;
      if (this.chainLane != null && i.lane !== this.chainLane) continue;
      const r = Math.hypot(i.x - e.x, (i.lane - e.lane) * 70);
      r < n && ((n = r), (s = i));
    }
    return s;
  }
  applySlow(e, t, s) {
    const n = this.fx().slow,
      i = t <= 0 ? 0 : 1 - Math.pow(1 - Math.min(0.95, t), n);
    ((e.slow = Math.max(e.slow, Math.min(Math.max(t, 0.8), i))),
      (e.slowT = Math.max(e.slowT, s * (1 + (n - 1) * 0.5))));
  }
  updateBoss(e, t) {
    const s = e.boss,
      n = (i) => s.traits.includes(i);
    if (
      (n("regen") &&
        e.hp < e.maxHp &&
        (e.hp = Math.min(e.maxHp, e.hp + e.maxHp * (s.regen || 0.006) * t)),
      !(e.freezeT > 0))
    ) {
      if (
        n("summons") &&
        ((e.spawnCd -= t),
        e.spawnCd <= 0 && ((e.spawnCd = s.abilityCd || 6), this.enemies.length < 45))
      ) {
        const i = Math.max(
          0,
          Math.min(4, e.lane + (Math.random() < 0.5 ? -1 : 1)),
        );
        (this.spawnEnemy("minibug", i, Math.max(Oe + 80, e.x)),
          this.burst(e.x, ne(e.lane), s.color, 10));
      }
      if (
        n("ranged") &&
        ((e.shotCd = (e.shotCd ?? 3) - t), (e.shotCd ?? 0) <= 0)
      ) {
        e.shotCd = s.shotCd || 2.6;
        const i = this.units
          .filter((r) => r.lane === e.lane && K(r.lane, r.col).x < e.x)
          .sort((r, o) => o.col - r.col)[0];
        const shot = (s.shotDamage || 28) * this.dmgMul();
        i &&
          ((i.hp -= shot),
          (i.flash = 0.8),
          this.projectiles.push({
            x: e.x,
            y: ne(e.lane),
            vx: -320,
            lane: e.lane,
            kind: "glitch",
            life: 1.4,
            damage: shot,
            slow: 0,
            slowTime: 0,
            freeze: 0,
            splash: !1,
            crit: !1,
            hostile: !0,
          }),
          i.hp <= 0 && this.removeUnit(i));
      }
      if (
        (n("freeze") || n("drain")) &&
        ((e.abilityCd = (e.abilityCd ?? 4) - t), (e.abilityCd ?? 0) <= 0)
      ) {
        if (((e.abilityCd = s.abilityCd || 6.5), n("freeze") && this.units.length)) {
          const i = this.units.filter((d) => d.lane === e.lane),
            r = i.length ? i : this.units,
            o = r[Math.floor(Math.random() * r.length)];
          o.frozenT = 2.5;
          const l = K(o.lane, o.col);
          (this.ring(l.x, l.y, "#9ef7ff"),
            this.float(l.x, l.y - 30, w("freeze"), "#9ef7ff", 0.8));
        }
        if (n("drain")) {
          const i = Math.min(Math.max(0, this.energy - 150), s.drain || 20);
          i > 0 &&
            ((this.energy -= i),
            this.float(
              e.x,
              ne(e.lane) - 40,
              "-" + Math.round(i) + "⚡",
              "#ffe08a",
              0.9,
            ),
            this.events.onHud());
        }
      }
    }
  }
  hurt(e, t, s, n = !1) {
    if (e.dead) return;
    (e.boss?.traits.includes("armor") && (t *= n ? 0.85 : 0.7),
      e.slowT > 0 &&
        this.fx().slow > 1 &&
        (t *= 1 + (this.fx().slow - 1) * 0.2));
    let i = t;
    if (e.shield > 0 && !n) {
      const r = Math.min(e.shield, i);
      ((e.shield -= r), (i -= r));
    } else e.shield > 0 && n && (e.shield = Math.max(0, e.shield - t * 0.45));
    ((e.hp -= i),
      (e.hitFlash = 0.7),
      this.float(
        e.x,
        ne(e.lane) - 24,
        `${s ? "★" : ""}${Math.round(t)}`,
        s ? "#ffe08a" : "#ffffff",
        s ? 1.2 : 1,
      ),
      e.id === "boss" && (this.shake = Math.max(this.shake, 3)),
      performance.now() - (this.lastHitSfx || 0) > (e.boss ? 70 : 48) &&
        ((this.lastHitSfx = performance.now()), this.audio.hit(!!s, !!e.boss)),
      e.hp <= 0 && this.kill(e, !0));
  }
  kill(e, t) {
    if (!e.dead) {
      if (
        ((e.dead = !0),
        this.burst(
          e.x,
          ne(e.lane),
          e.id === "boss" ? "#d080ff" : "#ff6a78",
          e.id === "boss" ? 28 : 12,
        ),
        t &&
          ((this.runKills += 1),
          (this.save.kills = (this.save.kills || 0) + 1),
          (this.energy += ie[e.id].reward),
          this.events.onHud()),
        e.id === "boss" &&
          ((this.shake = e.super ? 18 : 14),
          this.audio.bossDown(),
          this.ring(e.x, ne(e.lane), e.boss?.color || "#d080ff"),
          this.burst(e.x, ne(e.lane), "#ffe08a", 18),
          this.float(e.x, ne(e.lane) - 36, u("bossDown"), "#ffe08a", 1.25),
          this.toast(u("bossDown"))),
        e.super &&
          t &&
          ((this.save.crystals += 60 + (this.endless ? this.wave : this.level) * 5),
          (this.crystalsEarned += 60 + (this.endless ? this.wave : this.level) * 5),
          (this.save.rewardBoosts = (this.save.rewardBoosts || 0) + 1),
          this.toast(u("superReward")),
          this.events.onHud()),
        e.boss?.traits.includes("split"))
      )
        for (let s = -1; s <= 1; s++) {
          const n = Math.max(0, Math.min(4, e.lane + s));
          this.spawnEnemy(
            "minibug",
            n,
            Math.max(Oe + 60, e.x + 15 + Math.abs(s) * 12),
          );
        }
      e.id === "swarm" &&
        (this.spawnEnemy("minibug", e.lane, e.x + 12),
        this.spawnEnemy("minibug", e.lane, e.x - 10));
      for (const s of this.units) {
        if (!unitSpec(s).crystal) continue;
        const n = K(s.lane, s.col);
        Math.abs(s.lane - e.lane) <= 1 &&
          Math.abs(n.x - e.x) < 220 &&
          (this.spawnOrb(n.x + 8, n.y - 16, 12), (s.cheer = 1));
      }
    }
  }
  rollDamage(e, a) {
    const t = this.fx(),
      s = t.damage,
      n = 1 + this.perks.turretDamage,
      i = t.crit + this.perks.critBonus + (a ? unitSpec(a).critBonus || 0 : 0),
      r = Math.random() < i;
    return { amount: e * s * n * (r ? t.critDamage : 1), crit: r };
  }
  firstEnemyInLane(e, t) {
    let s = null;
    for (const n of this.enemies)
      n.dead || n.lane !== e || n.x < t || ((!s || n.x < s.x) && (s = n));
    return s;
  }
  nearestEnemy(e, t, s) {
    let n = null,
      i = s;
    for (const r of this.enemies) {
      if (r.dead || Math.abs(r.lane - t) > 1) continue;
      if (this.chainLane != null && r.lane !== this.chainLane) continue;
      const o = Math.hypot(r.x - e, (r.lane - t) * 80);
      o < i && ((i = o), (n = r));
    }
    return n;
  }
  blockerAhead(e) {
    let t = null,
      s = -1 / 0;
    for (const n of this.units) {
      if (n.lane !== e.lane || !unitSpec(n).blocks) continue;
      const i = K(n.lane, n.col).x;
      e.x <= i + 22 && e.x >= i - 8 && i > s && ((t = n), (s = i));
    }
    return t;
  }
  tickFx(e) {
    for (const t of this.particles)
      ((t.life -= e), (t.x += t.vx * e), (t.y += t.vy * e), (t.vy += 30 * e));
    this.particles = this.particles.filter((t) => t.life > 0);
    for (const t of this.floaters) ((t.life -= e), (t.y += t.vy * e));
    this.floaters = this.floaters.filter((t) => t.life > 0);
    for (const t of this.bolts) t.life -= e;
    this.bolts = this.bolts.filter((t) => t.life > 0);
  }
  burst(e, t, s, n) {
    for (let i = 0; i < n; i++) {
      const r = Math.random() * Math.PI * 2,
        o = 40 + Math.random() * 120;
      this.particles.push({
        x: e,
        y: t,
        vx: Math.cos(r) * o,
        vy: Math.sin(r) * o - 20,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 2 + Math.random() * 3,
        color: s,
        kind: Math.random() < 0.3 ? "shard" : "spark",
      });
    }
  }
  ring(e, t, s) {
    this.particles.push({
      x: e,
      y: t,
      vx: 0,
      vy: 0,
      life: 0.45,
      maxLife: 0.45,
      size: 18,
      color: s,
      kind: "ring",
    });
  }
  float(e, t, s, n, i) {
    this.floaters.push({
      x: e,
      y: t,
      text: s,
      color: n,
      life: 0.9,
      vy: -28,
      scale: i,
    });
  }
  refreshGuide() {
    ((this.coreLabel = `${u("coreHud")}: ${Math.max(0, Math.round((this.coreHp / Math.max(1, this.coreMax)) * 100))}%`),
      (this.coreTip = u("tipCore")),
      !(!this.tutorial || this.screen !== "play") &&
        (this.guideStep === 1 && this.units.some((e) => e.id === "energy")
          ? ((this.guideStep = 2),
            (this.guideHold = !0),
            (this.guideTile = { lane: 2, col: 2 }),
            this.enemies.some((e) => e.lane === 2) || this.spawnEnemy("bug", 2),
            this.events.onHud())
          : this.guideStep === 2 &&
              this.units.some((e) => e.id === "pulse" && e.lane === 2)
            ? ((this.guideStep = 3),
              (this.guideTile = null),
              this.orbs.length === 0 &&
                this.spawnOrb(K(2, 1).x, K(2, 1).y - 10, 25),
              this.events.onHud())
            : this.guideStep === 3 && this.guideCollected
              ? ((this.guideStep = 0),
                (this.guideHold = !1),
                this.events.onHud())
              : this.guideStep === 4 &&
                this.units.some((e) => e.id === "doublePlasma") &&
                ((this.guideStep = 0),
                (this.guideHold = !1),
                (this.guideTile = null),
                this.events.onHud())));
  }
  finishTutorial() {
    ((this.tutorial = !1),
      (this.guideStep = 0),
      (this.guideHold = !1),
      (this.guideTile = null));
  }
  showTipOnce(e, t) {
    this.tipsSeen.has(e) || (this.tipsSeen.add(e), this.showTip(t));
  }
  showTip(e) {
    ((this.tip = e), (this.tipT = 4.2), this.events.onHud());
  }
  toast(e) {
    ((this.message = e), (this.messageT = 1.6), this.events.onHud());
  }
  resetDrones() {
    this.drones = Array.from({ length: $e }, (e, t) => ({
      lane: t,
      ready: !0,
      active: !1,
      x: _e,
    }));
  }
  get boss() {
    return this.enemies.find((e) => e.id === "boss" && !e.dead) ?? null;
  }
}
function ss() {
  return {
    turretDamage: 0,
    cryoSplash: !1,
    fusionMul: 1,
    chainPlus: 0,
    critBonus: 0,
  };
}
function as() {
  const a = [...da],
    e = [];
  for (; e.length < 3 && a.length;) {
    const t = Math.floor(Math.random() * a.length);
    e.push(a.splice(t, 1)[0]);
  }
  return e;
}
function ns(a) {
  return a <= 1
    ? { hp: 0.55, speed: 0.48 }
    : a === 2
      ? { hp: 1, speed: 0.85 }
      : a === 3
        ? { hp: 1, speed: 0.95 }
        : a === 4
          ? { hp: 0.94, speed: 0.9 }
          : { hp: 1, speed: 1 };
}
function is(a, e = !1) {
  if (a === 1) {
    const i = [
      { t: 8, lane: 1, id: "bug" },
      { t: 13, lane: 2, id: "bug" },
      { t: 18, lane: 3, id: "bug" },
    ];
    return (e || i.unshift({ t: 2.2, lane: 2, id: "bug" }), i);
  }
  if (a === 2)
    return [
      { t: 2, lane: 2, id: "bug" },
      { t: 6, lane: 1, id: "bug" },
      { t: 10, lane: 3, id: "bug" },
      { t: 14, lane: 0, id: "spam" },
      { t: 18, lane: 4, id: "bug" },
      { t: 8, lane: 3, id: "sprinter" },
      { t: 12, lane: 2, id: "bug" },
      { t: 16, lane: 1, id: "sprinter" },
    ].sort((i, r) => i.t - r.t);
  const t = [],
    s = 6 + a * 3,
    n = 16 + Math.min(8, a * 0.8);
  for (let i = 0; i < s; i++) {
    const r = 1.2 + (i / s) * n,
      o = (i * 2 + a) % $e;
    let l = "bug";
    (a >= 2 && i % 4 === 3 && (l = "spam"),
      a >= 4 && i % 5 === 0 && (l = "miner"),
      a >= 3 && i % 4 === 1 && (l = "sprinter"),
      a >= 3 && i % 5 === 2 && (l = "hacker"),
      a >= 4 && i % 6 === 4 && (l = "swarm"),
      a >= 6 && i % 3 === 0 && (l = "spam"),
      a >= 7 && i % 3 === 0 && (l = "spam"),
      t.push({ t: r, lane: o, id: l }));
  }
  return (
    a >= 4 &&
      (t.push({ t: 3.2, lane: (a + 1) % $e, id: "sprinter" }),
      t.push({ t: 3.6, lane: (a + 1) % $e, id: "spam" })),
    (a === 5 || a === 10 || (a > 10 && a % 5 === 0)) &&
      (t.push({
        t: n * 0.55,
        lane: 2,
        id: "boss",
        super: a >= 15 && a % 10 === 5,
      }),
      t.push({ t: n * 0.55 + 1.5, lane: 1, id: "bug" }),
      t.push({ t: n * 0.55 + 1.5, lane: 3, id: "bug" })),
    t.sort((i, r) => i.t - r.t),
    t
  );
}
const xa = {
  rating: ["Рейтинг", "Leaderboard", "Liderlik"],
  resetZoom: ["Сбросить масштаб", "Reset zoom", "Yakınlaştırmayı sıfırla"],
  speed: [
    "Изменить скорость боя",
    "Change battle speed",
    "Savaş hızını değiştir",
  ],
  speedAd: [
    "Посмотри рекламу за вознаграждение, чтобы открыть скорость ×2",
    "Watch a rewarded ad to unlock ×2 speed",
    "×2 hızı açmak için ödüllü reklam izle",
  ],
  player: ["Игрок", "Player", "Oyuncu"],
  guest: ["Гость", "Guest", "Misafir"],
  account: ["Аккаунт Яндекса", "Yandex account", "Yandex hesabı"],
  nickTitle: ["Ник игрока", "Player nickname", "Oyuncu adı"],
  nickYandex: [
    "В общем рейтинге отображается имя из Яндекс ID. Этот ник будет показан в игре, если имя недоступно.",
    "The shared leaderboard shows your Yandex ID name. This nickname is used when your name is unavailable.",
    "Ortak liderlik tablosunda Yandex ID adın gösterilir. Adın kullanılamıyorsa bu ad kullanılır.",
  ],
  nickLocal: [
    "Введи ник, который будет отображаться в рейтинге.",
    "Enter the nickname to show on the leaderboard.",
    "Liderlik tablosunda gösterilecek adı gir.",
  ],
  save: ["Сохранить", "Save", "Kaydet"],
  shopYandex: [
    "Постоянные улучшения восстанавливаются автоматически.",
    "Permanent upgrades are restored automatically.",
    "Kalıcı geliştirmeler otomatik olarak geri yüklenir.",
  ],
  shopUnavailable: [
    "Покупки сейчас недоступны. Попробуй открыть магазин позже.",
    "Purchases are currently unavailable. Please open the shop again later.",
    "Satın alımlar şu anda kullanılamıyor. Lütfen mağazayı daha sonra tekrar aç.",
  ],
  shopPlaygama: [
    "Покупки сейчас недоступны. Можно продолжать играть и проходить уровни без них.",
    "Purchases are unavailable right now. You can keep playing and finish levels without them.",
    "Satın alımlar şu anda yok. Onlarsız oynamaya ve bölümleri bitirmeye devam edebilirsin.",
  ],
  byScore: ["По очкам", "By score", "Puana göre"],
  byWave: ["По уровню", "By level", "Bölüme göre"],
  byUpgrades: ["По прокачке", "By upgrades", "Geliştirmeler"],
  ratingYandex: [
    "Общий рейтинг игроков Яндекс ID",
    "Shared leaderboard of Yandex ID players",
    "Yandex ID oyuncularının ortak liderlik tablosu",
  ],
  ratingGuest: [
    "Войди через Яндекс ID, чтобы попасть в общий рейтинг и сохранять прогресс в облаке.",
    "Sign in with Yandex ID to join the shared leaderboard and save your progress in the cloud.",
    "Ortak liderlik tablosuna katılmak ve ilerlemeni buluta kaydetmek için Yandex ID ile giriş yap.",
  ],
  ratingLocal: [
    "Локальный + сезонный рейтинг (🤖 — боты сезона)",
    "Local seasonal leaderboard (🤖 — seasonal bots)",
    "Yerel sezon liderlik tablosu (🤖 — sezon botları)",
  ],
  ratingPlaygama: [
    "Локальный сезонный рейтинг. Имена с меткой бота — сезонные соперники.",
    "Local seasonal leaderboard. Names marked as bots are seasonal rivals.",
    "Yerel sezon liderlik tablosu. Bot diye işaretlenen adlar sezon rakipleridir.",
  ],
  login: [
    "Войти через Яндекс ID",
    "Sign in with Yandex ID",
    "Yandex ID ile giriş yap",
  ],
  ratingEmpty: [
    "Записей пока нет или рейтинг временно недоступен.",
    "No entries yet, or the leaderboard is temporarily unavailable.",
    "Henüz kayıt yok veya liderlik tablosu geçici olarak kullanılamıyor.",
  ],
  loading: ["Загрузка…", "Loading…", "Yükleniyor…"],
  bestWave: ["Достигнутый уровень", "Highest level", "Ulaşılan bölüm"],
  bestScore: ["Лучший счёт", "Best score", "En iyi puan"],
  upgrades: ["Прокачка", "Upgrades", "Geliştirmeler"],
  hybrids: ["Гибриды", "Hybrids", "Hibritler"],
  kills: ["Вирусов побеждено", "Viruses defeated", "Yenilen virüsler"],
};
function H(a) {
  const e = Et();
  return xa[a][e === "en" ? 1 : e === "tr" ? 2 : 0];
}
function Ms(a, e) {
  const t = () => {
    const s = a.getContext("2d");
    if (!s) return;
    const n = Math.min(2, window.devicePixelRatio || 1),
      i = 64;
    ((a.width = i * n),
      (a.height = i * n),
      s.setTransform(n, 0, 0, n, 0, 0),
      s.clearRect(0, 0, i, i));
    const r = x[e],
      o = at(e),
      l = ks(e),
      d = s.createRadialGradient(32, 34, 4, 32, 34, 29);
    if (
      (o
        ? (d.addColorStop(0, "rgba(255, 224, 120, 0.55)"),
          d.addColorStop(0.55, rs(r.color, 0.34)),
          d.addColorStop(1, "rgba(0, 0, 0, 0)"))
        : (d.addColorStop(0, rs(r.color, 0.32)),
          d.addColorStop(1, "rgba(0, 0, 0, 0)")),
      (s.fillStyle = d),
      s.beginPath(),
      s.arc(32, 34, 29, 0, Math.PI * 2),
      s.fill(),
      (s.fillStyle = "rgba(0, 0, 0, 0.34)"),
      s.beginPath(),
      s.ellipse(32, 57, 17, 4.5, 0, 0, Math.PI * 2),
      s.fill(),
      o &&
        (s.save(),
        (s.strokeStyle = "rgba(255, 214, 92, 0.9)"),
        (s.lineWidth = 2),
        s.beginPath(),
        s.arc(32, 33, 27, 0, Math.PI * 2),
        s.stroke(),
        s.restore()),
      ue(l)
        ? s.drawImage(l, o ? 3 : 4, o ? 3 : 4, o ? 54 : 56, o ? 54 : 56)
        : l.addEventListener("load", t, { once: !0 }),
      o)
    ) {
      const h = As(o[1]),
        m = () => {
          (s.save(),
            (s.fillStyle = "rgba(12, 16, 40, 0.92)"),
            s.beginPath(),
            s.arc(49, 49, 13, 0, Math.PI * 2),
            s.fill(),
            (s.strokeStyle = "#ffd15a"),
            (s.lineWidth = 2),
            s.stroke(),
            s.beginPath(),
            s.arc(49, 49, 11.5, 0, Math.PI * 2),
            s.clip(),
            ue(h) && s.drawImage(h, 37, 37, 24, 24),
            s.restore(),
            Ta(s, 53, 12, 5.5, "#ffe47a"));
        };
      ue(h) ? m() : h.addEventListener("load", t, { once: !0 });
    }
  };
  t();
}
function Ta(a, e, t, s, n) {
  (a.save(), (a.fillStyle = n), a.beginPath());
  for (let i = 0; i < 8; i++) {
    const r = (i * Math.PI) / 4,
      o = i % 2 === 0 ? s : s * 0.42,
      l = e + Math.cos(r) * o,
      d = t + Math.sin(r) * o;
    i === 0 ? a.moveTo(l, d) : a.lineTo(l, d);
  }
  (a.closePath(), a.fill(), a.restore());
}
function rs(a, e) {
  const t = a.replace("#", "");
  if (t.length !== 6) return `rgba(120, 220, 255, ${e})`;
  const s = parseInt(t.slice(0, 2), 16),
    n = parseInt(t.slice(2, 4), 16),
    i = parseInt(t.slice(4, 6), 16);
  return `rgba(${s}, ${n}, ${i}, ${e})`;
}
function We(a) {
  return Object.values(a.upgrades).reduce((e, t) => e + t, 0);
}
function La(a, e) {
  return e === "score" ? a.bestScore : e === "wave" ? a.bestWave : We(a);
}
const Ba = [
  [["Нейро-Лис", "Neuro Fox", "Nöro Tilki"], 14200, 13, 31],
  [["КиберБарс", "Cyber Bars", "Siber Bars"], 12650, 12, 28],
  [["Глитч-Хантер", "Glitch Hunter", "Glitch Avcısı"], 11100, 11, 26],
  [["Байт-Самурай", "Byte Samurai", "Bayt Samuray"], 9800, 10, 24],
  [["Пиксель-Рысь", "Pixel Lynx", "Piksel Vaşak"], 8650, 9, 21],
  [["ТурбоДрон", "Turbo Drone", "Turbo Dron"], 7400, 8, 18],
  [["Квант-Кот", "Quantum Cat", "Kuantum Kedi"], 6300, 7, 16],
  [["Неон-Ёж", "Neon Hedgehog", "Neon Kirpi"], 5250, 6, 13],
  [["Сервер-Волк", "Server Wolf", "Sunucu Kurt"], 4300, 5, 11],
  [["Бит-Сова", "Bit Owl", "Bit Baykuş"], 3500, 5, 9],
  [["Ром-Панда", "Rom Panda", "Rom Panda"], 2750, 4, 7],
  [["Чип-Енот", "Chip Raccoon", "Çip Rakun"], 2100, 3, 5],
  [["Вольт-Мышь", "Volt Mouse", "Volt Fare"], 1500, 3, 4],
  [["Кэш-Белка", "Cache Squirrel", "Önbellek Sincap"], 950, 2, 2],
  [["Лаг-Жук", "Lag Beetle", "Lag Böceği"], 520, 1, 1],
];
async function Ca(a, e, t) {
  const langIndex = Et() === "en" ? 1 : Et() === "tr" ? 2 : 0;
  const n = [
    ...Ba.map(([l, d, h, m]) => ({
      name: l[langIndex],
      score: e === "score" ? d : e === "wave" ? h : m,
      bot: !0,
    })),
    { name: t, score: La(a, e), bot: !1, me: !0 },
  ];
  n.sort((l, d) => d.score - l.score);
  const i = n.map((l, d) => ({
      rank: d + 1,
      name: l.name,
      score: l.score,
      me: "me" in l,
      bot: l.bot,
    })),
    r = i.slice(0, 15),
    o = i.find((l) => l.me);
  return (o && !r.includes(o) && r.push(o), r);
}
function za(a) {
  return [
    { label: H("bestWave"), value: String(a.bestWave) },
    { label: H("bestScore"), value: String(a.bestScore) },
    { label: H("upgrades"), value: String(We(a)) },
    { label: H("hybrids"), value: a.discovered.length + " / " + Gt.length },
    { label: H("kills"), value: String(a.kills) },
  ];
}
const Be = 1280,
  Ce = 720,
  Rs = 850,
  xs = -165.88010899182564,
  Ts = 284,
  Ls = 252.23069936421436,
  Bs = 194,
  Mt = -0.22797456857402362,
  Ze = 108,
  Xe = 336;
function B(a, e) {
  const t = Mt * e + 1,
    s = (Rs * a + xs * e + Ts) / t,
    n = (Ls * e + Bs) / t,
    i = 0.8 + 0.3 * V(e, 0, 1.15);
  return { x: s, y: n, scale: i };
}
function playBounds(tight = false) {
  const pts = [B(0, 0), B(1, 0), B(0, 1), B(1, 1)];
  let minX = Ze - (tight ? 58 : 78),
    maxX = Ze + (tight ? 58 : 78),
    minY = Xe - (tight ? 70 : 120),
    maxY = Xe + (tight ? 48 : 78);
  for (const p of pts) {
    ((minX = Math.min(minX, p.x - (tight ? 4 : 8))),
      (maxX = Math.max(maxX, p.x + (tight ? 6 : 18))),
      (minY = Math.min(minY, p.y - (tight ? 2 : 28))),
      (maxY = Math.max(maxY, p.y + (tight ? 4 : 36))));
  }
  return { minX, maxX, minY, maxY, w: maxX - minX, h: maxY - minY };
}
function hudInsets() {
  const hud = document.querySelector("#hud");
  const hidden = !hud || hud.classList.contains("hidden");
  const portrait = window.innerHeight >= window.innerWidth;
  let top = portrait ? 168 : 8,
    bottom = portrait ? 64 : 8,
    left = 8,
    right = 8;
  if (!hidden) {
    const topbar = hud.querySelector(".topbar");
    const cards = hud.querySelector(".cards");
    const bar = hud.querySelector(".bottombar");
    const pad = portrait ? 6 : 2;
    if (topbar) top = Math.max(top, topbar.getBoundingClientRect().bottom + pad);
    if (cards && getComputedStyle(cards).display !== "none")
      top = Math.max(top, cards.getBoundingClientRect().bottom + pad);
    if (bar && getComputedStyle(bar).display !== "none")
      bottom = Math.max(bottom, window.innerHeight - bar.getBoundingClientRect().top + pad);
  }
  if (portrait) top += 46;
  return { top, bottom, left, right };
}
function Ea(a, e) {
  const t = Ls - e * Mt,
    s = (e - Bs) / t,
    n = Mt * s + 1;
  return { u: (a * n - xs * s - Ts) / Rs, v: s };
}
function te(a) {
  return (a - R.x) / (Nt * 9);
}
function os(a) {
  return (a - R.y) / R.h;
}
class Ga {
  constructor(e, t) {
    p(this, "canvas");
    p(this, "ctx");
    p(this, "labels");
    p(this, "tintCanvas");
    p(this, "tintCtx");
    p(this, "width", 1280);
    p(this, "height", 720);
    p(this, "dpr", 1);
    p(this, "baseScale", 1);
    p(this, "zoom", 1);
    p(this, "scale", 1);
    p(this, "offX", 0);
    p(this, "offY", 0);
    p(this, "sway", { x: 0, y: 0 });
    p(this, "targetSway", { x: 0, y: 0 });
    p(this, "pan", { x: 0, y: 0 });
    p(this, "seenHybrids", new Set());
    p(this, "hybridPop", new Map());
    p(this, "fusionFx", []);
    p(this, "dying", []);
    p(this, "sparks", []);
    p(this, "lastEnemies", new Map());
    p(this, "lastBots", new Map());
    p(this, "bossStompPhase", 0);
    p(this, "hpNodes", new Map());
    p(this, "fuseBadges", new Map());
    p(this, "floaterNodes", []);
    p(this, "coreLabel");
    p(this, "hoverLabel");
    p(this, "lastOrbHits", []);
    p(this, "lastBotAt", new Map());
    this.canvas = e;
    const s = e.getContext("2d", { alpha: !1 });
    if (!s) throw new Error("2D canvas context unavailable");
    ((this.ctx = s),
      (this.labels = t),
      (this.tintCanvas = document.createElement("canvas")),
      (this.tintCanvas.width = 256),
      (this.tintCanvas.height = 256),
      (this.tintCtx = this.tintCanvas.getContext("2d")),
      (this.coreLabel = document.createElement("div")),
      (this.coreLabel.className = "core-label"),
      (this.hoverLabel = document.createElement("div")),
      (this.hoverLabel.className = "hover-label"),
      this.labels.append(this.coreLabel, this.hoverLabel));
  }
  resize(e, t, s) {
    ((this.width = Math.max(1, e)),
      (this.height = Math.max(1, t)),
      (this.dpr = Math.min(2, s || 1)),
      (this.canvas.width = Math.round(this.width * this.dpr)),
      (this.canvas.height = Math.round(this.height * this.dpr)),
      (this.canvas.style.width = this.width + "px"),
      (this.canvas.style.height = this.height + "px"),
      this.updateViewport(0, 0));
  }
  setPointer(e, t) {
    ((this.targetSway.x = V(e, -0.5, 0.5)),
      (this.targetSway.y = V(t, -0.5, 0.5)));
  }
  getZoom() {
    return this.zoom;
  }
  isZoomed() {
    return Math.abs(this.zoom - 1) > 0.05;
  }
  zoomAt(e, t, s) {
    const n = V(this.zoom * e, 0.75, 2);
    Math.abs(n - this.zoom) < 1e-4 ||
      ((this.zoom = n),
      (this.pan.x = 0),
      (this.pan.y = 0),
      this.updateViewport(0, 0));
  }
  resetZoom() {
    ((this.zoom = 1),
      (this.pan.x = 0),
      (this.pan.y = 0),
      this.updateViewport(0, 0));
  }
  nudgePan(e, t) {}
  resetPan() {
    ((this.pan.x = 0), (this.pan.y = 0), this.updateViewport(0, 0));
  }
  updateViewport(e, t) {
    const compact = this.width < 980 || this.height < 600;
    const n = this.width / Math.max(1, this.height) < 1,
      i = Math.max(this.width / Be, this.height / Ce);
    if (compact && this.zoom <= 1.05) {
      const portrait = this.height > this.width,
        b = playBounds(!portrait),
        inset = hudInsets(),
        freeW = Math.max(80, this.width - inset.left - inset.right),
        freeH = Math.max(80, this.height - inset.top - inset.bottom);
      this.baseScale = Math.min(freeW / b.w, freeH / b.h);
      if (!portrait) {
        const cover = Math.max(this.width / Be, this.height / Ce);
        const gridH = 384 * cover;
        const gridW = 1101 * cover;
        if (gridH <= freeH + 10 && gridW <= freeW + 10)
          this.baseScale = Math.max(this.baseScale, cover);
      }
      this.scale = this.baseScale * this.zoom;
      const left = inset.left + (freeW - b.w * this.scale) / 2,
        top = portrait
          ? inset.top + Math.max(4, (freeH - b.h * this.scale) * 0.28)
          : inset.top + (freeH - b.h * this.scale) / 2;
      ((this.pan.x = 0),
        (this.pan.y = 0),
        (this.offX = left - b.minX * this.scale + e),
        (this.offY = top - b.minY * this.scale + t));
      return;
    }
    this.baseScale = n ? (this.width - 10) / Rs : i;
    this.scale = this.baseScale * this.zoom;
    const o = (this.width - Be * this.scale) * 0.5;
    let l = (this.height - Ce * this.scale) * 0.5;
    const d = Math.max(0, (Be * this.scale - this.width) * 0.5),
      h = Math.max(0, (Ce * this.scale - this.height) * 0.5);
    ((this.pan.x = V(this.pan.x, -d, d)), (this.pan.y = V(this.pan.y, -h, h)));
    const m = this.zoom > 1.05 ? 0 : 1;
    ((this.offX = o + this.pan.x - this.sway.x * 10 * m + e),
      (this.offY = l + this.pan.y - this.sway.y * 6 * m + t));
  }
  arenaToScreen(e, t) {
    return { x: this.offX + e * this.scale, y: this.offY + t * this.scale };
  }
  screenToArena(e, t) {
    return { x: (e - this.offX) / this.scale, y: (t - this.offY) / this.scale };
  }
  pick(e, t) {
    const s = this.canvas.getBoundingClientRect(),
      x = s.width ? ((e - s.left) * this.width) / s.width : e - s.left,
      y = s.height ? ((t - s.top) * this.height) / s.height : t - s.top,
      n = this.screenToArena(x, y);
    let orb = null,
      orbD = we() ? 56 : 40;
    for (const o of this.lastOrbHits) {
      const d = Math.hypot(n.x - o.ax, n.y - o.ay);
      d < orbD && ((orbD = d), (orb = o.uid));
    }
    const tile = this.tileAt(n.x, n.y);
    if (orb != null)
      return { tile, orb, unit: tile ? (this.lastBotAt.get(tile.lane + ":" + tile.col) ?? null) : null };
    if (tile) {
      const d = this.lastBotAt.get(tile.lane + ":" + tile.col) ?? null;
      return { tile, orb: null, unit: d };
    }
    return { tile: null, orb: null, unit: null };
  }
  tileAt(e, t) {
    const { u: s, v: n } = Ea(e, t);
    if (s >= -0.02 && s <= 1.02 && n >= -0.02 && n <= 1.02) {
      return {
        lane: Math.min(4, Math.max(0, Math.floor(V(n, 0, 0.999) * 5))),
        col: Math.min(8, Math.max(0, Math.floor(V(s, 0, 0.999) * 9))),
      };
    }
    let i = null,
      r = 1 / 0;
    for (let o = 0; o < 5; o++)
      for (let l = 0; l < 9; l++) {
        const d = B((l + 0.5) / 9, (o + 0.5) / 5),
          h = Math.hypot(e - d.x, t - d.y),
          m = 58 * d.scale;
        h < r && h <= m && ((r = h), (i = { lane: o, col: l }));
      }
    return i;
  }
  render(e, t) {
    const s = e.time;
    ((this.sway.x += (this.targetSway.x - this.sway.x) * Math.min(1, t * 6)),
      (this.sway.y += (this.targetSway.y - this.sway.y) * Math.min(1, t * 6)));
    let n = 0;
    const i = e.enemies.find((m) => m.id === "boss" && !m.dead);
    if (i && !i.chewing && i.freezeT <= 0) {
      const m = Math.floor(this.bossStompPhase);
      ((this.bossStompPhase += t * 1.9),
        Math.floor(this.bossStompPhase) > m && (n = 4.5));
    }
    const r = Math.min(14, e.shake * 0.9 + n),
      o = r > 0.1 ? (Math.random() - 0.5) * r * 2 : 0,
      l = r > 0.1 ? (Math.random() - 0.5) * r * 2 : 0;
    (this.updateViewport(o, l), this.updateEffects(e, t));
    const d = this.ctx;
    (d.setTransform(this.dpr, 0, 0, this.dpr, 0, 0),
      (d.fillStyle = "#080c1f"),
      d.fillRect(0, 0, this.width, this.height),
      d.save(),
      d.translate(this.offX, this.offY),
      d.scale(this.scale, this.scale));
    const h = ua();
    (ue(h) && d.drawImage(h, 0, 0, Be, Ce),
      this.drawCoreAura(d, e, s),
      this.drawFloorOverlays(d, e, s),
      this.drawDrones(d, e, s),
      this.drawCharacters(d, e, s),
      this.drawProjectiles(d, e),
      this.drawBolts(d, e),
      this.drawFusionFx(d),
      this.drawOrbs(d, e, s),
      this.drawParticles(d, e),
      d.restore(),
      this.syncLabels(e, s));
  }
  updateEffects(e, t) {
    const s = new Set();
    this.lastBotAt.clear();
    for (const i of e.units) {
      (s.add(i.uid), this.lastBotAt.set(i.lane + ":" + i.col, i.uid));
      const r = B((i.col + 0.5) / 9, (i.lane + 0.72) / 5);
      if (
        (this.lastBots.set(i.uid, {
          id: i.id,
          ax: r.x,
          ay: r.y,
          size: 102 * r.scale,
        }),
        !re(i.id) && !this.seenHybrids.has(i.uid))
      ) {
        (this.seenHybrids.add(i.uid), this.hybridPop.set(i.uid, 0.55));
        const o = at(i.id),
          l = o ? x[o[0]].color : "#ffd15a",
          d = o ? x[o[1]].color : "#7af7ff";
        (this.fusionFx.push({
          lane: i.lane,
          col: i.col,
          life: 0.75,
          maxLife: 0.75,
          colorA: l,
          colorB: d,
        }),
          this.spawnSparks(r.x, r.y - 26, "#ffe08a", 16, 150),
          this.spawnSparks(r.x, r.y - 26, l, 10, 120),
          this.spawnSparks(r.x, r.y - 26, d, 10, 120));
      }
    }
    for (const [i, r] of this.lastBots)
      s.has(i) ||
        (this.spawnSparks(r.ax, r.ay - 28, "#ffe08a", 12, 110),
        this.lastBots.delete(i),
        this.hybridPop.delete(i));
    for (const [i, r] of this.hybridPop) {
      const o = r - t;
      o <= 0 ? this.hybridPop.delete(i) : this.hybridPop.set(i, o);
    }
    const n = new Set();
    for (const i of e.enemies) {
      n.add(i.uid);
      const r = B(te(i.x), (i.lane + 0.72) / 5),
        o = ie[i.id],
        l = i.boss
          ? 112 * i.boss.size
          : i.id === "boss"
            ? 156
            : i.id === "minibug"
              ? 68
              : 96 * Math.sqrt(o.scale);
      this.lastEnemies.set(i.uid, {
        id: i.id,
        ax: r.x,
        ay: r.y,
        size: l * r.scale,
        boss: i.boss,
      });
    }
    for (const [i, r] of this.lastEnemies)
      if (!n.has(i)) {
        const o = (r.boss ? it(r.boss) : null) ?? nt(r.id),
          l =
            r.id === "boss"
              ? "#ff4fd8"
              : r.id === "sprinter"
                ? "#a6ff4a"
                : r.id === "miner"
                  ? "#ffaa3a"
                  : "#ff5a8a";
        (this.dying.push({
          img: o,
          ax: r.ax,
          ay: r.ay,
          size: r.size,
          life: 0.48,
          maxLife: 0.48,
          spin: (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 5),
          color: l,
        }),
          this.spawnSparks(
            r.ax,
            r.ay - r.size * 0.35,
            l,
            r.id === "boss" ? 26 : 12,
            r.id === "boss" ? 190 : 125,
          ),
          this.spawnSparks(r.ax, r.ay - r.size * 0.35, "#ffffff", 6, 95),
          this.lastEnemies.delete(i));
      }
    for (const i of this.fusionFx) i.life -= t;
    this.fusionFx = this.fusionFx.filter((i) => i.life > 0);
    for (const i of this.dying) ((i.life -= t), (i.ay -= t * 75));
    this.dying = this.dying.filter((i) => i.life > 0);
    for (const i of this.sparks)
      ((i.life -= t),
        (i.ax += i.vx * t),
        (i.ay += i.vy * t),
        (i.vy += 190 * t));
    ((this.sparks = this.sparks.filter((i) => i.life > 0)),
      (this.lastOrbHits = e.orbs.map((i) => {
        const r = B(te(i.x), V(os(i.y), 0.06, 0.94));
        return {
          uid: i.uid,
          ax: r.x,
          ay: r.y - 26 * r.scale + Math.sin(e.time * 5.2 + i.bob) * 5,
        };
      })));
  }
  spawnSparks(e, t, s, n, i) {
    for (let r = 0; r < n; r++) {
      const o = Math.random() * Math.PI * 2,
        l = i * (0.35 + Math.random() * 0.75),
        d = 0.35 + Math.random() * 0.3;
      this.sparks.push({
        ax: e,
        ay: t,
        vx: Math.cos(o) * l,
        vy: Math.sin(o) * l - 55,
        life: d,
        maxLife: d,
        size: 3 + Math.random() * 4.5,
        color: s,
      });
    }
  }
  drawCoreAura(e, t, s) {
    const n = V(t.coreHp / Math.max(1, t.coreMax), 0, 1),
      i = 0.75 + Math.sin(s * 3.5) * 0.25,
      r = n < 0.3 ? "255, 80, 120" : "70, 225, 255";
    (e.save(), (e.globalCompositeOperation = "lighter"));
    const o = e.createRadialGradient(Ze, Xe, 8, Ze, Xe, 86 * i);
    (o.addColorStop(0, "rgba(" + r + ", 0.34)"),
      o.addColorStop(0.6, "rgba(" + r + ", 0.12)"),
      o.addColorStop(1, "rgba(" + r + ", 0)"),
      (e.fillStyle = o),
      e.beginPath(),
      e.arc(Ze, Xe, 86 * i, 0, Math.PI * 2),
      e.fill(),
      e.restore());
    const d = 78,
      h = 8,
      m = Ze - d / 2,
      v = Xe + 46;
    (e.save(),
      (e.fillStyle = "rgba(6, 10, 24, 0.82)"),
      e.fillRect(m - 2, v - 2, d + 4, h + 4),
      (e.fillStyle = n < 0.3 ? "#ff5d6e" : "#5cf0c8"),
      e.fillRect(m, v, d * n, h),
      (e.strokeStyle = "rgba(122, 240, 255, 0.7)"),
      e.lineWidth = 1.5,
      e.strokeRect(m - 2, v - 2, d + 4, h + 4),
      e.restore());
  }
  drawTileQuad(e, t, s, n, i, r = 2.5) {
    const o = s / 9 + 0.005,
      l = (s + 1) / 9 - 0.005,
      d = t / 5 + 0.008,
      h = (t + 1) / 5 - 0.008,
      m = B(o, d),
      v = B(l, d),
      k = B(l, h),
      L = B(o, h);
    (e.beginPath(),
      e.moveTo(m.x, m.y),
      e.lineTo(v.x, v.y),
      e.lineTo(k.x, k.y),
      e.lineTo(L.x, L.y),
      e.closePath(),
      n && ((e.fillStyle = n), e.fill()),
      i && ((e.strokeStyle = i), (e.lineWidth = r), e.stroke()));
  }
  drawFloorOverlays(e, t, s) {
    for (const r of t.units)
      if (x[r.id].auraSpeed > 0) {
        const o = 0.14 + Math.sin(s * 4.5 + r.uid) * 0.06;
        for (let h = -1; h <= 1; h++)
          for (let m = -1; m <= 1; m++) {
            const v = r.lane + h,
              k = r.col + m;
            v < 0 ||
              v >= 5 ||
              k < 0 ||
              k >= 9 ||
              this.drawTileQuad(
                e,
                v,
                k,
                "rgba(255,90,214," + o.toFixed(3) + ")",
                "rgba(255,130,235," + (o * 2.4).toFixed(3) + ")",
                1.6,
              );
          }
        const l = B((r.col + 0.5) / 9, (r.lane + 0.55) / 5);
        (e.save(),
          (e.globalCompositeOperation = "lighter"),
          (e.strokeStyle = "rgba(255, 110, 230, 0.72)"),
          (e.lineWidth = 3));
        const d = (46 + Math.sin(s * 5) * 5) * l.scale;
        (e.beginPath(),
          e.ellipse(l.x, l.y + 8, d, d * 0.42, 0, 0, Math.PI * 2),
          e.stroke(),
          e.restore());
      }
    const n = new Set();
    if (t.fusionFocus()) {
      const r = 0.55 + Math.sin(s * 7) * 0.35;
      for (const o of t.compatibleUnits()) {
        (n.add(o.lane + ":" + o.col),
          this.drawTileQuad(
            e,
            o.lane,
            o.col,
            "rgba(255,212,84," + (0.18 + r * 0.16).toFixed(3) + ")",
            "rgba(255,224,102," + (0.75 + r * 0.25).toFixed(3) + ")",
            3.4,
          ));
        const l = B((o.col + 0.5) / 9, (o.lane + 0.65) / 5);
        (e.save(),
          (e.globalCompositeOperation = "lighter"),
          (e.strokeStyle =
            "rgba(255,230,120," + (0.5 + r * 0.45).toFixed(3) + ")"),
          (e.lineWidth = 2.5));
        const d = (36 + Math.sin(s * 7 + o.uid) * 4) * l.scale;
        (e.beginPath(),
          e.ellipse(l.x, l.y + 4, d, d * 0.38, 0, 0, Math.PI * 2),
          e.stroke(),
          e.restore());
      }
    }
    if (t.guideTile) {
      const r = 0.55 + Math.sin(s * 8) * 0.45;
      this.drawTileQuad(
        e,
        t.guideTile.lane,
        t.guideTile.col,
        "rgba(90,255,195," + (0.22 + r * 0.2).toFixed(3) + ")",
        "rgba(255,240,120," + (0.8 + r * 0.2).toFixed(3) + ")",
        4,
      );
      const o = B((t.guideTile.col + 0.5) / 9, (t.guideTile.lane + 0.25) / 5),
        l = Math.sin(s * 7) * 7;
      (e.save(),
        (e.fillStyle = "#ffe57a"),
        (e.strokeStyle = "#161028"),
        (e.lineWidth = 2.5),
        e.beginPath(),
        e.moveTo(o.x, o.y - 12 + l),
        e.lineTo(o.x - 13, o.y - 30 + l),
        e.lineTo(o.x + 13, o.y - 30 + l),
        e.closePath(),
        e.fill(),
        e.stroke(),
        e.restore());
    }
    if (t.inspectUid != null) {
      const r = t.units.find((o) => o.uid === t.inspectUid);
      r &&
        this.drawTileQuad(
          e,
          r.lane,
          r.col,
          "rgba(110, 235, 255, 0.16)",
          "rgba(125, 245, 255, 0.9)",
          3,
        );
    }
    if (t.hover) {
      const r = n.has(t.hover.lane + ":" + t.hover.col),
        o = r
          ? "rgba(255, 224, 96, 0.34)"
          : t.hoverOk
            ? "rgba(95, 255, 215, 0.24)"
            : "rgba(255, 85, 115, 0.28)",
        l = r ? "#ffe985" : t.hoverOk ? "#7dfce8" : "#ff6b8a";
      this.drawTileQuad(e, t.hover.lane, t.hover.col, o, l, 3.2);
    }
  }
  drawDrones(e, t, s) {
    for (const n of t.drones) {
      if (!n.ready && !n.active) continue;
      const i = n.active ? te(n.x) : te(_e),
        r = B(i, (n.lane + 0.56) / 5),
        o = Math.sin(s * 5 + n.lane) * 3.5,
        l = r.scale;
      if (
        (e.save(),
        (e.fillStyle = "rgba(0, 0, 0, 0.36)"),
        e.beginPath(),
        e.ellipse(r.x, r.y + 10 * l, 20 * l, 6.5 * l, 0, 0, Math.PI * 2),
        e.fill(),
        e.translate(r.x, r.y - 10 * l + o),
        e.scale(l, l),
        n.active)
      ) {
        (e.save(), (e.globalCompositeOperation = "lighter"));
        const d = e.createLinearGradient(-44, 0, -14, 0);
        (d.addColorStop(0, "rgba(255,110,40,0)"),
          d.addColorStop(0.6, "rgba(255,190,60,0.85)"),
          d.addColorStop(1, "rgba(180,250,255,1)"),
          (e.fillStyle = d),
          e.beginPath(),
          e.moveTo(-14, -7),
          e.lineTo(-46 - Math.random() * 14, 0),
          e.lineTo(-14, 7),
          e.closePath(),
          e.fill(),
          e.restore());
      }
      ((e.fillStyle = "#1c3368"),
        (e.strokeStyle = "#7cf6ff"),
        (e.lineWidth = 2.2),
        e.beginPath(),
        e.moveTo(22, 0),
        e.lineTo(6, -12),
        e.lineTo(-18, -9),
        e.lineTo(-13, 0),
        e.lineTo(-18, 9),
        e.lineTo(6, 12),
        e.closePath(),
        e.fill(),
        e.stroke(),
        (e.fillStyle = "#9cfcff"),
        e.beginPath(),
        e.ellipse(7, 0, 6, 4, 0, 0, Math.PI * 2),
        e.fill(),
        e.restore());
    }
  }
  drawCharacters(e, t, s) {
    const n = [];
    for (const i of t.units) {
      const r = B((i.col + 0.5) / 9, (i.lane + 0.72) / 5);
      n.push({
        sortY: r.y,
        draw: () => this.drawBot(e, i, r.x, r.y, r.scale, s),
      });
    }
    for (const i of t.enemies) {
      const r = B(te(i.x), (i.lane + 0.74) / 5);
      n.push({
        sortY: r.y + 1,
        draw: () => this.drawEnemy(e, i, r.x, r.y, r.scale, s),
      });
    }
    for (const i of this.dying)
      n.push({ sortY: i.ay + 2, draw: () => this.drawDyingGhost(e, i) });
    n.sort((i, r) => i.sortY - r.sortY);
    for (const i of n) i.draw();
  }
  drawBot(e, t, s, n, i, r) {
    const o = unitSpec(t),
      l = at(t.id),
      d = l !== null,
      h = ks(t.id),
      m = this.hybridPop.get(t.uid) ?? 0;
    let v = 1;
    if (m > 0) {
      const P = 1 - m / 0.55;
      v = 1 + Math.sin(P * Math.PI * 2.5) * 0.28 * (1 - P);
    }
    const k = Math.sin(r * 4.4 + t.uid * 1.7),
      L = Math.sin(Math.min(1, t.cheer) * Math.PI),
      C = t.recoil;
    let G = (1 + k * 0.04) * v,
      F = (1 - k * 0.05) * v,
      W = 0,
      Y = 0;
    const N = Math.max(0, -k) * 3.5 + L * 11;
    if (C > 0.02)
      if (C > 0.6) {
        const P = (C - 0.6) / 0.4;
        ((W = -P * 0.14),
          (G *= 1 - P * 0.08),
          (F *= 1 + P * 0.1),
          (Y = -P * 5));
      } else {
        const P = C / 0.6;
        ((W = P * 0.12), (G *= 1 + P * 0.14), (F *= 1 - P * 0.1), (Y = P * 10));
      }
    const g = (d ? 114 : 102) * i;
    if (
      (e.save(),
      (e.fillStyle = "rgba(4, 14, 22, 0.45)"),
      e.beginPath(),
      e.ellipse(s, n + 4 * i, g * 0.34, g * 0.11, 0, 0, Math.PI * 2),
      e.fill(),
      d && l)
    ) {
      const P = x[l[0]].color,
        z = x[l[1]].color,
        D = 0.88 + Math.sin(r * 5 + t.uid) * 0.12;
      (e.save(), (e.globalCompositeOperation = "lighter"));
      const I = e.createRadialGradient(s, n, 4, s, n, g * 0.48 * D);
      (I.addColorStop(0, "rgba(255,236,140,0.55)"),
        I.addColorStop(0.55, Ye(P, 0.35)),
        I.addColorStop(1, "rgba(0,0,0,0)"),
        (e.fillStyle = I),
        e.beginPath(),
        e.ellipse(s, n + 2, g * 0.48 * D, g * 0.19 * D, 0, 0, Math.PI * 2),
        e.fill(),
        (e.strokeStyle = "#ffd966"),
        (e.lineWidth = 2.4),
        e.setLineDash([8, 6]),
        (e.lineDashOffset = -r * 28),
        e.beginPath(),
        e.ellipse(s, n + 2, g * 0.42, g * 0.15, 0, 0, Math.PI * 2),
        e.stroke(),
        e.setLineDash([]));
      for (let J = 0; J < 3; J++) {
        const Pe = (r * 0.9 + t.uid * 0.37 + J * 0.33) % 1,
          Te = s + Math.sin(r * 3 + J * 2.1 + t.uid) * g * 0.32,
          qe = n - Pe * g * 0.82;
        ((e.fillStyle = J % 2 === 0 ? "#ffe98a" : z),
          (e.globalAlpha = (1 - Pe) * 0.8),
          e.beginPath(),
          e.arc(Te, qe, (2.5 + (1 - Pe) * 2) * i, 0, Math.PI * 2),
          e.fill());
      }
      e.restore();
    }
    if (
      (e.translate(s + Y, n - N),
      e.rotate(W),
      e.scale(G, F),
      ue(h) &&
        (d
          ? ((e.shadowColor = "rgba(255,222,102,0.75)"), (e.shadowBlur = 14))
          : t.hp / Math.max(1, t.maxHp) < 0.35 &&
            ((e.shadowColor = "rgba(255,70,95,0.85)"), (e.shadowBlur = 14)),
        e.drawImage(h, -g * 0.5, -g * 0.92, g, g),
        (e.shadowBlur = 0),
        t.flash > 0.08))
    ) {
      const P = this.tintSprite(h, "#ffffff");
      (e.save(),
        (e.globalAlpha = Math.min(0.85, t.flash * 0.95)),
        e.drawImage(P, -g * 0.5, -g * 0.92, g, g),
        e.restore());
    }
    if (C > 0.65 && (o.damage > 0 || o.melee)) {
      (e.save(), (e.globalCompositeOperation = "lighter"));
      const P = g * 0.38,
        z = -g * 0.44,
        D = e.createRadialGradient(P, z, 2, P, z, g * 0.24);
      (D.addColorStop(0, "rgba(255,255,255,0.95)"),
        D.addColorStop(0.45, Ye(o.color, 0.75)),
        D.addColorStop(1, "rgba(0,0,0,0)"),
        (e.fillStyle = D),
        e.beginPath(),
        e.arc(P, z, g * 0.24, 0, Math.PI * 2),
        e.fill(),
        e.restore());
    }
    if (
      (t.hp / Math.max(1, t.maxHp) < 0.35 &&
        (e.save(),
        (e.strokeStyle = "#ff4e6a"),
        (e.lineWidth = 2.2),
        e.beginPath(),
        e.moveTo(-g * 0.14, -g * 0.56),
        e.lineTo(-g * 0.02, -g * 0.42),
        e.lineTo(-g * 0.1, -g * 0.3),
        e.lineTo(g * 0.08, -g * 0.22),
        e.stroke(),
        e.restore()),
      e.restore(),
      d && l)
    ) {
      const P = As(l[1]),
        z = s + g * 0.34,
        D = n - g * 0.76 + Math.sin(r * 4.8 + t.uid) * 3,
        I = 17 * i;
      (e.save(),
        (e.fillStyle = "rgba(10, 14, 36, 0.92)"),
        e.beginPath(),
        e.arc(z, D, I + 2, 0, Math.PI * 2),
        e.fill(),
        (e.strokeStyle = "#ffd966"),
        (e.lineWidth = 2.4),
        e.stroke(),
        e.save(),
        e.beginPath(),
        e.arc(z, D, I, 0, Math.PI * 2),
        e.clip(),
        ue(P) && e.drawImage(P, z - I, D - I, I * 2, I * 2),
        e.restore(),
        this.drawStar(
          e,
          z + I * 0.75,
          D - I * 0.85,
          (5.5 + Math.sin(r * 8 + t.uid) * 1.4) * i,
          "#fff099",
        ),
        e.restore());
    }
    if ((t.tier || 0) >= 1 && !re(t.id)) {
      (e.save(),
        (e.fillStyle = "#1a1230"),
        (e.strokeStyle = "#ffd15a"),
        (e.lineWidth = 2),
        e.beginPath(),
        e.arc(s - g * 0.34, n - g * 0.78, 11 * i, 0, Math.PI * 2),
        e.fill(),
        e.stroke(),
        (e.fillStyle = "#ffe08a"),
        (e.font = "900 " + Math.round(11 * i) + "px system-ui, sans-serif"),
        (e.textAlign = "center"),
        (e.textBaseline = "middle"),
        e.fillText(String(t.tier), s - g * 0.34, n - g * 0.78),
        e.restore());
      if (t.lastProp) {
        (e.save(),
          (e.fillStyle = "#ffe08a"),
          (e.font = "800 " + Math.round(9 * i) + "px system-ui, sans-serif"),
          (e.textAlign = "center"),
          e.fillText(fusePropLabel(t.lastProp, t.traits), s, n - g * 0.98),
          e.restore());
      }
    }
    if (
      ((t.frozenT ?? 0) > 0 &&
        (e.save(),
        (e.fillStyle = "rgba(120, 230, 255, 0.35)"),
        (e.strokeStyle = "#b8f8ff"),
        (e.lineWidth = 2),
        e.beginPath(),
        e.arc(s, n - g * 0.45, g * 0.48, 0, Math.PI * 2),
        e.fill(),
        e.stroke(),
        e.restore()),
      t.hp < t.maxHp)
    ) {
      const P = 48 * i,
        z = 5,
        D = s - P * 0.5,
        I = n - g * 0.98,
        J = V(t.hp / Math.max(1, t.maxHp), 0, 1);
      ((e.fillStyle = "rgba(8, 12, 28, 0.82)"),
        e.fillRect(D - 1, I - 1, P + 2, z + 2),
        (e.fillStyle = J < 0.35 ? "#ff5a7a" : "#58ff9c"),
        e.fillRect(D, I, P * J, z));
    }
  }
  drawEnemy(e, t, s, n, i, r) {
    const o = ie[t.id],
      d = (t.boss ? it(t.boss) : null) ?? nt(t.boss?.sprite ?? t.id),
      h = t.id === "boss",
      m =
        (t.boss
          ? 112 * t.boss.size
          : h
            ? 156
            : t.id === "minibug"
              ? 68
              : 96 * Math.sqrt(o.scale)) *
        i *
        (t.super ? 1.28 : 1),
      v = t.freezeT > 0,
      k = t.slowT > 0 || v,
      L = v ? 0 : Math.sin(t.walk * 5.2),
      C = v ? 0 : Math.abs(Math.sin(t.walk * 5.2)) * (h ? 7 : 5.5),
      G = v ? 0 : L * (t.chewing ? 0.16 : 0.09),
      F = t.chewing ? -Math.abs(Math.sin(r * 14)) * 7 : 0,
      W = 1 + (v ? 0 : Math.sin(t.walk * 10.4) * 0.045),
      Y = 1 - (v ? 0 : Math.sin(t.walk * 10.4) * 0.045);
    if ((e.save(), h)) {
      const N = e.createRadialGradient(s, n + 4, 8, s, n + 4, m * 0.48);
      (N.addColorStop(
        0,
        t.boss ? Ye(t.boss.color, 0.75) : "rgba(255, 45, 130, 0.55)",
      ),
        N.addColorStop(1, "rgba(0, 0, 0, 0)"),
        (e.fillStyle = N),
        e.beginPath(),
        e.ellipse(s, n + 4, m * 0.48, m * 0.16, 0, 0, Math.PI * 2),
        e.fill());
    }
    if (t.super) {
      (e.save(),
        (e.strokeStyle = "#ffd15a"),
        (e.lineWidth = 4),
        (e.shadowColor = "#ff4fd8"),
        (e.shadowBlur = 18),
        e.beginPath(),
        e.arc(s, n - m * 0.42, m * 0.52, 0, Math.PI * 2),
        e.stroke(),
        e.restore());
    }
    if (
      ((e.fillStyle = "rgba(4, 12, 20, 0.48)"),
      e.beginPath(),
      e.ellipse(s, n + 4 * i, m * 0.34, m * 0.11, 0, 0, Math.PI * 2),
      e.fill(),
      e.translate(s + F, n - C),
      e.rotate(G),
      e.scale(W, Y),
      d instanceof HTMLCanvasElement || ue(d))
    ) {
      if (
        (e.save(),
        t.boss && ((e.shadowColor = t.boss.color), (e.shadowBlur = 18)),
        e.drawImage(d, -m * 0.5, -m * 0.92, m, m),
        e.restore(),
        k)
      ) {
        const N = this.tintSprite(d, v ? "#9ef7ff" : "#55d8ff");
        (e.save(),
          (e.globalAlpha = v ? 0.58 : 0.34),
          e.drawImage(N, -m * 0.5, -m * 0.92, m, m),
          e.restore());
      }
      if (t.hitFlash > 0.05) {
        const N = this.tintSprite(d, "#ffffff");
        (e.save(),
          (e.globalAlpha = Math.min(0.88, t.hitFlash * 1.1)),
          e.drawImage(N, -m * 0.5, -m * 0.92, m, m),
          e.restore());
      }
    }
    if (
      (t.boss &&
        t.shield > 0 &&
        (e.save(),
        (e.strokeStyle = t.boss.color),
        (e.globalAlpha = 0.8),
        (e.lineWidth = 4),
        e.beginPath(),
        e.arc(0, -m * 0.46, m * 0.5, 0, Math.PI * 2),
        e.stroke(),
        e.restore()),
      t.shield > 0)
    ) {
      const N = V(t.shield / Math.max(1, t.maxShield), 0, 1);
      (e.save(),
        (e.strokeStyle = N < 0.45 ? "#ffdf6b" : "#ff4fd8"),
        (e.lineWidth = 3),
        (e.globalAlpha = 0.72 + Math.sin(r * 9) * 0.2),
        e.beginPath(),
        e.arc(-m * 0.22, -m * 0.46, m * 0.36, Math.PI * 0.65, Math.PI * 1.35),
        e.stroke(),
        e.restore());
    }
    if ((e.restore(), k)) {
      e.save();
      for (let N = 0; N < 3; N++) {
        const g = r * 3.2 + N * 2.1 + t.uid;
        this.drawStar(
          e,
          s + Math.cos(g) * m * 0.36,
          n - m * 0.5 + Math.sin(g * 1.5) * m * 0.22,
          4.2 * i,
          "#d6ffff",
        );
      }
      e.restore();
    }
  }
  drawDyingGhost(e, t) {
    const s = V(t.life / t.maxLife, 0, 1);
    (e.save(),
      e.translate(t.ax, t.ay - t.size * 0.45),
      e.rotate((1 - s) * t.spin));
    const n = s * 1.15;
    (e.scale(n, n),
      (e.globalAlpha = s),
      (t.img instanceof HTMLCanvasElement || ue(t.img)) &&
        e.drawImage(t.img, -t.size * 0.5, -t.size * 0.5, t.size, t.size),
      e.restore());
  }
  drawProjectiles(e, t) {
    (e.save(), (e.globalCompositeOperation = "lighter"));
    for (const s of t.projectiles) {
      const n = B(te(s.x), (s.lane + 0.56) / 5),
        i = n.scale,
        r = n.y - 26 * i;
      if (s.kind === "laser") {
        const o = e.createLinearGradient(n.x - 42 * i, r, n.x + 14 * i, r);
        (o.addColorStop(0, "rgba(182,255,74,0)"),
          o.addColorStop(0.6, "rgba(182,255,74,0.95)"),
          o.addColorStop(1, "rgba(255,255,255,1)"),
          (e.strokeStyle = o),
          (e.lineWidth = (s.crit ? 8 : 5.5) * i),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(n.x - 42 * i, r),
          e.lineTo(n.x + 14 * i, r),
          e.stroke());
      } else if (s.kind === "frost") {
        const o = e.createRadialGradient(n.x, r, 2, n.x, r, 16 * i);
        (o.addColorStop(0, "rgba(255,255,255,1)"),
          o.addColorStop(0.45, "rgba(122,245,224,0.9)"),
          o.addColorStop(1, "rgba(122,245,224,0)"),
          (e.fillStyle = o),
          e.beginPath(),
          e.arc(n.x, r, 16 * i, 0, Math.PI * 2),
          e.fill(),
          this.drawStar(e, n.x, r, 8 * i, "#ffffff"));
      } else if (s.kind === "glitch")
        ((e.fillStyle = "#e056ff"),
          e.fillRect(n.x - 10 * i, r - 4 * i, 20 * i, 8 * i),
          (e.fillStyle = "#ffffff"),
          e.fillRect(n.x - 5 * i, r - 2 * i, 10 * i, 4 * i));
      else {
        const o = s.crit ? "255,214,92" : "46,230,255",
          l = e.createLinearGradient(n.x - 26 * i, r, n.x + 8 * i, r);
        (l.addColorStop(0, "rgba(" + o + ",0)"),
          l.addColorStop(1, "rgba(" + o + ",0.9)"),
          (e.strokeStyle = l),
          (e.lineWidth = (s.crit ? 10 : 7) * i),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(n.x - 26 * i, r),
          e.lineTo(n.x + 4 * i, r),
          e.stroke());
        const d = e.createRadialGradient(
          n.x,
          r,
          1,
          n.x,
          r,
          (s.crit ? 15 : 12) * i,
        );
        (d.addColorStop(0, "rgba(255,255,255,1)"),
          d.addColorStop(0.5, "rgba(" + o + ",0.9)"),
          d.addColorStop(1, "rgba(" + o + ",0)"),
          (e.fillStyle = d),
          e.beginPath(),
          e.arc(n.x, r, (s.crit ? 15 : 12) * i, 0, Math.PI * 2),
          e.fill());
      }
    }
    e.restore();
  }
  drawBolts(e, t) {
    if (t.bolts.length !== 0) {
      (e.save(),
        (e.globalCompositeOperation = "lighter"),
        (e.lineCap = "round"),
        (e.lineJoin = "round"));
      for (const s of t.bolts) {
        if (s.points.length < 2) continue;
        const n = s.points.map((o) => {
            const l = B(te(o.x), (mt(o.y) + 0.52) / 5);
            return { x: l.x, y: l.y - 28 * l.scale };
          }),
          i = V(s.life * 6, 0, 1),
          r = () => {
            (e.beginPath(), e.moveTo(n[0].x, n[0].y));
            for (let o = 0; o < n.length - 1; o++) {
              const l = n[o],
                d = n[o + 1];
              (e.lineTo(
                (l.x + d.x) * 0.5 + (o % 2 === 0 ? 7 : -7),
                (l.y + d.y) * 0.5 - 12,
              ),
                e.lineTo(d.x, d.y));
            }
          };
        ((e.strokeStyle = "rgba(180,110,255," + (i * 0.7).toFixed(3) + ")"),
          (e.lineWidth = 9),
          r(),
          e.stroke(),
          (e.strokeStyle = "rgba(122,247,255," + (i * 0.85).toFixed(3) + ")"),
          (e.lineWidth = 4.5),
          r(),
          e.stroke(),
          (e.strokeStyle = "rgba(255,255,255," + i.toFixed(3) + ")"),
          (e.lineWidth = 2),
          r(),
          e.stroke());
      }
      e.restore();
    }
  }
  drawFusionFx(e) {
    if (this.fusionFx.length !== 0) {
      (e.save(), (e.globalCompositeOperation = "lighter"));
      for (const t of this.fusionFx) {
        const s = V(t.life / t.maxLife, 0, 1),
          n = B((t.col + 0.5) / 9, (t.lane + 0.65) / 5),
          i = n.scale,
          r = (46 * s + 12) * i,
          o = 240 * i,
          l = e.createLinearGradient(n.x, n.y, n.x, n.y - o);
        (l.addColorStop(0, "rgba(255,232,130," + (s * 0.85).toFixed(3) + ")"),
          l.addColorStop(0.5, Ye(t.colorA, s * 0.55)),
          l.addColorStop(1, "rgba(122,247,255,0)"),
          (e.fillStyle = l),
          e.fillRect(n.x - r * 0.5, n.y - o, r, o));
        const d = (28 + (1 - s) * 88) * i;
        ((e.strokeStyle = "rgba(255,236,140," + (s * 0.95).toFixed(3) + ")"),
          (e.lineWidth = 5 * s),
          e.beginPath(),
          e.ellipse(n.x, n.y, d, d * 0.38, 0, 0, Math.PI * 2),
          e.stroke());
      }
      e.restore();
    }
  }
  drawOrbs(e, t, s) {
    for (const n of t.orbs) {
      const i = B(te(n.x), V(os(n.y), 0.06, 0.94)),
        r = i.scale,
        o = i.x,
        l = i.y - 26 * r + Math.sin(s * 5.2 + n.bob) * 5,
        d = n.value <= 12;
      ((e.fillStyle = "rgba(0, 0, 0, 0.34)"),
        e.beginPath(),
        e.ellipse(o, i.y + 2, 14 * r, 5 * r, 0, 0, Math.PI * 2),
        e.fill(),
        e.save(),
        (e.globalCompositeOperation = "lighter"));
      const h = e.createRadialGradient(o, l, 3, o, l, 26 * r);
      (h.addColorStop(0, "rgba(255,255,255,1)"),
        h.addColorStop(
          0.45,
          d ? "rgba(110,255,200,0.9)" : "rgba(255,212,74,0.92)",
        ),
        h.addColorStop(1, "rgba(0,0,0,0)"),
        (e.fillStyle = h),
        e.beginPath(),
        e.arc(o, l, 26 * r, 0, Math.PI * 2),
        e.fill(),
        e.restore(),
        e.save(),
        (e.fillStyle = d ? "#7dffcc" : "#ffd64a"),
        (e.strokeStyle = "#ffffff"),
        (e.lineWidth = 2),
        e.beginPath(),
        e.arc(o, l, (we() ? 16 : 13) * r, 0, Math.PI * 2),
        e.fill(),
        e.stroke(),
        (e.fillStyle = "#1a1230"),
        (e.font = "900 " + Math.round(13 * r) + "px system-ui, sans-serif"),
        (e.textAlign = "center"),
        (e.textBaseline = "middle"),
        __PLAYGAMA__
          ? (e.beginPath(),
            d
              ? (e.moveTo(o, l - 6 * r), e.lineTo(o + 5 * r, l), e.lineTo(o, l + 6 * r), e.lineTo(o - 5 * r, l), e.closePath())
              : (e.moveTo(o + 1 * r, l - 7 * r), e.lineTo(o - 4 * r, l + 1 * r), e.lineTo(o, l + 1 * r), e.lineTo(o - 1 * r, l + 7 * r), e.lineTo(o + 4 * r, l - 1 * r), e.lineTo(o, l - 1 * r), e.closePath()),
            e.fill())
          : e.fillText(d ? "💎" : "⚡", o, l + 1),
        e.restore());
    }
  }
  drawParticles(e, t) {
    (e.save(), (e.globalCompositeOperation = "lighter"));
    for (const s of t.particles) {
      const n = V(s.life / Math.max(0.01, s.maxLife), 0, 1),
        i = B(te(s.x), (mt(s.y) + 0.58) / 5);
      if (((e.globalAlpha = n), s.kind === "ring")) {
        const r = (1 - n) * s.size * 2.2 * i.scale;
        ((e.strokeStyle = s.color),
          (e.lineWidth = 3 * n),
          e.beginPath(),
          e.ellipse(i.x, i.y, r, r * 0.42, 0, 0, Math.PI * 2),
          e.stroke());
      } else
        ((e.fillStyle = s.color),
          e.beginPath(),
          e.arc(
            i.x,
            i.y - 24 * i.scale,
            Math.max(1.5, s.size * n * i.scale),
            0,
            Math.PI * 2,
          ),
          e.fill());
    }
    for (const s of this.sparks) {
      const n = V(s.life / s.maxLife, 0, 1);
      ((e.globalAlpha = n),
        (e.fillStyle = s.color),
        e.beginPath(),
        e.arc(s.ax, s.ay, s.size * n, 0, Math.PI * 2),
        e.fill());
    }
    e.restore();
  }
  syncLabels(e, t) {
    const s = e.screen === "play",
      n = this.arenaToScreen(Ze, Xe - 84),
      compact = this.width < 980 || this.height < 600,
      overlayOpen = document.body.classList.contains("overlay-open");
    if (
      ((this.coreLabel.style.display = s && !compact && !overlayOpen ? "grid" : "none"),
      (this.coreLabel.innerHTML = `<span class="core-kicker">${u("coreShort")}</span><span class="core-meter"><i style="width:${Math.max(0, Math.min(100, (e.coreHp / Math.max(1, e.coreMax)) * 100))}%"></i></span><span class="core-hp">${Math.max(0, Math.ceil(e.coreHp))}/${e.coreMax}</span>`),
      this.coreLabel.classList.toggle("low", e.coreHp / Math.max(1, e.coreMax) < 0.3),
      (this.coreLabel.dataset.tip = e.coreTip),
      (this.coreLabel.style.transform = __PLAYGAMA__
        ? "translate(" +
          Math.max(
            (this.coreLabel.offsetWidth || 124) / 2 + 8,
            Math.min(this.width - (this.coreLabel.offsetWidth || 124) / 2 - 8, n.x),
          ) +
          "px, " +
          Math.max((this.coreLabel.offsetHeight || 48) / 2 + 8, n.y) +
          "px) translate(-50%, -50%)"
        : "translate(" + n.x + "px, " + n.y + "px)"),
      e.hover && e.hoverLabel && s)
    ) {
      const l = B((e.hover.col + 0.5) / 9, (e.hover.lane + 0.12) / 5),
        d = this.arenaToScreen(l.x, l.y - 46 * l.scale);
      ((this.hoverLabel.style.display = "block"),
        (this.hoverLabel.textContent = e.hoverLabel),
        this.hoverLabel.classList.toggle("bad", !e.hoverOk),
        (this.hoverLabel.style.transform =
          "translate(" + d.x + "px, " + d.y + "px)"));
    } else this.hoverLabel.style.display = "none";
    const i = e.fusionFocus(),
      r = new Set();
    if (i && s)
      for (const l of e.compatibleUnits()) {
        if (!re(l.id)) continue;
        const d = be(l.id, i);
        if (!d) continue;
        r.add(l.uid);
        let h = this.fuseBadges.get(l.uid);
        h ||
          ((h = document.createElement("div")),
          (h.className = "fuse-badge"),
          this.labels.append(h),
          this.fuseBadges.set(l.uid, h));
        const m = B((l.col + 0.5) / 9, (l.lane + 0.15) / 5),
          v = this.arenaToScreen(
            m.x,
            m.y - 36 * m.scale + Math.sin(t * 6 + l.uid) * 3,
          );
        ((h.textContent = "→ " + ee(d)),
          (h.style.transform = "translate(" + v.x + "px, " + v.y + "px)"));
      }
    for (const [l, d] of this.fuseBadges)
      r.has(l) || (d.remove(), this.fuseBadges.delete(l));
    const o = new Set();
    for (const l of e.enemies) {
      if (!l.boss && l.hp >= l.maxHp && l.shield <= 0) continue;
      o.add(l.uid);
      let d = this.hpNodes.get(l.uid);
      d ||
        ((d = document.createElement("div")),
        (d.className = "hpbar"),
        (d.innerHTML = "<i></i>"),
        this.labels.append(d),
        this.hpNodes.set(l.uid, d));
      const h = B(te(l.x), (l.lane + 0.74) / 5),
        m = this.arenaToScreen(
          h.x,
          h.y -
            (l.boss ? 112 * l.boss.size + 4 : l.id === "boss" ? 152 : 98) *
              h.scale,
        );
      if ((d.classList.toggle("bossbar", !!l.boss), l.boss)) {
        const v = document.querySelector("#cards"),
          k = this.labels.getBoundingClientRect();
        if (v) {
          const G = v.getBoundingClientRect().bottom - k.top + 38;
          if (m.y < G) {
            const F = this.arenaToScreen(h.x, h.y + 8);
            m.y = Math.max(G, F.y);
          }
        }
        m.x = Math.max(65, Math.min(k.width - 65, m.x));
        let L = d.querySelector(".bossbar-name");
        L ||
          ((L = document.createElement("span")),
          (L.className = "bossbar-name"),
          d.append(L));
        const C = Ss(l.boss);
        (L.textContent !== C && (L.textContent = C),
          (L.style.color = l.boss.color));
      }
      ((d.style.transform = "translate(" + m.x + "px, " + m.y + "px)"),
        (d.querySelector("i").style.width =
          Math.max(0, (l.hp / l.maxHp) * 100) + "%"));
    }
    for (const [l, d] of this.hpNodes)
      o.has(l) || (d.remove(), this.hpNodes.delete(l));
    for (; this.floaterNodes.length < e.floaters.length;) {
      const l = document.createElement("div");
      ((l.className = "floater"),
        this.labels.append(l),
        this.floaterNodes.push({ el: l }));
    }
    this.floaterNodes.forEach((l, d) => {
      const h = e.floaters[d];
      if (!h) {
        l.el.style.display = "none";
        return;
      }
      const m = B(te(h.x), (mt(h.y) + 0.52) / 5),
        v = this.arenaToScreen(m.x, m.y - (52 + (0.9 - h.life) * 34) * m.scale);
      ((l.el.style.display = "block"),
        (l.el.style.color = h.color),
        (l.el.style.fontSize = Math.round(16 * h.scale) + "px"),
        (l.el.textContent = h.text),
        (l.el.style.transform = "translate(" + v.x + "px, " + v.y + "px)"));
    });
  }
  tintSprite(e, t) {
    const s = this.tintCtx;
    return (
      (s.globalCompositeOperation = "source-over"),
      s.clearRect(0, 0, 256, 256),
      s.drawImage(e, 0, 0, 256, 256),
      (s.globalCompositeOperation = "source-in"),
      (s.fillStyle = t),
      s.fillRect(0, 0, 256, 256),
      (s.globalCompositeOperation = "source-over"),
      this.tintCanvas
    );
  }
  drawStar(e, t, s, n, i) {
    (e.save(), (e.fillStyle = i), e.beginPath());
    for (let r = 0; r < 8; r++) {
      const o = (r * Math.PI) / 4,
        l = r % 2 === 0 ? n : n * 0.4;
      r === 0
        ? e.moveTo(t + Math.cos(o) * l, s + Math.sin(o) * l)
        : e.lineTo(t + Math.cos(o) * l, s + Math.sin(o) * l);
    }
    (e.closePath(), e.fill(), e.restore());
  }
}
function V(a, e, t) {
  return Math.max(e, Math.min(t, a));
}
function mt(a) {
  let e = 0,
    t = 1 / 0;
  for (let s = 0; s < 5; s++) {
    const n = Math.abs(ne(s) - a);
    n < t && ((t = n), (e = s));
  }
  return e;
}
function Ye(a, e) {
  const t = a.replace("#", "");
  return t.length !== 6
    ? "rgba(120, 220, 255, " + e + ")"
    : "rgba(" +
        parseInt(t.slice(0, 2), 16) +
        "," +
        parseInt(t.slice(2, 4), 16) +
        "," +
        parseInt(t.slice(4, 6), 16) +
        "," +
        e +
        ")";
}
const It = "bytebots-cyber-fusion-v1",
  ls = {
    crystals: 0,
    discovered: [],
    upgrades: {
      damage: 0,
      coreHp: 0,
      startEnergy: 0,
      energySpeed: 0,
      crit: 0,
      fireRate: 0,
      range: 0,
      slow: 0,
      fusion: 0,
      unitHp: 0,
    },
    mapVersion: 1,
    mapLevel: 1,
    mapStars: "",
    lastChestAt: Date.now(),
    starterChestClaimed: !1,
    lang: "ru",
    muted: !1,
    bestWave: 0,
    endlessUnlocked: !1,
    noAds: !1,
    permX2: !1,
    autoCollect: !1,
    adSkip: 0,
    speedX2Unlocked: !1,
    runs: 0,
    tutorialCompleted: !1,
    nickname: "",
    bestScore: 0,
    kills: 0,
    levelRewards: {},
    rewardBoosts: 0,
    victoryDoubled: {},
    starterPackBought: !1,
  };
function Na() {
  try {
    const a = localStorage.getItem(It);
    if (!a) return rt();
    const e = JSON.parse(a);
    return Cs(e);
  } catch {
    return rt();
  }
}
function ds(a) {
  try {
    return (localStorage.setItem(It, JSON.stringify(a)), !0);
  } catch {
    return !1;
  }
}
function Da() {
  try {
    return localStorage.getItem(It) !== null;
  } catch {
    return !1;
  }
}
function rt() {
  return {
    ...ls,
    upgrades: { ...ls.upgrades },
    discovered: [],
    lastChestAt: Date.now(),
  };
}
function Cs(a) {
  const e = rt(),
    t = { ...e.upgrades, ...(a.upgrades ?? {}) };
  Object.keys(t).forEach((o) => {
    t[o] = Math.max(0, Math.floor(Number(t[o]) || 0));
  });
  const s = Math.max(0, Math.floor(Number(a.bestWave) || 0));
  let n, i;
  if (a.mapVersion === 1)
    ((n = Math.max(1, Math.floor(Number(a.mapLevel) || 1))),
      (i =
        typeof a.mapStars == "string"
          ? a.mapStars.replace(/[^0-3]/g, "0")
          : ""));
  else {
    const o = Math.max(s, a.endlessUnlocked ? 10 : 0);
    ((n = o + 1), (i = "1".repeat(Math.min(o, 1e4))));
  }
  i.length < n - 1 && (i = i.padEnd(n - 1, "1"));
  const r =
    a.lang === "en" || a.lang === "tr" || a.lang === "ru" ? a.lang : "ru";
  return {
    ...e,
    ...a,
    upgrades: t,
    mapVersion: 1,
    mapLevel: n,
    mapStars: i,
    lang: r,
    langManual: !!a.langManual,
    discovered: Array.isArray(a.discovered) ? a.discovered : [],
    crystals: Math.max(0, Math.floor(Number(a.crystals) || 0)),
    lastChestAt: Number(a.lastChestAt) || Date.now(),
    starterChestClaimed: !!a.starterChestClaimed,
    muted: !!a.muted,
    bestWave: Math.max(0, Math.floor(Number(a.bestWave) || 0)),
    nickname: typeof a.nickname == "string" ? a.nickname.slice(0, 18) : "",
    bestScore: Math.max(0, Math.floor(Number(a.bestScore) || 0)),
    kills: Math.max(0, Math.floor(Number(a.kills) || 0)),
    endlessUnlocked: !!a.endlessUnlocked,
    noAds: !!a.noAds,
    permX2: !!a.permX2,
    autoCollect: !!a.autoCollect,
    adSkip: Math.max(0, Math.floor(Number(a.adSkip) || 0)),
    speedX2Unlocked: !!a.speedX2Unlocked,
    pendingPurchases: Array.isArray(a.pendingPurchases)
      ? a.pendingPurchases.filter((o) => typeof o == "string")
      : [],
    runs: Math.max(0, Math.floor(Number(a.runs) || 0)),
    tutorialCompleted: !!a.tutorialCompleted,
    levelRewards:
      a.levelRewards && typeof a.levelRewards == "object" ? a.levelRewards : {},
    rewardBoosts: Math.max(0, Math.floor(Number(a.rewardBoosts) || 0)),
    langManual: !!a.langManual,
    victoryDoubled:
      a.victoryDoubled && typeof a.victoryDoubled == "object"
        ? a.victoryDoubled
        : {},
    starterPackBought: !!a.starterPackBought,
  };
}
const Ia = 480 * 60 * 1e3,
  Ua = 7200 * 1e3;
function Ut(a, e = Date.now()) {
  const t = a.starterChestClaimed ? 0 : 2,
    s = Math.min(Ia, Math.max(0, e - a.lastChestAt)),
    n = Math.min(4, Math.floor(s / Ua));
  return t + n;
}
const ze = {
    noAds: "no_ads",
    starterPack: "starter_pack",
    permX2: "perm_x2",
    autoCollect: "auto_collect",
    adSkip: "ad_skip",
    crystalsSmall: "crystals_small",
    crystalsLarge: "crystals_large",
    rewardBoost: "reward_boost",
    chestBronze: "chest_bronze",
    chestSilver: "chest_silver",
    chestGold: "chest_gold",
    comfortBundle: "comfort_bundle",
    progressPack: "progress_pack",
  },
  ja = new Set(["noAds", "permX2", "autoCollect", "comfortBundle"]);
function bt(a) {
  return ja.has(a);
}
function se(a, e) {
  return new Promise((t, s) => {
    const n = window.setTimeout(() => s(new Error("SDK timeout")), e);
    a.then(
      (i) => {
        (window.clearTimeout(n), t(i));
      },
      (i) => {
        (window.clearTimeout(n), s(i));
      },
    );
  });
}
const cs = (a) => new Promise((e) => window.setTimeout(e, a));
class Wa {
  constructor() {
    p(this, "mode", "local");
    p(this, "usesCatalog", !1);
    p(this, "usesCloudBoards", !1);
    p(this, "usesPlatformAuth", !1);
    p(this, "usesBanner", !1);
    p(this, "rewardedAvailable", !0);
    p(this, "langHint");
    p(this, "platformPaused", !1);
    p(this, "sdk", null);
    p(this, "player", null);
    p(this, "payments", null);
    p(this, "leaderboards", null);
    p(this, "pauseHandlers", []);
    p(this, "adUi", null);
    p(this, "gameplay", !1);
    p(this, "readySent", !1);
    p(this, "adBusy", !1);
    p(this, "adHandler", null);
    p(this, "cloudBlocked", !1);
    p(this, "frozen", !1);
    p(this, "latest", null);
    p(this, "dirty", !1);
    p(this, "saveTimer", 0);
    p(this, "saveChain", Promise.resolve(!0));
    p(this, "catalog", new Map());
    p(this, "purchaseChain", Promise.resolve());
    p(this, "grant", null);
    p(this, "boardPending", new Map());
    p(this, "boardSent", new Map());
    p(this, "boardWorker", null);
    p(this, "lastBoardWrite", 0);
    p(this, "boardCache", new Map());
  }
  setAdUi(e) {
    this.adUi = e;
  }
  onPlatformPause(e) {
    (this.pauseHandlers.push(e), this.platformPaused && e(!0));
  }
  onAd(e) {
    this.adHandler = e;
  }
  setPurchaseGrant(e) {
    this.grant = e;
  }
  async init() {
    try {
      await window.__yandexSdkReady;
    } catch {}
    if (!window.YaGames) {
      this.mode = "local";
      return;
    }
    this.mode = "yandex";
    ((this.usesCatalog = !0),
      (this.usesCloudBoards = !0),
      (this.usesPlatformAuth = !0),
      (this.usesBanner = !0));
    try {
      this.sdk = await se(window.YaGames.init(), 15e3);
    } catch {
      this.sdk = null;
      return;
    }
    const e = this.sdk;
    try {
      const t = (e.environment?.i18n?.lang || "")
        .toLowerCase()
        .split(/[-_]/)[0];
      (t === "ru" || t === "en" || t === "tr"
        ? (this.langHint = t)
        : !t || ["be", "kk", "uk", "uz", "ky", "tg", "az", "hy"].includes(t)
          ? (this.langHint = "ru")
          : (this.langHint = "en"),
        e.on?.("game_api_pause", () => {
          ((this.platformPaused = !0), this.emitPause(!0));
        }),
        e.on?.("game_api_resume", () => {
          ((this.platformPaused = !1), this.emitPause(!1));
        }),
        e.on?.("ACCOUNT_SELECTION_DIALOG_OPENED", () => {
          ((this.frozen = !0), (this.platformPaused = !0), this.emitPause(!0));
        }),
        e.on?.("ACCOUNT_SELECTION_DIALOG_CLOSED", () => {
          ((this.frozen = !0), window.location.reload());
        }));
    } catch {}
    (await Promise.all([
      this.ensurePlayer(),
      this.ensurePayments(),
      (async () => {
        try {
          this.leaderboards =
            e.leaderboards ??
            (await se(e.getLeaderboards?.() ?? Promise.resolve(null), 8e3));
        } catch {
          this.leaderboards = null;
        }
      })(),
    ]),
      await this.refreshCatalog());
  }
  async ensurePlayer() {
    if (!(this.player || !this.sdk))
      try {
        this.player = await se(this.sdk.getPlayer(), 8e3);
      } catch {
        this.player = null;
      }
  }
  async ensurePayments() {
    if (!(this.payments || !this.sdk))
      try {
        this.payments = this.sdk.getPayments
          ? await se(this.sdk.getPayments(), 8e3)
          : (this.sdk.payments ?? null);
      } catch {
        this.payments = null;
      }
  }
  async refreshCatalog() {
    if (this.mode === "yandex") {
      if ((await this.ensurePayments(), !this.payments)) {
        this.catalog.clear();
        return;
      }
      try {
        const e = await se(this.payments.getCatalog(), 8e3);
        this.catalog = new Map(
          (Array.isArray(e) ? e : []).map((t) => [t.id, t]),
        );
      } catch {
        this.catalog.clear();
      }
    }
  }
  product(e) {
    return this.catalog.get(ze[e]);
  }
  ready() {
    if (!this.readySent) {
      this.readySent = !0;
      try {
        this.sdk?.features?.LoadingAPI?.ready();
      } catch {}
    }
  }
  gameplayStart() {
    if (!this.gameplay) {
      this.gameplay = !0;
      try {
        this.sdk?.features?.GameplayAPI?.start();
      } catch {}
    }
  }
  gameplayStop() {
    if (this.gameplay) {
      this.gameplay = !1;
      try {
        this.sdk?.features?.GameplayAPI?.stop();
      } catch {}
    }
  }
  playerId() {
    try {
      return this.player?.getUniqueID?.() || "";
    } catch {
      return "";
    }
  }
  async loadSave() {
    const e = Na(),
      t = Da();
    if (this.mode === "local") return e;
    if (!this.player) return ((this.cloudBlocked = !0), e);
    const s = this.playerId();
    for (let n = 0; n < 2; n++)
      try {
        const i = await se(this.player.getData(["save"]), 8e3),
          r = !e.cloudOwner || !s || e.cloudOwner === s;
        let o;
        if (i?.save && typeof i.save == "object") {
          const l = Cs(i.save);
          t &&
          s &&
          e.cloudOwner === s &&
          e.cloudPending &&
          (e.savedAt ?? 0) > (l.savedAt ?? 0)
            ? (o = e)
            : (o = l);
        } else o = t && r ? e : rt();
        return (s && (o.cloudOwner = s), (this.cloudBlocked = !1), o);
      } catch {
        n === 0 && (await cs(500));
      }
    return ((this.cloudBlocked = !0), e);
  }
  persist(e, t = !1) {
    return this.frozen
      ? Promise.resolve(!1)
      : ((e.savedAt = Math.max(Date.now(), (e.savedAt ?? 0) + 1)),
        this.mode === "yandex" && (e.cloudPending = !0),
        ds(e),
        (this.latest = e),
        this.mode === "local"
          ? Promise.resolve(!0)
          : ((this.dirty = !0),
            t
              ? this.flush()
              : (this.saveTimer ||
                  (this.saveTimer = window.setTimeout(() => {
                    ((this.saveTimer = 0), this.flush(!1));
                  }, 1200)),
                Promise.resolve(!0))));
  }
  flush(e = !0) {
    if (
      (this.saveTimer &&
        (window.clearTimeout(this.saveTimer), (this.saveTimer = 0)),
      this.mode === "local")
    )
      return Promise.resolve(!0);
    const t = async () => {
      if (this.frozen || !this.latest) return !this.latest && !this.frozen;
      if (!this.dirty && !e) return !0;
      const s = this.latest;
      if (!this.player || this.cloudBlocked) {
        if ((await this.ensurePlayer(), !this.player)) return !1;
        if (this.cloudBlocked)
          try {
            const r = await se(this.player.getData(["save"]), 8e3);
            if (r?.save && typeof r.save == "object") return !1;
            this.cloudBlocked = !1;
          } catch {
            return !1;
          }
      }
      const n = JSON.parse(JSON.stringify(s)),
        i = this.playerId();
      (i && (n.cloudOwner = i), (n.cloudPending = !1), (this.dirty = !1));
      try {
        return (
          await se(this.player.setData({ save: n }, e), 1e4),
          this.latest === s &&
            s.savedAt === n.savedAt &&
            !this.frozen &&
            ((s.cloudPending = !1), ds(s)),
          !0
        );
      } catch {
        return ((this.dirty = !0), !1);
      }
    };
    return ((this.saveChain = this.saveChain.then(t, t)), this.saveChain);
  }
  showRewarded() {
    return this.mode === "local"
      ? this.adUi
        ? this.adUi.showRewardedMock()
        : Promise.resolve(!1)
      : this.showAd(!0);
  }
  async showInterstitial() {
    this.mode !== "yandex" || !this.sdk || (await this.showAd(!1));
  }
  showAd(e) {
    if (!this.sdk || this.adBusy) return Promise.resolve(!1);
    const t = this.sdk;
    return (
      (this.adBusy = !0),
      this.gameplayStop(),
      this.adHandler?.(!0),
      new Promise((s) => {
        let n = !1,
          i = !1;
        const r = (l) => {
            i ||
              ((i = !0), (this.adBusy = !1), this.adHandler?.(!1), s(!l && n));
          },
          o = {
            onOpen: () => {
              i || this.adHandler?.(!0);
            },
            onRewarded: () => {
              i || (n = !0);
            },
            onClose: () => r(!1),
            onError: () => r(!0),
          };
        try {
          e
            ? t.adv.showRewardedVideo({ callbacks: o })
            : t.adv.showFullscreenAdv({ callbacks: o });
        } catch {
          r(!0);
        }
      })
    );
  }
  async setBanner(e) {
    try {
      e
        ? await this.sdk?.adv.showBannerAdv?.()
        : await this.sdk?.adv.hideBannerAdv?.();
      const t = await this.sdk?.adv.getBannerAdvStatus?.();
      document.body.classList.toggle(
        "has-yandex-banner",
        !!e && !!t?.stickyAdvIsShowing,
      );
    } catch {
      document.body.classList.remove("has-yandex-banner");
    }
  }
  serial(e) {
    const t = this.purchaseChain.then(e, e);
    return ((this.purchaseChain = t.catch(() => {})), t);
  }
  async fulfill(e, t) {
    const s = Object.entries(ze).find(([, o]) => o === e.productID);
    if (!s || !this.grant) return !1;
    const n = s[0];
    if (bt(n)) return (this.grant(n, !1), this.persist(t, !0));
    if (!e.purchaseToken) return !1;
    const i = t.pendingPurchases ?? (t.pendingPurchases = []);
    if (
      (i.includes(e.purchaseToken) ||
        (this.grant(n, !0), i.push(e.purchaseToken)),
      !(await this.persist(t, !0)))
    )
      return !1;
    try {
      (await this.payments.consumePurchase(e.purchaseToken),
        (t.pendingPurchases = (t.pendingPurchases ?? []).filter(
          (o) => o !== e.purchaseToken,
        )),
        this.persist(t));
    } catch {}
    return !0;
  }
  purchase(e, t) {
    return this.serial(async () => {
      if (this.mode === "local") return (this.grant?.(e, !0), !0);
      if (
        (await this.ensurePayments(),
        !this.payments ||
          !this.product(e) ||
          (bt(e) &&
            ((e === "noAds" && t.noAds) ||
              (e === "permX2" && t.permX2) ||
              (e === "autoCollect" && t.autoCollect) ||
              (e === "comfortBundle" && t.autoCollect && t.permX2))) ||
          (e === "starterPack" && t.starterPackBought) ||
          this.cloudBlocked ||
          !this.player)
      )
        return !1;
      this.adHandler?.(!0);
      let s;
      try {
        s = await this.payments.purchase({ id: ze[e] });
      } catch {
        return (this.adHandler?.(!1), await this.restoreNow(t), !1);
      }
      try {
        return !s || s.productID !== ze[e]
          ? !1
          : (await this.fulfill(s, t), !0);
      } finally {
        this.adHandler?.(!1);
      }
    });
  }
  restorePurchases(e) {
    return this.serial(() => this.restoreNow(e));
  }
  async restoreNow(e) {
    if (this.payments)
      try {
        const t = await se(this.payments.getPurchases(), 8e3);
        if (!Array.isArray(t)) return;
        for (const s of t) {
          const n = Object.entries(ze).find(([, r]) => r === s.productID);
          if (!n) continue;
          const i = n[0];
          bt(i)
            ? this.grant?.(i, !1)
            : this.cloudBlocked || (await this.fulfill(s, e));
        }
      } catch {}
  }
  playerName() {
    try {
      return this.player?.getName?.() || "";
    } catch {
      return "";
    }
  }
  isAuthorized() {
    try {
      return this.player?.isAuthorized
        ? this.player.isAuthorized()
        : !!this.player;
    } catch {
      return !1;
    }
  }
  async login() {
    if (!this.sdk?.auth) return !1;
    this.adHandler?.(!0);
    try {
      return (
        await this.flush(),
        await this.sdk.auth.openAuthDialog(),
        (this.frozen = !0),
        window.location.reload(),
        !0
      );
    } catch {
      return !1;
    } finally {
      this.frozen || this.adHandler?.(!1);
    }
  }
  openPromo() {
    try {
      const e = this.sdk?.environment?.referrer;
      e?.type === "promo" && fe("shop");
    } catch {}
  }
  hasBoards() {
    return !!this.leaderboards;
  }
  submitBoards(e, t, s) {
    if (!this.leaderboards || !this.isAuthorized()) return Promise.resolve();
    const n = [
      ["score", e],
      ["wave", t],
      ["upgrades", s],
    ];
    for (const [i, r] of n) {
      const o = Number.isFinite(r) ? Math.max(0, Math.floor(r)) : 0;
      o <= 0 ||
        (this.boardSent.get(i) ?? -1) >= o ||
        this.boardPending.set(i, Math.max(o, this.boardPending.get(i) ?? 0));
    }
    return (
      !this.boardWorker &&
        this.boardPending.size &&
        (this.boardWorker = this.writeBoards().finally(() => {
          ((this.boardWorker = null),
            this.boardPending.size &&
              !this.frozen &&
              (this.boardWorker = this.writeBoards().finally(() => {
                this.boardWorker = null;
              })));
        })),
      this.boardWorker ?? Promise.resolve()
    );
  }
  async writeBoards() {
    try {
      if (
        this.sdk?.isAvailableMethod &&
        !(await this.sdk.isAvailableMethod("leaderboards.setScore"))
      ) {
        this.boardPending.clear();
        return;
      }
    } catch {
      this.boardPending.clear();
      return;
    }
    for (; this.boardPending.size && this.leaderboards && !this.frozen;) {
      const e = this.lastBoardWrite + 1100 - Date.now();
      e > 0 && (await cs(e));
      const t = this.boardPending.entries().next().value;
      if (!t) break;
      const [s, n] = t;
      (this.boardPending.delete(s), (this.lastBoardWrite = Date.now()));
      try {
        (await se(this.leaderboards.setScore(s, n), 8e3),
          this.boardSent.set(s, n),
          this.boardCache.delete(s));
      } catch {}
    }
  }
  async boardEntries(e) {
    if (!this.leaderboards) return null;
    const t = this.boardCache.get(e);
    if (t && Date.now() - t.at < 15e3) return t.rows;
    try {
      const s = await se(
          this.leaderboards.getEntries(e, {
            quantityTop: 15,
            includeUser: this.isAuthorized(),
            quantityAround: 3,
          }),
          8e3,
        ),
        n = (s?.entries ?? []).map((i) => ({
          rank: i.rank,
          name: i.player?.publicName || "",
          score: i.score,
          me: !!s.userRank && i.rank === s.userRank,
        }));
      return (this.boardCache.set(e, { at: Date.now(), rows: n }), n);
    } catch {
      return t?.rows ?? null;
    }
  }
  emitPause(e) {
    for (const t of this.pauseHandlers) t(e);
  }
}
const y = __PLAYGAMA__ ? new PlaygamaPlatform() : new Wa(),
  Z = new Ma();
let f,
  c,
  Q,
  $,
  A = !0,
  yt = 0,
  us = performance.now(),
  O = null,
  Je = "",
  zs = !1,
  pe = !1,
  vt = !1,
  ct = !1,
  X = null,
  ce = null,
  Rt = 0,
  ot = !1,
  Re = !1,
  systemPaused = !1,
  blurMute = !1,
  lastBlurAt = 0,
  blurPlatformPause = !1,
  gt = !1,
  et = !1,
  ge = 0,
  xt = 0;
function syncSystemPaused() {
  if (!__PLAYGAMA__) return;
  systemPaused = !!(document.hidden || ot || (y.platformPaused && !blurPlatformPause));
}
function Ne() {
  if (__PLAYGAMA__) return systemPaused || ot || document.hidden || (y.platformPaused && !blurPlatformPause);
  return ot || y.platformPaused || document.hidden;
}
function Ae() {
  (Z.setHidden(__PLAYGAMA__ ? Ne() || blurMute : Ne() || Re), c && Es());
}
function Es() {
  if (!c) return;
  c.screen === "play" && !c.paused && !O && !Ne() && (__PLAYGAMA__ || !Re) && ct && !xe()
    ? y.gameplayStart()
    : y.gameplayStop();
}
const tt = document.querySelector("#app");
async function qa() {
  if (__PLAYGAMA__) {
    window.addEventListener(
      "blur",
      () => {
        lastBlurAt = performance.now();
      },
      true,
    );
  }
  if ((await y.init(), __PLAYGAMA__)) {
    const saved = await y.loadSave();
    f = saved ? Cs(saved) : rt();
    f.langManual || (f.lang = y.langHint || "en");
    y.onAudioChange?.((enabled) => {
      Z.setMuted(!enabled || f.muted);
      A = !0;
    });
  } else if (
    ((f = await y.loadSave()),
    y.mode === "yandex" && y.langHint)
  )
    f.langManual || (f.lang = y.langHint);
  else {
    let a = !1;
    try {
      a = !!localStorage.getItem("bytebots-lang-set");
    } catch {}
    a || (f.lang = "ru");
  }
  (zt(f.lang),
    (document.title = u("title") + ": " + u("subtitle")),
    __PLAYGAMA__ && document.body.classList.add("playgama"),
    Z.setMuted(__PLAYGAMA__ ? y.audioEnabled === false || f.muted : f.muted),
    y.setPurchaseGrant(sn),
    await y.restorePurchases(f),
    (c = new Ra(f, Z, {
      onHud: () => {
        A = !0;
      },
      onDiscover: (a) => nn(a),
      onWaveClear: (a, e) => {
        ((f.crystals += e), Ke(a), T(), (A = !0));
      },
      onVictory: (a) => {
        if (c.endless) Ke(c.wave);
        else {
          const e = c.level,
            t = c.coreHp / Math.max(1, c.coreMax),
            s = t >= 0.9 ? 3 : t >= 0.5 ? 2 : 1;
          if (((xt = s), e >= (f.mapLevel ?? 1))) {
            const r = Ie(e).firstReward;
            ((f.crystals += r), (c.crystalsEarned += r), (f.mapLevel = e + 1));
          }
          const i = (f.mapStars ?? "").padEnd(e, "0").split("");
          ((i[e - 1] = String(Math.max(Ht(f, e), s))),
            (f.mapStars = i.join("")),
            (f.mapVersion = 1),
            e >= 5 && (f.endlessUnlocked = !0),
            e === 1 && (f.tutorialCompleted = !0),
            Ke(c.wave),
            (ge = 0));
        }
        (T(), y.flush(), (A = !0));
      },
      onDefeat: () => {
        (Ke(Math.max(0, c.wave - 1)), T(), y.flush(), (A = !0));
      },
      onPerk: () => {
        A = !0;
      },
      onRewardClaimed: () => {
        T();
        A = !0;
      },
    })),
    (c.previewFirst = we()),
    (ct = !0),
    Fa(),
    Va(),
    Ys(),
    y.setAdUi({ showRewardedMock: en, showShopMock: () => fe("shop") }),
    y.onAd((a) => {
      ((ot = a), a && ((X = null), c.pointerUp(), T(), y.flush()), syncSystemPaused(), Ae());
    }),
    y.onPlatformPause((a) => {
      const blurOnly =
        __PLAYGAMA__ &&
        a &&
        !document.hidden &&
        !ot &&
        (performance.now() - lastBlurAt < 500 || !document.hasFocus());
      if (!a) blurPlatformPause = !1;
      if (blurOnly) {
        ((blurMute = !0), (blurPlatformPause = !0), syncSystemPaused(), Ae());
        return;
      }
      (a && ((X = null), c.pointerUp(), T(), y.flush()), syncSystemPaused(), Ae(), (A = !0));
    }),
    Ae(),
    (y.usesBanner || y.usesCloudBoards) &&
      (y.usesBanner && y.setBanner(!f.noAds),
      y.usesCloudBoards && y.submitBoards(f.bestScore, f.bestWave, We(f)),
      y.openPromo()),
    window.addEventListener("resize", () => {
      y.usesBanner && !f.noAds && c?.screen === "menu" && y.setBanner(!0);
    }),
    requestAnimationFrame(Ns),
    Promise.race([ha(), new Promise((a) => window.setTimeout(a, 5e3))]).then(
      () => {
        requestAnimationFrame(() => {
          ($.render(c, 0), Ds(), y.ready());
        });
      },
    ));
}
function Fa() {
  ((tt.innerHTML = `
    <div id="stage-wrap">
      <div id="stage">
        <canvas id="game"></canvas>
        <div id="labels"></div>
        <div class="menu" id="menu"></div>
        <div class="hud hidden" id="hud"></div>
        <div class="guide hidden" id="guide"></div>
        <div class="tip-pill hidden" id="tip"></div>
        <div class="tooltip hidden" id="tooltip"></div>
        <div class="overlay hidden" id="overlay"></div>
        <div class="toast hidden" id="toast"></div>
        <div class="rotate hidden" id="rotate"></div>
        <div class="launch hidden" id="launch"></div>
      </div>
    </div>
  `),
    (Q = document.querySelector("#game")),
    ($ = new Ga(Q, document.querySelector("#labels"))),
    Ue(),
    le(),
    Os(document.body),
    jt(!0));
}
function Va() {
  const a = () => {
    (Ue(), jt());
  };
  (window.addEventListener("resize", a),
    window.visualViewport?.addEventListener("resize", a),
    window.visualViewport?.addEventListener("scroll", a),
    window.addEventListener("orientationchange", () => {
      window.setTimeout(a, 100);
    }),
    window.addEventListener("keydown", (o) => {
      !__PLAYGAMA__ && o.key === "Escape" && c.selected && (c.clearSelection(), (A = !0));
    }));
  const e = () => Z.unlock();
  (window.addEventListener("pointerdown", e, { once: !0 }),
    document.addEventListener("fullscreenchange", () => {
      ((A = !0),
        document.fullscreenElement &&
          (document.documentElement.classList.add("immersive"),
          document.body.classList.add("immersive")));
    }),
    Q.addEventListener(
      "wheel",
      (o) => {
        o.preventDefault();
        const l = Math.exp(-o.deltaY * 0.0014);
        ($.zoomAt(l, o.clientX, o.clientY), Tt());
      },
      { passive: !1 },
    ),
    Q.addEventListener("contextmenu", (o) => {
      (o.preventDefault(), c.selected && (c.clearSelection(), (A = !0)));
    }));
  const t = (o) => o.preventDefault();
  (Q.addEventListener("gesturestart", t, { passive: !1 }),
    Q.addEventListener("gesturechange", t, { passive: !1 }),
    Q.addEventListener(
      "touchstart",
      (o) => {
        if (o.touches.length === 2) {
          (o.preventDefault(), (X = null));
          const [l, d] = [o.touches[0], o.touches[1]];
          ce = {
            dist: Math.max(
              10,
              Math.hypot(d.clientX - l.clientX, d.clientY - l.clientY),
            ),
            mx: (l.clientX + d.clientX) * 0.5,
            my: (l.clientY + d.clientY) * 0.5,
          };
        }
      },
      { passive: !1 },
    ),
    Q.addEventListener(
      "touchmove",
      (o) => {
        if (o.touches.length === 2 && ce) {
          o.preventDefault();
          const [l, d] = [o.touches[0], o.touches[1]],
            h = Math.max(
              10,
              Math.hypot(d.clientX - l.clientX, d.clientY - l.clientY),
            ),
            m = (l.clientX + d.clientX) * 0.5,
            v = (l.clientY + d.clientY) * 0.5;
          ($.zoomAt(h / ce.dist, m, v), (ce = { dist: h, mx: m, my: v }), Tt());
        }
      },
      { passive: !1 },
    ));
  const s = (o) => {
    ce &&
      o.touches.length < 2 &&
      ((ce = null), (Rt = performance.now() + 220), (X = null));
  };
  (Q.addEventListener("touchend", s, { passive: !1 }),
    Q.addEventListener("touchcancel", s, { passive: !1 }),
    Q.addEventListener("pointermove", (o) => {
      if (ce) return;
      const l = Q.getBoundingClientRect();
      $.setPointer(
        (l.width ? (o.clientX - l.left) / l.width : 0.5) - 0.5,
        (l.height ? (o.clientY - l.top) / l.height : 0.5) - 0.5,
      );
      const d = $.pick(o.clientX, o.clientY),
        h = c.hover;
      if (
        (c.setHoverTile(d.tile),
        (h?.lane !== d.tile?.lane || h?.col !== d.tile?.col) && (A = !0),
        X && X.id === o.pointerId)
      ) {
        const m = o.clientX - X.x,
          v = o.clientY - X.y;
        Math.hypot(m, v) > 8 && (X.moved = !0);
        const k = !1;
        X.moved;
      }
      o.pointerType !== "touch" && d.unit != null && !c.selected
        ? Qs(o.clientX, o.clientY, d.unit)
        : d.tile || Wt();
    }),
    Q.addEventListener("pointerdown", (o) => {
      if (ce || performance.now() < Rt || hudHit(o.clientX, o.clientY)) return;
      Q.setPointerCapture(o.pointerId);
      const l = o.button === 1 || o.button === 2;
      if (
        ((X = {
          id: o.pointerId,
          x: o.clientX,
          y: o.clientY,
          moved: !1,
          panning: !1,
          forcePan: l,
        }),
        l)
      )
        return;
      const d = $.pick(o.clientX, o.clientY);
      ((c.tileTapLock = !1),
        c.setHoverTile(d.tile),
        d.orb != null && ((X.orbTap = !0), c.collectOrbUid(d.orb)));
    }),
    Q.addEventListener("pointerup", (o) => Qa(o)),
    Q.addEventListener("pointercancel", () => {
      ((X = null), c.pointerUp());
    }));
  const n = (o) =>
    o instanceof HTMLElement &&
    (o.isContentEditable || o.matches("input, textarea, select"));
  (document.addEventListener("contextmenu", (o) => {
    n(o.target) || o.preventDefault();
  }),
    document.addEventListener("selectstart", (o) => {
      n(o.target) || o.preventDefault();
    }),
    document.addEventListener("dragstart", (o) => o.preventDefault()),
    document.addEventListener(
      "touchmove",
      (o) => {
        (o.target instanceof Element ? o.target : null)?.closest(
          ".modal, .cards, .rrows, .fuse-strip",
        ) || o.preventDefault();
      },
      { passive: !1 },
    ));
  const i = (o) => {
    (ot || (y.platformPaused && !(__PLAYGAMA__ && blurPlatformPause))) &&
      (o.preventDefault(), o.stopImmediatePropagation());
  };
  for (const o of ["pointerdown", "pointerup", "click", "keydown"])
    window.addEventListener(o, i, { capture: !0 });
  const r = () => {
    f && (T(), y.flush());
  };
  (document.addEventListener("visibilitychange", () => {
    if (__PLAYGAMA__) {
      (document.hidden && r(), syncSystemPaused(), Ae());
      return;
    }
    (document.hidden && (hs(!0), r()), Ae());
  }),
    window.addEventListener("blur", () => {
      if (__PLAYGAMA__) {
        ((blurMute = !0), (lastBlurAt = performance.now()), r(), Ae());
        return;
      }
      ((Re = !0), !ot && !y.platformPaused && hs(!0), r(), Ae());
    }),
    window.addEventListener("focus", () => {
      if (__PLAYGAMA__) {
        ((blurMute = !1), syncSystemPaused(), Ae());
        return;
      }
      ((Re = !1), Ae());
    }),
    window.addEventListener(
      "pointerdown",
      () => {
        if (__PLAYGAMA__) {
          blurMute && document.hasFocus() && ((blurMute = !1), Ae());
          return;
        }
        Re && document.hasFocus() && ((Re = !1), Ae());
      },
      { capture: !0 },
    ),
    window.addEventListener("pagehide", r),
    window.addEventListener("pointerup", () => {
      c.pointerUp();
    }));
}
function hudHit(a, e) {
  return !!document
    .elementsFromPoint(a, e)
    .some(
      (t) =>
        t instanceof Element &&
        t.closest(".topbar, .cards, .bottombar, .placebar, .guide") ||
        (t.closest(".fuse-card, .fuse-strip") && t.closest("button")),
    );
}
function Qa(a) {
  const e = X;
  if (((X = null), ce || performance.now() < Rt || e?.panning || e?.forcePan || e?.moved)) {
    (c.pointerUp(), (A = !0));
    return;
  }
  if (hudHit(a.clientX, a.clientY)) {
    (c.pointerUp(), (A = !0));
    return;
  }
  const t = $.pick(a.clientX, a.clientY);
  if (e?.orbTap || t.orb != null) {
    (t.orb != null && c.collectOrbUid(t.orb),
      c.pointerUp(),
      Wt(),
      (A = !0));
    return;
  }
  (c.setHoverTile(t.tile),
    c.selected
      ? (t.tile && c.tapHovered(), c.pointerUp())
      : t.unit != null
        ? (c.inspect(t.unit), a.pointerType !== "touch" && Qs(a.clientX, a.clientY, t.unit))
        : (c.inspect(null), Wt()),
    (A = !0));
}
function hs(a) {
  c.screen === "play" && ((c.paused = a), y.gameplayStop(), (A = !0));
}
function Tt() {
  const a = document.querySelector("#zoomReset");
  a && a.classList.toggle("hidden", !$.isZoomed());
}
function Ue() {
  const a = window.visualViewport,
    e = Math.max(1, Math.round(a?.width ?? window.innerWidth)),
    t = Math.max(1, Math.round(a?.height ?? window.innerHeight)),
    s = Math.round(a?.offsetTop ?? 0),
    n = Math.round(a?.offsetLeft ?? 0),
    i = document.querySelector("#stage-wrap"),
    r = document.querySelector("#stage");
  ((tt.style.width = e + "px"),
    (tt.style.height = t + "px"),
    (tt.style.transform = s || n ? `translate(${n}px, ${s}px)` : ""),
    i && ((i.style.width = e + "px"), (i.style.height = t + "px")),
    (r.style.width = e + "px"),
    (r.style.height = t + "px"));
  const o = we(),
    l = Math.min(o ? 1.5 : 1.75, window.devicePixelRatio || 1);
  ($.resize(e, t, l),
    (c.previewFirst = o),
    document.body.classList.toggle("compact-play", e < 980 || t < 600));
}
function we() {
  if (__PLAYGAMA__ && y?.deviceType) return y.deviceType !== "desktop";
  const a = window.matchMedia("(pointer: coarse)").matches,
    e = /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry/i.test(
      navigator.userAgent,
    );
  return a || e;
}
function Gs() {
  return window.innerHeight > window.innerWidth;
}
function xe() {
  return we() && Gs() && !zs;
}
function jt(a = !1) {
  const e = xe(),
    t = document.querySelector("#rotate");
  if (t) {
    if (e) {
      ((vt = !0),
        t.classList.remove("hidden", "leaving"),
        (t.innerHTML = `
      <div class="rotate-card">
        <div class="phone-spin" aria-hidden="true">
          <svg viewBox="0 0 160 160">
            <path class="spin-arrow" d="M28 78c8-28 34-46 62-42" />
            <path class="spin-arrow" d="M132 82c-8 28-34 46-62 42" />
            <path class="spin-head" d="M86 28l12 10-16 4z" />
            <path class="spin-head" d="M74 132l-12-10 16-4z" />
            <g class="phone-body">
              <rect x="58" y="28" width="44" height="84" rx="8" />
              <rect x="64" y="38" width="32" height="58" rx="3" />
              <circle cx="80" cy="104" r="3.2" />
            </g>
          </svg>
        </div>
        <h2>${u("rotateTitle")}</h2>
        <p>${u("rotateHint")}</p>
        <button class="textbtn vertical-play" id="playVertical">${u("playVertical")}</button>
      </div>
    `),
        t.querySelector("#playVertical")?.addEventListener("click", () => {
          (Z.unlock(),
            (zs = !0),
            jt(),
            c.screen === "menu"
              ? le()
              : pe &&
                c.screen === "play" &&
                ((c.paused = !1), (pe = !1), y.gameplayStart()),
            (A = !0));
        }),
        c.screen === "play" &&
          !c.paused &&
          ((c.paused = !0), (pe = !0), y.gameplayStop()),
        (A = !0));
      return;
    }
    (vt
      ? (t.classList.add("leaving"),
        window.setTimeout(() => {
          xe() || t.classList.add("hidden");
        }, 360),
        (vt = !1))
      : a || t.classList.add("hidden"),
      we() &&
        (!a && !Gs() && Ys(),
        ct &&
          pe &&
          c.screen === "play" &&
          !O &&
          ((c.paused = !1), (pe = !1), y.gameplayStart(), (A = !0))));
  }
}
function Ns(a) {
  const e = Math.max(0, (a - us) / 1e3),
    t = Math.min(0.05, e);
  ((us = a),
    c.syncSave(f),
    Ne() || c.update(t),
    c.screen === "victory" &&
      ge > 0 &&
      !Ne() &&
      !O &&
      ((ge -= Math.min(e, 1)), ge <= 0 && ((ge = 0), Lt())),
    $.render(c, Ne() ? 0 : t),
    Ds(),
    Es(),
    requestAnimationFrame(Ns));
}
function neonIcon(kind) {
  const paths = {
    play: '<path d="M4 2.5v11l9-5.5z"/>',
    sound: '<path d="M2 6h3l4-3v10L5 10H2z"/><path d="M11 5.5a3 3 0 0 1 0 5"/>',
    mute: '<path d="M2 6h3l4-3v10L5 10H2z"/><path d="M11 6l3 4m0-4l-3 4"/>',
    pause: '<path d="M4 3h2.5v10H4zm5.5 0H12v10H9.5z"/>',
    lock: '<rect x="3.5" y="7" width="9" height="6" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/>',
    gem: '<path d="M8 2l5 4-5 8-5-8z"/>',
    bolt: '<path d="M9 1L4 9h4l-1 6 6-9H9z"/>',
    star: '<path d="M8 1.5l1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 10.8 4.3 12.8l.8-4.1L2 5.8l4.2-.5z"/>',
    gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4"/>',
    user: '<circle cx="8" cy="5.5" r="2.4"/><path d="M3 13c.8-2.4 2.6-3.4 5-3.4s4.2 1 5 3.4"/>',
    trophy: '<path d="M4 3h8v3a4 4 0 0 1-8 0z"/><path d="M8 10v2M5.5 13h5"/>',
  };
  return `<svg class="ui-ico" viewBox="0 0 16 16" aria-hidden="true">${paths[kind] || paths.star}</svg>`;
}
const PLAYGAMA_MARKS = [
  ["❤️", "gem"],
  ["🛡️", "lock"],
  ["⚙️", "gear"],
  ["❄️", "star"],
  ["✏️", "gear"],
  ["🔊", "sound"],
  ["🔇", "mute"],
  ["🔒", "lock"],
  ["💎", "gem"],
  ["⚡", "bolt"],
  ["🏆", "trophy"],
  ["👤", "user"],
  ["🤖", "user"],
  ["💥", "bolt"],
  ["🎯", "star"],
  ["🔋", "bolt"],
  ["✨", "star"],
  ["🧬", "gear"],
  ["🔌", "bolt"],
  ["⭐", "star"],
  ["🌊", "star"],
  ["❚❚", "pause"],
  ["▶", "play"],
  ["★", "star"],
  ["☆", "star"],
  ["⚙", "gear"],
  ["♻", "gear"],
  ["🔍", "gear"],
  ["⛶", "gear"],
  ["✦", "star"],
];
function stripPlaygamaMarks(text) {
  return String(text || "")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\uFE0F]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}
function escapePlaygama(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function playgamaRich(text) {
  let html = escapePlaygama(text);
  for (const [mark, kind] of PLAYGAMA_MARKS) html = html.split(mark).join(neonIcon(kind));
  return html.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\uFE0F]/gu, "");
}
function paintPlaygamaUi() {
  const root = document.querySelector("#app");
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue || "";
    if (!PLAYGAMA_MARKS.some(([mark]) => text.includes(mark)) && !/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}]/u.test(text)) continue;
    const span = document.createElement("span");
    span.className = "ui-ico-wrap";
    span.innerHTML = playgamaRich(text);
    node.parentNode?.replaceChild(span, node);
  }
  const tip = document.querySelector("#tooltip");
  if (tip && !tip.classList.contains("hidden") && tip.dataset.raw) tip.innerHTML = playgamaRich(tip.dataset.raw);
}
function Ds() {
  const a = document.querySelector("#menu"),
    e = document.querySelector("#hud"),
    t = document.querySelector("#overlay"),
    s = document.querySelector("#toast"),
    n =
      c.screen === "play" ||
      c.screen === "perk" ||
      c.screen === "victory" ||
      c.screen === "defeat";
  (a.classList.toggle("hidden", n || O !== null),
    e.classList.toggle("hidden", !n),
    A && n && !hudPointer && Is(),
    __PLAYGAMA__ && paintPlaygamaUi(),
    !xe() &&
    (c.screen === "perk" ||
      c.screen === "victory" ||
      c.screen === "defeat" ||
      (c.paused && !pe) ||
      O)
      ? (t.classList.remove("hidden"), (A || t.childElementCount === 0) && oe())
      : O || (t.classList.add("hidden"), (t.innerHTML = "")));
  const r = !t.classList.contains("hidden");
  (document.body.classList.toggle("overlay-open", r),
    $?.updateViewport?.(0, 0),
    c.messageT > 0 && !r
    ? (s.classList.remove("hidden"), (s.textContent = c.message))
    : s.classList.add("hidden"),
    cn(),
    !f.tutorialCompleted &&
      !c.tutorial &&
      c.wave >= 2 &&
      c.screen !== "menu" &&
      ((f.tutorialCompleted = !0), T()));
  const o = document.querySelector("#energyVal");
  o && (o.textContent = String(Math.floor(c.energy)));
  const coreVal = document.querySelector("#coreVal");
  (coreVal &&
    (coreVal.textContent =
      Math.max(0, Math.ceil(c.coreHp)) + "/" + c.coreMax),
    (A = !1));
}
function le() {
  const a = document.querySelector("#menu"),
    e = Ut(f),
    t = [
      { act: "almanac", label: u("almanac") },
      { act: "upgrades", label: u("upgrades") },
      { act: "shop", label: u("shop") },
      { act: "chest", label: u("chest") + (e > 0 ? " (" + e + ")" : "") },
      { act: "rating", label: "🏆 " + H("rating"), gold: !0 },
      { act: y.usesPlatformAuth && !y.isAuthorized() ? "login" : "nick", label: "👤 " + ht() },
      { act: "settings", label: "⚙️ " + u("settings") },
    ];
  (f.endlessUnlocked && t.push({ act: "endless", label: u("endless") }),
    Ha(a, {
      save: f,
      title: u("title") + ": " + u("subtitle"),
      headerExtra: pt()
        ? '<p class="ios-tip map-ios">' + M(u("iosHomeTip")) + "</p>"
        : "",
      nav: t,
      onNav: Oa,
      onPlay: (s) => {
        (Z.unlock(), je(!1, !1, s));
      },
      onLang: (s) => {
        (Z.unlock(), (f.lang = s), (f.langManual = !0));
        if (!__PLAYGAMA__)
          try {
            localStorage.setItem("bytebots-lang-set", "1");
          } catch {}
        (zt(s),
          (document.title = u("title") + ": " + u("subtitle")),
          T(),
          le());
      },
    }));
}
function Oa(a) {
  if ((Z.unlock(), Z.click(), a === "login")) {
    (y.login(), le());
    return;
  }
  if (a === "nick") {
    (Ws(), le());
    return;
  }
  a === "play"
    ? launchLevel(f.mapLevel ?? 1, () => je(!1, !1, f.mapLevel ?? 1))
    : a === "endless" && f.endlessUnlocked
      ? je(!0)
      : fe(a);
}
function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}
function playMapIntro(a) {
  if (reducedMotion()) return;
  const e = a.querySelector(".map-root");
  if (!e) return;
  (e.classList.add("map-arrive"),
    [...e.querySelectorAll(".map-node")].forEach((t, s) => {
      t.style.setProperty("--arrive", Math.min(s, 10) * 42 + "ms");
    }));
  const t = () => e.classList.remove("map-arrive");
  (e.addEventListener("pointerdown", t, { once: !0 }), window.setTimeout(t, 860));
}
let launching = !1;
function launchLevel(a, e) {
  if (launching) return;
  if (reducedMotion()) {
    e();
    return;
  }
  launching = !0;
  const t = document.querySelector(`.map-node[data-level="${a}"]`);
  t?.classList.add("launch");
  const s = document.createElement("div");
  ((s.className = "level-launch"), document.body.append(s));
  let n = !1;
  const i = () => {
    if (n) return;
    ((n = !0), (launching = !1), s.remove(), t?.classList.remove("launch"), e());
  };
  (s.addEventListener("pointerdown", i), window.setTimeout(i, 460));
}
function je(a, e = !1, t = c?.level ?? 1) {
  (e && (t = 1),
    (t = Math.max(1, Math.min(t, f.mapLevel ?? 1))),
    (O = null),
    (ge = 0),
    (f.runs += 1),
    a || (f.bestWave = Math.max(f.bestWave, t)),
    T(),
    we() && !document.fullscreenElement && !pt() && Xs());
  const s = !a && t === 1 && (e || !f.tutorialCompleted);
  (c.startRun(a, s, t),
    xe() ? ((c.paused = !0), (pe = !0)) : y.gameplayStart(),
    (A = !0),
    Is());
}
function Is() {
  const a = document.querySelector("#hud"),
    e = c.endless ? Math.max(10, c.wave) : c.levelSpec.waves,
    t = Math.min(100, (c.wave / e) * 100);
  a.innerHTML = `
    <div class="topbar">
      <div class="topbar-stats">
        <div class="logo"><b>${M(u("title"))}</b><span>${M(u("subtitle").toUpperCase())}</span></div>
        <div class="stat" data-tip="${u("tipEnergy")}">⚡ <span id="energyVal">${Math.floor(c.energy)}</span><small>${u("energy")}</small></div>
        <div class="stat" data-tip="${u("tipCrystals")}">💎 <span>${f.crystals}</span></div>
        <div class="stat corestat" data-tip="${u("tipCore")}"><span>${u("coreShort")}</span> <span id="coreVal">${Math.max(0, Math.ceil(c.coreHp))}/${c.coreMax}</span></div>
        <div class="wavebox" data-tip="${u("tipWave")}">
          <div class="label"><span>${c.endless ? u("wave") : w("level") + " " + c.level + " · " + u("wave")}</span><span>${c.wave}/${c.endless ? "∞" : e}</span></div>
          <div class="bar"><i style="width:${t}%"></i></div>
        </div>
      </div>
      <div class="topbar-actions">
        <button class="iconbtn" data-act="speed" data-tip="${M(ps() ? H("speedAd") : H("speed"))}">${c.speed > 1 ? "×2" : ps() ? "×1 ▶" : "×1"}</button>
        <button class="iconbtn" data-act="mute" data-tip="${u("tipMute")}">${f.muted || (__PLAYGAMA__ && Z.muted) ? "🔇" : "🔊"}</button>
        <button class="iconbtn" data-act="help" data-tip="${u("tipHelp")}">?</button>
        ${we() ? "" : `<button class="iconbtn" data-act="rating" data-tip="${M(H("rating"))}">🏆</button>`}
        <button class="iconbtn" data-act="pause" data-tip="${u("tipPause")}">❚❚</button>
        <button class="iconbtn zoombtn${$.isZoomed() ? "" : " hidden"}" id="zoomReset" data-act="resetZoom" data-tip="${M(H("resetZoom"))}">🔍 1×</button>
        ${we() && !document.fullscreenElement && !Zs() && !yandexFullscreenOn() ? `<button class="iconbtn fsbtn" data-act="fullscreen" data-tip="${u("tipFullscreen")}">⛶</button>` : ""}
      </div>
    </div>
    <div class="cards" id="cards"></div>
    <div class="bottombar">
      ${we() ? "" : `<button class="textbtn" data-act="almanac" data-tip="${u("tipAlmanac")}" ${c.almanacUnlocked() ? "" : "disabled"}>${u("almanac")}</button>`}
      <button class="textbtn" data-act="upgrades" data-tip="${u("tipUpgrades")}">${u("upgrades")}</button>
      <button class="textbtn" data-act="shop" data-tip="${u("tipShop")}">${u("shop")}</button>
      <button class="textbtn" data-act="chest" data-tip="${u("tipChest")}">${u("chest")}</button>
      <div class="placebar${c.selected ? "" : " hidden"}" id="placebar">
        <span>${c.selected ? (c.selected === "recycle" ? u("recycle") : u("pickTile")) : ""}</span>
        <button class="menubtn" data-act="cancelPlace">${u("cancelPlace")}</button>
      </div>
      <div class="hint">${u("tutorial")}</div>
    </div>
  `;
  const s = a.querySelector("#cards");
  for (const r of ye) {
    const o = x[r],
      l = !c.unitUnlocked(r),
      d = document.createElement("button");
    ((d.className = `card${c.selected === r ? " active" : ""}${l ? " locked" : ""}${c.guideStep === 1 && r === "energy" ? " pulse" : ""}${c.guideStep === 2 && r === "pulse" ? " pulse" : ""}${c.guideStep === 4 && r === "pulse" ? " pulse" : ""}`),
      (d.disabled = l || (c.energy < o.cost && c.selected !== r)),
      (d.dataset.tip = Fs(r)));
    const h = bs[r],
      m = l
        ? `<em class="lock">${u(h >= 4 ? "lockWave4" : h >= 3 ? "lockWave3" : "lockWave2")}</em>`
        : "";
    d.innerHTML = `<canvas width="64" height="64"></canvas><div class="meta"><b>${ee(r)}</b><span>⚡ ${o.cost}</span><i class="role">${Vs(o.role)}</i>${m}</div>`;
    const v = d.querySelector("canvas");
    (Ms(v, r),
      d.addEventListener("pointerenter", () => {
        c.cardHover = r;
      }),
      d.addEventListener("pointerleave", () => {
        c.cardHover === r && (c.cardHover = null);
      }),
      d.addEventListener("pointerdown", (k) => {
        ((cardPress = { id: r, x: k.clientX, y: k.clientY, pointer: k.pointerId }),
          (hudPointer = !0));
      }),
      d.addEventListener("pointerup", (k) => {
        const moved =
          !cardPress ||
          cardPress.id !== r ||
          Math.hypot(k.clientX - cardPress.x, k.clientY - cardPress.y) > 14;
        ((cardPress = null), (hudPointer = !1));
        if (moved) return;
        (k.preventDefault(), c.select(r), (A = !0));
      }),
      d.addEventListener("pointercancel", () => {
        ((cardPress = null), (hudPointer = !1));
      }),
      s.appendChild(d));
  }
  const n = document.createElement("button");
  ((n.className = `card recycle${c.selected === "recycle" ? " active" : ""}`),
    (n.dataset.tip = u("tipRecycle")),
    (n.innerHTML = `<div class="meta"><b>${u("recycle")}</b><span>♻</span></div>`),
    (n.title = u("recycleHint")),
    n.addEventListener("pointerdown", (r) => {
      ((cardPress = {
        id: "recycle",
        x: r.clientX,
        y: r.clientY,
        pointer: r.pointerId,
      }),
        (hudPointer = !0));
    }),
    n.addEventListener("pointerup", (r) => {
      const moved =
        !cardPress ||
        cardPress.id !== "recycle" ||
        Math.hypot(r.clientX - cardPress.x, r.clientY - cardPress.y) > 14;
      ((cardPress = null), (hudPointer = !1));
      if (moved) return;
      (r.preventDefault(), c.select("recycle"), (A = !0));
    }),
    n.addEventListener("pointercancel", () => {
      ((cardPress = null), (hudPointer = !1));
    }),
    s.appendChild(n));
  const i = ln();
  (i && a.insertAdjacentHTML("beforeend", i),
    a.querySelectorAll("[data-partner]").forEach((r) => {
      r.addEventListener("click", () => {
        const o = r.dataset.partner;
        (o && c.select(o), (A = !0));
      });
    }),
    a.querySelectorAll("[data-act]").forEach((r) => {
      r.addEventListener("click", () => Za(r.getAttribute("data-act") || ""));
    }),
    Os(a));
}
function Za(a) {
  (Z.click(),
    a === "mute"
      ? ((f.muted = !f.muted), Z.setMuted(f.muted), T(), (A = !0))
      : a === "help"
        ? fe("help")
        : a === "pause"
          ? ((c.paused = !c.paused),
            c.paused ? y.gameplayStop() : y.gameplayStart(),
            (A = !0))
          : a === "resetZoom"
            ? ($.resetZoom(), Tt())
            : a === "fullscreen"
              ? (pt()
                  ? fe("iosFs")
                  : document.fullscreenElement || yandexFullscreenOn()
                    ? (y.mode === "yandex"
                        ? y.sdk?.screen?.fullscreen?.exit?.()
                        : document.exitFullscreen?.())
                    : Xs(),
                (A = !0))
              : a === "speed"
                ? Xa()
                : a === "cancelPlace"
                  ? (c.clearSelection(), (A = !0))
                  : fe(a));
}
function ps() {
  if (__PLAYGAMA__ && !y.rewardedAvailable) return false;
  return y.mode !== "local" && !f.permX2 && !f.speedX2Unlocked && c.speed <= 1;
}
async function Xa() {
  if (c.speed > 1) {
    ((c.speed = 1), (A = !0));
    return;
  }
  if (f.permX2 || f.speedX2Unlocked || y.mode === "local" || (__PLAYGAMA__ && !y.rewardedAvailable)) {
    ((f.speedX2Unlocked = !0), (c.speed = 2), T(), (A = !0));
    return;
  }
  ((await ut()) && ((f.speedX2Unlocked = !0), (c.speed = 2), T()), (A = !0));
}
function oe() {
  const a = document.querySelector("#overlay");
  if (O) {
    ((a.innerHTML = Ya(O)), Ka(a));
    return;
  }
  if (c.paused && c.screen === "play") {
    ((a.innerHTML = `<div class="panel"><h2>${u("pause")}</h2><div class="row"><button class="menubtn primary" data-act="resume">${u("resume")}</button><button class="menubtn" data-act="menu">${u("toMenu")}</button><button class="menubtn" data-act="help">${u("help")}</button><button class="menubtn" data-act="rating">🏆</button><button class="menubtn" data-act="almanac">${u("almanac")}</button></div></div>`),
      a.querySelector("[data-act=resume]")?.addEventListener("click", () => {
        ((c.paused = !1), y.gameplayStart(), (A = !0));
      }),
      a.querySelector("[data-act=menu]")?.addEventListener("click", Lt),
      a.querySelector("[data-act=help]")?.addEventListener("click", () => fe("help")),
      a.querySelector("[data-act=rating]")?.addEventListener("click", () => fe("rating")),
      a.querySelector("[data-act=almanac]")?.addEventListener("click", () => fe("almanac")));
    return;
  }
  if (c.screen === "perk") {
    const donateReady = !y.usesCatalog || !!y.product("reward_boost") || !!y.product("rewardBoost") || (f.rewardBoosts || 0) > 0;
    const donateLabel = (f.rewardBoosts || 0) > 0 ? u("takeDonate") : y.usesCatalog && (y.product("reward_boost") || y.product("rewardBoost")) ? u("takeDonate") : y.mode === "local" ? u("takeDonate") : u("rewardLocked");
    ((a.innerHTML = `
      <div class="perkbar">
        <h2>${u("perkTitle")}</h2>
        <p>${u("perkHint")}</p>
        <div class="perks">
          ${c.perkOffer
            .map(
              (e) => `<div class="perk reward-card">
                <b>${cardTitle(e)}</b>
                <span>${u("rewardFree")}: ${formatCardValue(e, !1)}</span>
                <span>${u("rewardBoosted")}: ${formatCardValue(e, !0)}</span>
                <small>${cardDesc(e, !1)}</small>
                <div class="row reward-actions">
                  <button class="menubtn" data-free="${e}">${u("takeFree")}</button>
                  ${y.rewardedAvailable ? `<button class="menubtn" data-ad="${e}">${u("takeAd")}</button>` : ""}
                  <button class="menubtn gold" data-donate="${e}" ${donateReady ? "" : "disabled"}>${donateLabel}</button>
                </div>
              </div>`,
            )
            .join("")}
        </div>
      </div>
    `),
      a.querySelectorAll("[data-free]").forEach((e) => {
        e.addEventListener("click", () => {
          (c.claimLevelReward(e.getAttribute("data-free"), "free"), T(), (A = !0));
        });
      }),
      a.querySelectorAll("[data-ad]").forEach((e) => {
        e.addEventListener("click", () => void claimBoosted(e.getAttribute("data-ad"), "ad"));
      }),
      a.querySelectorAll("[data-donate]").forEach((e) => {
        e.addEventListener("click", () => void claimBoosted(e.getAttribute("data-donate"), "donate"));
      }));
    return;
  }
  if (c.screen === "victory" || c.screen === "defeat") {
    const e = c.screen === "victory",
      t = !c.endless,
      s = t
        ? e
          ? w("level") +
            " " +
            c.level +
            " · " +
            w("completed") +
            ". " +
            w("level") +
            " " +
            (c.level + 1) +
            " " +
            w("unlocked") +
            "."
          : w("level") + " " + c.level + " · " + w("lost")
        : u("defeatText");
    ((a.innerHTML = `
      <div class="panel result-panel">
        <h2>${u(e ? "victory" : "defeat")}</h2>
        ${e && t ? '<div class="result-stars">' + "★".repeat(xt) + "☆".repeat(3 - xt) + "</div>" : ""}
        <p>${M(s)}</p>
        <p>${u("crystalsGain")}: ${c.crystalsEarned}</p>
        ${e && t ? `<p class="return-note">${w("nextHook").replace("{n}", String(c.level + 1)).replace("{b}", String(Ie(c.level + 1).bosses.length))}</p>` : ""}
        <div class="row">
          ${e && t ? `<button class="menubtn primary" data-act="nextLevel">${w("nextLevel")}</button>` : ""}
          <button class="menubtn ${e ? "" : ""}" data-act="menu">${w("back")}</button>
          ${e && y.rewardedAvailable ? `<button class="menubtn" data-act="doubleWin">${u("doubleReward")}</button>` : ""}
          ${e ? "" : `<button class="menubtn primary" data-act="retry">${u("retry")}</button>${y.rewardedAvailable ? `<button class="menubtn" data-act="continueAd">${u("continueAd")}</button>` : ""}<button class="menubtn" data-act="upgrades">${u("upgrades")}</button>`}
          <button class="menubtn gold" data-act="rating">🏆 ${M(H("rating"))}</button>
        </div>
      </div>
    `),
      a
        .querySelector("[data-act=retry]")
        ?.addEventListener("click", () => je(c.endless, !1, c.level)),
      a
        .querySelector("[data-act=upgrades]")
        ?.addEventListener("click", () => fe("upgrades")),
      a
        .querySelector("[data-act=rating]")
        ?.addEventListener("click", () => fe("rating")),
      a.querySelector("[data-act=menu]")?.addEventListener("click", Lt),
      a.querySelector("[data-act=nextLevel]")?.addEventListener("click", () => je(!1, !1, c.level + 1)),
      a.querySelector("[data-act=doubleWin]")?.addEventListener("click", () => void doubleVictory()),
      a.querySelector("[data-act=continueAd]")?.addEventListener("click", () => void continueAfterAd()));
  }
}
function Ya(a) {
  if (a === "rating") return rn();
  if (a === "nick" && y.usesPlatformAuth)
    return `<div class="modal"><h2>${M(H("account"))}</h2><p>${M(H(y.isAuthorized() ? "ratingYandex" : "ratingGuest"))}</p><div class="row modal-actions">${y.isAuthorized() ? "" : `<button class="menubtn primary" data-act="login">${M(H("login"))}</button>`}<button class="menubtn" data-close>${u("close")}</button></div></div>`;
  if (a === "nick")
    return `<div class="modal"><h2>${M(H("nickTitle"))}</h2>
      <p>${M(y.usesPlatformAuth ? H("nickYandex") : H("nickLocal"))}</p>
      <input id="nickInput" class="nick-input" type="text" maxlength="18" autocomplete="off" value="${M(ht())}" />
      <div class="row modal-actions"><button class="menubtn primary" data-act="saveNick">${M(H("save"))}</button><button class="menubtn" data-close>${u("close")}</button></div></div>`;
  if (a === "iosFs")
    return '<div class="modal"><h2>Полный экран на iPhone</h2><p>На iPhone Safari блокирует системный фулскрин в браузере. Чтобы играть на 100% без рамок: нажми <b>«Поделиться» (↑)</b> внизу → <b>«На экран «Домой»»</b> и открой игру с иконки.</p><div class="row modal-actions"><button class="menubtn primary" data-close>Понятно</button></div></div>';
  if (a === "almanac")
    return `<div class="modal"><h2>${u("almanacTitle")}</h2><p>${u("almanacHint")}</p><div class="grid2">${Gt.map(Ja).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${u("close")}</button></div></div>`;
  if (a === "upgrades")
    return `<div class="modal"><h2>${u("upgradesTitle")}</h2><p>${w("endlessUp")}</p><p>💎 ${f.crystals}</p><div class="grid2">${ka
      .map((e) => {
        const t = f.upgrades[e] ?? 0,
          s = gs(e, t),
          n = Pa(e),
          i = (Pt(t) + 1) * 5;
        return `<div class="entry upgrade-entry"><b>${n.icon} ${M(n.name)}</b><small>Lv ${t} · ${$t(e, t)} → ${$t(e, t + 1)}</small><small>${w("milestones")}: ${Pt(t)} · ${w("milestone")} ${i}</small><div class="row"><button class="menubtn" data-up="${e}" ${f.crystals < s ? "disabled" : ""}>${u("buy")} · ${s}💎</button></div></div>`;
      })
      .join(
        "",
      )}</div><div class="row modal-actions"><button class="menubtn" data-close>${u("close")}</button></div></div>`;
  if (a === "shop") {
    const e = y.usesCatalog,
      t = e ? Yt.filter((n) => y.product(ze[n.id]) || y.product(n.id)) : Yt,
      s = e ? H(t.length ? "shopYandex" : __PLAYGAMA__ ? "shopPlaygama" : "shopUnavailable") : u("shopHint");
    return `<div class="modal"><h2>${u("shopTitle")}</h2><p>${M(s)}</p><p>${u("shopChests")}</p><div class="grid2">${t
      .map((n) => {
        const i =
          (n.id === "noAds" && f.noAds) ||
          (n.id === "permX2" && f.permX2) ||
          (n.id === "autoCollect" && f.autoCollect) ||
          (n.id === "comfortBundle" && f.autoCollect && f.permX2) ||
          (n.id === "starterPack" && f.starterPackBought);
        let r = `${n.yans} YAN`;
        if (e) {
          const o = y.product(ze[n.id]) || y.product(n.id);
          let l = "";
          try {
            l = o.getPriceCurrencyImage?.("small") || "";
          } catch {}
          const d = o.priceCurrencyCode || "",
            h = o.price || `${o.priceValue || ""} ${d}`;
          r = `${M(h)}${l ? ` <img class="currency-icon" src="${M(l)}" alt="${M(d)}" />` : d && !String(h).includes(d) ? ` ${M(d)}` : ""}`;
        }
        const tag =
          n.id === "starterPack"
            ? `<em class="shop-tag">${f.lang === "en" ? "Best first buy" : f.lang === "tr" ? "İlk alım" : "Лучший первый набор"}</em>`
            : n.id === "comfortBundle"
              ? `<em class="shop-tag">${f.lang === "en" ? "Convenience" : f.lang === "tr" ? "Konfor" : "Удобство"}</em>`
              : n.id === "progressPack"
                ? `<em class="shop-tag">${f.lang === "en" ? "Faster progress" : f.lang === "tr" ? "Daha hızlı ilerleme" : "Быстрее прогресс"}</em>`
                : "";
        return `<div class="entry${n.id === "starterPack" || n.id === "comfortBundle" || n.id === "progressPack" ? " featured" : ""}">${tag}<b>${sa(n.id)}</b><small>${u(`shopDesc.${n.id}`)}</small><div class="row"><button class="menubtn" data-shop="${n.id}" ${i || et ? "disabled" : ""}>${i ? u("owned") : r}</button></div></div>`;
      })
      .join(
        "",
      )}</div><div class="row modal-actions"><button class="menubtn" data-close>${u("close")}</button></div></div>`;
  }
  if (a === "chest") {
    const e = Ut(f);
    return `<div class="modal"><h2>${u("chestTitle")}</h2><p>${u("chestHint")}</p><p>${e > 0 ? `${u("chestReady")}: ${e}💎` : u("chestEmpty")}</p>${f.starterChestClaimed ? "" : `<p>${u("starterChest")}</p>`}<div class="row"><button class="menubtn primary" data-act="claim" ${e <= 0 ? "disabled" : ""}>${u("claim")}</button>${!__PLAYGAMA__ || y.rewardedAvailable ? `<button class="menubtn" data-act="claim2" ${e <= 0 ? "disabled" : ""}>${u("claimX2")}</button>` : ""}<button class="menubtn" data-close>${u("close")}</button></div></div>`;
  }
  return a === "help"
    ? `<div class="modal help"><h2>${u("helpTitle")}</h2><p>${w("help")}</p><p>${u("helpBody")}</p><p>${u("helpControls")}</p><div class="help-grid"><div>⚡ ${u("energy")}</div><div>${u("coreHud")}</div><div>${u("fusionReady")}</div><div>${u("recycle")}</div></div><div class="row modal-actions"><button class="menubtn primary" data-act="replay">${u("replayTutorial")}</button><button class="menubtn" data-close>${u("close")}</button></div></div>`
    : `<div class="modal"><h2>${u("settings")}</h2><div class="row">
    <button class="menubtn" data-lang="ru">Русский</button>
    <button class="menubtn" data-lang="en">English</button>
    <button class="menubtn" data-lang="tr">Türkçe</button>
    <button class="menubtn" data-act="mute">${f.muted ? u("muted") : u("unmuted")}</button>
    <button class="menubtn" data-act="replay">${u("replayTutorial")}</button>
    <button class="menubtn" data-close>${u("close")}</button>
  </div></div>`;
}
function Ja(a) {
  const e = f.discovered.includes(a),
    t = x[a],
    s = t.parents ? `${ee(t.parents[0])} + ${ee(t.parents[1])}` : "";
  return e
    ? `<div class="entry"><b>${ee(a)}</b><small>${u("recipe")}: ${s}</small><small>${lt(a)}</small><div class="recipe-icons"><canvas data-unit="${t.parents?.[0] ?? ""}" width="40" height="40"></canvas><span>+</span><canvas data-unit="${t.parents?.[1] ?? ""}" width="40" height="40"></canvas><span>→</span><canvas data-unit="${a}" width="40" height="40"></canvas></div></div>`
    : `<div class="entry locked"><b>???</b><small>${u("locked")}</small></div>`;
}
function Ka(a) {
  (a.querySelectorAll("[data-tab]").forEach((t) => {
    t.addEventListener("click", () => {
      ((De = t.dataset.tab), oe());
    });
  }),
    a.querySelector("[data-act=editnick]")?.addEventListener("click", () => {
      (Ws(), oe());
    }),
    a.querySelector("#rateRows") && on(),
    a.querySelectorAll("canvas[data-unit]").forEach((t) => {
      const s = t.dataset.unit;
      s && Ms(t, s);
    }),
    a.querySelector("[data-close]")?.addEventListener("click", () => {
      ((O = null),
        c.screen === "play" && ((c.paused = !1), y.gameplayStart()),
        (A = !0),
        c.screen === "menu" && le());
    }),
    a.querySelectorAll("[data-lang]").forEach((t) => {
      t.addEventListener("click", () => {
        ((f.lang = t.getAttribute("data-lang")), (f.langManual = !0));
        if (!__PLAYGAMA__)
          try {
            localStorage.setItem("bytebots-lang-set", "1");
          } catch {}
        (zt(f.lang),
          (document.title = u("title") + ": " + u("subtitle")),
          T(),
          (A = !0),
          le(),
          oe());
      });
    }),
    a.querySelector("[data-act=replay]")?.addEventListener("click", () => {
      ((O = null), je(!1, !0));
    }),
    a.querySelector("[data-act=mute]")?.addEventListener("click", () => {
      ((f.muted = !f.muted), Z.setMuted(f.muted), T(), oe());
    }),
    a.querySelectorAll("[data-up]").forEach((t) => {
      t.addEventListener("click", () => {
        const s = t.getAttribute("data-up"),
          n = gs(s, f.upgrades[s]);
        f.crystals < n ||
          ((f.crystals -= n),
          (f.upgrades[s] += 1),
          T(),
          y.submitBoards(f.bestScore, f.bestWave, We(f)),
          Z.click(),
          oe(),
          le());
      });
    }),
    a.querySelectorAll("[data-shop]").forEach((t) => {
      t.addEventListener("click", () => void tn(t.getAttribute("data-shop")));
    }));
  const e = a.querySelector("#nickInput");
  if (e) {
    const t = () => {
      const s = e.value.trim().replace(/\s+/g, " ").slice(0, 18);
      (s && ((f.nickname = s), T()), a.querySelector("[data-close]")?.click());
    };
    (a.querySelector("[data-act=saveNick]")?.addEventListener("click", t),
      e.addEventListener("keydown", (s) => {
        s.key === "Enter" && t();
      }));
  }
  (a.querySelector("[data-act=login]")?.addEventListener("click", () => {
    (T(), y.login());
  }),
    a.querySelector("[data-act=claim]")?.addEventListener("click", () => Us(1)),
    a
      .querySelector("[data-act=claim2]")
      ?.addEventListener("click", () => void an()));
}
function fe(a) {
  ((O = a),
    a === "shop" &&
      y.mode === "yandex" &&
      (async () => (
        await y.refreshCatalog(),
        await y.restorePurchases(f),
        f.noAds && y.setBanner(!1),
        O === "shop" && oe()
      ))(),
    c.screen === "play" && ((c.paused = !0), y.gameplayStop()),
    (A = !0),
    document.querySelector("#overlay").classList.remove("hidden"),
    oe());
}
function Lt() {
  ((ge = 0),
    (c.screen = "menu"),
    Sa(),
    (c.paused = !1),
    (pe = !1),
    (O = null),
    y.gameplayStop(),
    (A = !0),
    le(),
    f.noAds ||
      (__PLAYGAMA__
        ? y.showInterstitial()
        : (f.mapLevel ?? 1) > 3 &&
          Date.now() - xtInterstitial > 180000 &&
          ((xtInterstitial = Date.now()), y.showInterstitial())));
}
let xtInterstitial = 0;
async function $a() {
  ((await ut()) && c.rerollPerks(), (A = !0));
}
async function _a() {
  (y.mode !== "local" && !(await ut())) ||
    (c.takePerks([...c.perkOffer]), (A = !0));
}
async function ut() {
  if (gt) return !1;
  gt = !0;
  try {
    return f.adSkip > 0 ? ((f.adSkip -= 1), T(), !0) : await y.showRewarded();
  } finally {
    gt = !1;
  }
}
function en() {
  return new Promise((a) => {
    const e = document.querySelector("#overlay");
    e.classList.remove("hidden");
    let t = 1.5;
    e.innerHTML = `<div class="modal adbox"><h2>${u("adTitle")}</h2><p>${u("adWait")} <b id="adLeft">1.5</b>s</p><button class="menubtn" data-skip ${f.adSkip > 0 ? "" : "disabled"}>${u("adSkip")}</button></div>`;
    const s = e.querySelector("#adLeft"),
      n = window.setInterval(() => {
        ((t -= 0.1),
          (s.textContent = Math.max(0, t).toFixed(1)),
          t <= 0 && (window.clearInterval(n), a(!0), (A = !0)));
      }, 100);
    e.querySelector("[data-skip]")?.addEventListener("click", () => {
      f.adSkip <= 0 ||
        ((f.adSkip -= 1), T(), window.clearInterval(n), a(!0), (A = !0));
    });
  });
}
async function tn(a) {
  if (et) return;
  et = !0;
  let e = !1;
  try {
    e = await y.purchase(a, f);
  } finally {
    et = !1;
  }
  (e &&
    (T(), Z.pickup(), a === "noAds" && y.usesBanner && y.setBanner(!1)),
    O && oe(),
    le(),
    (A = !0));
}
function sn(a, e) {
  (a === "noAds" && (f.noAds = !0),
    a === "permX2" && ((f.permX2 = !0), (f.speedX2Unlocked = !0)),
    a === "autoCollect" && (f.autoCollect = !0),
    a === "comfortBundle" &&
      ((f.autoCollect = !0), (f.permX2 = !0), (f.speedX2Unlocked = !0)));
  if (!e) return;
  if (a === "starterPack") {
    if (f.starterPackBought) return;
    f.starterPackBought = !0;
  }
  const item = Yt.find((n) => n.id === a);
  if (!item) return;
  ((f.crystals += item.crystals || 0),
    (f.adSkip += item.skips || 0),
    item.boosts && (f.rewardBoosts = (f.rewardBoosts || 0) + item.boosts));
}
function Us(a) {
  const e = Ut(f);
  e <= 0 ||
    ((f.crystals += e * a),
    (f.starterChestClaimed = !0),
    (f.lastChestAt = Date.now()),
    T(),
    Z.pickup(),
    oe(),
    le());
}
async function an() {
  (await ut()) && Us(2);
}
function nn(a) {
  f.discovered.includes(a) || (f.discovered.push(a), T());
}
let cardPress = null,
  hudPointer = !1;
let De = "score",
  js = [];
function M(a) {
  return a.replace(
    /[&<>"']/g,
    (e) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        e
      ] ?? e,
  );
}
function ht() {
  if (y.usesPlatformAuth)
    return y.playerName() || (y.isAuthorized() ? H("player") : H("guest"));
  return f.nickname || H("player");
}
function Ws() {
  fe("nick");
}
function Ke(a) {
  const e = c.endless ? a : c.level,
    t =
      (c.endless ? a : (c.level - 1) * 3 + a) * 1e3 +
      c.runKills * 10 +
      c.crystalsEarned * 5;
  ((f.bestWave = Math.max(f.bestWave, e)),
    (f.bestScore = Math.max(f.bestScore, t)),
    y.submitBoards(f.bestScore, f.bestWave, We(f)));
}
function rn() {
  const a = [
      ["score", "⭐ " + H("byScore")],
      ["wave", "🌊 " + H("byWave")],
      ["upgrades", "⚡ " + H("byUpgrades")],
    ],
    e = za(f)
      .map(
        (r) =>
          `<div class="rstat"><small>${M(r.label)}</small><b>${r.value}</b></div>`,
      )
      .join(""),
    t = y.usesCloudBoards,
    s = t && !y.isAuthorized(),
    n = H(t ? (s ? "ratingGuest" : "ratingYandex") : __PLAYGAMA__ ? "ratingPlaygama" : "ratingLocal"),
    i = t;
  return `<div class="modal rating"><h2>🏆 ${M(H("rating"))}</h2>
    <div class="rprofile">👤 <b>${M(ht())}</b> ${i ? "" : `<button class="menubtn" data-act="editnick" aria-label="${M(H("nickTitle"))}">✏️</button>`}</div>
    <div class="rstats">${e}</div>
    <div class="rtabs">${a.map(([r, o]) => `<button class="menubtn${De === r ? " primary" : ""}" data-tab="${r}">${M(o)}</button>`).join("")}</div>
    <div class="rrows" id="rateRows">${qs(js)}</div>
    <p class="rcap">${M(n)}</p>
    <div class="row modal-actions">${s ? `<button class="menubtn primary" data-act="login">${M(H("login"))}</button>` : ""}<button class="menubtn" data-close>${u("close")}</button></div></div>`;
}
let Bt = !1;
function qs(a) {
  return a.length
    ? a
        .map(
          (e) =>
            `<div class="rrow${e.me ? " me" : ""}"><span>#${e.rank}</span><b>${e.bot ? "🤖 " : ""}${M(e.name || H("player"))}</b><em>${e.score}</em></div>`,
        )
        .join("")
    : `<p class="rcap">${M(H(Bt ? "ratingEmpty" : "loading"))}</p>`;
}
async function on() {
  const a = De;
  Bt = !1;
  let e;
  if (
    (y.usesCloudBoards
      ? (e = (y.hasBoards() ? await y.boardEntries(a) : null) ?? [])
      : (e = await Ca(f, a, ht())),
    a !== De)
  )
    return;
  ((js = e), (Bt = !0));
  const t = document.querySelector("#rateRows");
  t && a === De && (t.innerHTML = qs(e));
}
function T() {
  if (__PLAYGAMA__) f.langManual = !!f.langManual;
  y.persist(f);
}
function Fs(a) {
  const e = x[a],
    t = e.parents ? u("roleHybrid") : Vs(e.role);
  return `${ee(a)}. ${t} HP ${e.hp}. ${lt(a)}. ${u("fusionHint")}`;
}
function Vs(a) {
  return u(
    a === "eco"
      ? "roleEco"
      : a === "ranged"
        ? "roleRanged"
        : a === "melee"
          ? "roleMelee"
          : a === "tank"
            ? "roleTank"
            : a === "control"
              ? "roleControl"
              : a === "support"
                ? "roleSupport"
                : "roleHybrid",
  );
}
function lt(a) {
  const e = x[a],
    t = [];
  return (
    e.genAmount && t.push(u("bonusGen").replace("{n}", String(e.genAmount))),
    e.crystal && t.push(u("bonusCrystal")),
    e.pierce
      ? t.push(u("bonusPierce"))
      : e.damage && t.push(u("bonusShot").replace("{n}", String(e.damage))),
    e.melee && e.aoe
      ? t.push(u("bonusSaw"))
      : e.melee && t.push(u("bonusMelee")),
    (e.blocks || e.reflect) && t.push(u("bonusShield")),
    e.slow && t.push(u("bonusFrost")),
    e.chain && t.push(u("bonusTesla")),
    e.auraSpeed && t.push(u("bonusAura")),
    e.parents && t.unshift(`${u("hp")} ${e.hp}`),
    t.slice(0, 3).join(" · ") || `${u("hp")} ${e.hp}`
  );
}
function ln() {
  const a = c.fusionFocus(),
    s = c.hover
      ? c.units.find((o) => o.lane === c.hover.lane && o.col === c.hover.col)
      : void 0;
  if (a && s) {
    const o = be(s.id, a);
    if (o)
      return `<div class="fuse-card"><small>${u("fusePreview")}${re(s.id) ? "" : " · " + u("fuseAgain")}</small><div class="fuse-row"><img class="fuse-ava" src="${Le(s.id)}" alt="" /><em>+</em><img class="fuse-ava" src="${Le(a)}" alt="" /><em>→</em><span class="fuse-hyb"><img class="fuse-ava" src="${Le(s.id)}" alt="" /><img class="fuse-mini" src="${Le(a)}" alt="" /></span><div class="fuse-txt"><b>${ee(o)}${re(s.id) ? "" : " · " + u("fuseTier") + " " + ((s.tier || 1) + 1)}</b><span>${u("fuseGained")}: ${nextFuseLabel(s, a)}</span></div></div></div>`;
  }
  const n =
    c.inspectUid != null ? c.units.find((o) => o.uid === c.inspectUid) : void 0;
  if (!n) return "";
  const r = c
    .fusionRecipes(n.id)
    .map(
      (o) =>
        `<button class="recipe" data-partner="${o.partner}"><img class="rec-ava" src="${Le(o.partner)}" alt="" /><div><b>${ee(o.partner)} → ${ee(o.hybrid)}</b><small>${lt(o.hybrid)}</small></div></button>`,
    )
    .join("");
  const traitLine = (n.tier || 0) > 0
    ? `${u("fuseTier")} ${n.tier || 1}${n.lastProp ? " · " + fusePropLabel(n.lastProp, n.traits) : ""}`
    : u("fuseWith");
  return `<div class="fuse-strip"><b>${ee(n.id)}</b><span>${traitLine}</span>${r}</div>`;
}
function fs(a) {
  return ye.includes(a);
}
function Qs(a, e, t) {
  const s = c.units.find((n) => n.uid === t);
  s && Ct(Fs(s.id), a, e);
}
function Ct(a, e, t, anchor) {
  const s = document.querySelector("#tooltip");
  if (!s) return;
  if (__PLAYGAMA__) {
    s.dataset.raw = a;
    s.innerHTML = playgamaRich(a);
  } else s.textContent = a;
  s.classList.remove("hidden");
  const n = document.querySelector("#stage").getBoundingClientRect();
  const tipW = Math.min(240, s.offsetWidth || 240);
  const tipH = s.offsetHeight || 48;
  let left = e - n.left + 12;
  let top = t - n.top + 12;
  if (anchor) {
    const r = anchor.getBoundingClientRect();
    left = r.left - n.left;
    top = r.top - n.top - tipH - 8;
    const guide = document.querySelector(".guide:not(.hidden)");
    if (guide) {
      const g = guide.getBoundingClientRect();
      if (top + tipH > g.top - n.top - 6) top = g.top - n.top - tipH - 8;
    }
    if (top < 8) top = Math.max(8, r.top - n.top - tipH - 8);
  }
  ((s.style.left = `${Math.min(n.width - tipW - 8, Math.max(8, left))}px`),
    (s.style.top = `${Math.min(n.height - tipH - 8, Math.max(8, top))}px`));
}
function Wt() {
  document.querySelector("#tooltip")?.classList.add("hidden");
}
function Os(a) {
  a.querySelectorAll("[data-tip]").forEach((e) => {
    (e.addEventListener("pointerenter", (t) => {
      t.pointerType !== "touch" &&
        Ct(e.dataset.tip || "", t.clientX, t.clientY, e);
    }),
      e.addEventListener("pointerleave", () => Wt()),
      e.addEventListener("pointerdown", (t) => {
        t.pointerType === "touch" &&
          (window.clearTimeout(yt),
          (yt = window.setTimeout(
            () => Ct(e.dataset.tip || "", t.clientX, t.clientY, e),
            420,
          )));
      }),
      e.addEventListener("pointerup", () => window.clearTimeout(yt)));
  });
}
let dn = !1;
function Zs() {
  return (
    navigator.standalone === !0 ||
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches
  );
}
function pt() {
  return y.mode === "yandex" || y.mode === "playgama"
    ? !1
    : (/iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) &&
        !Zs();
}
function yandexFullscreenOn() {
  try {
    return y.sdk?.screen?.fullscreen?.status === "on";
  } catch {
    return !1;
  }
}
function Xs() {
  if (pt()) {
    (window.scrollTo(0, 1),
      document.documentElement.classList.add("immersive"),
      document.body.classList.add("immersive"),
      Ue());
    return;
  }
  if (y.mode === "yandex" && y.sdk?.screen?.fullscreen?.request) {
    try {
      const e = y.sdk.screen.fullscreen.request();
      e && typeof e.catch == "function" && e.catch(() => {});
    } catch {}
  } else {
    const a = document.documentElement;
    try {
      const e = a.requestFullscreen
        ? a.requestFullscreen({ navigationUI: "hide" })
        : (a.webkitRequestFullscreen?.() ?? a.webkitRequestFullScreen?.());
      e && typeof e.catch == "function" && e.catch(() => {});
    } catch {}
  }
  if (!zs)
    try {
      const e = screen.orientation?.lock?.("landscape");
      e && typeof e.catch == "function" && e.catch(() => {});
    } catch {}
  (window.scrollTo(0, 1),
    document.documentElement.classList.add("immersive"),
    document.body.classList.add("immersive"),
    Ue());
}
async function Ys() {
  !we() ||
    dn ||
    (document.documentElement.classList.add("immersive"),
    document.body.classList.add("immersive"),
    (ct = !0),
    document.querySelector("#launch")?.classList.add("hidden"),
    Ue());
}
function cn() {
  const a = document.querySelector("#guide"),
    e = document.querySelector("#tip");
  if (!a || !e) return;
  const t =
      c.guideStep === 1
        ? "guide1"
        : c.guideStep === 2
          ? "guide2"
          : c.guideStep === 3
            ? "guide3"
            : c.guideStep === 4
              ? "guide4"
              : "",
    s = c.screen === "play" && t && !O && !xe() ? `${f.lang}:${t}` : "";
  (s && s !== Je
    ? ((Je = s),
      a.classList.remove("hidden"),
      (a.innerHTML = `<p>${u(t)}</p><button class="menubtn" id="skipGuide">${u("skipTutorial")}</button>`),
      a.querySelector("#skipGuide")?.addEventListener("click", () => {
        (c.skipTutorial(),
          (f.tutorialCompleted = !0),
          T(),
          (Je = ""),
          (A = !0));
      }))
    : s || ((Je = ""), a.classList.add("hidden")),
    c.tip && c.screen === "play" && !t
      ? (e.classList.remove("hidden"), (e.textContent = c.tip))
      : e.classList.add("hidden"));
}
async function claimBoosted(a, e) {
  if (!a || c.screen !== "perk") return;
  if (e === "ad") {
    if (!(await ut())) return;
    (c.claimLevelReward(a, "boost"), T(), (A = !0));
    return;
  }
  if ((f.rewardBoosts || 0) > 0) {
    ((f.rewardBoosts -= 1), c.claimLevelReward(a, "boost"), T(), (A = !0));
    return;
  }
  if (y.usesCatalog && !y.product("reward_boost") && !y.product("rewardBoost")) return;
  const t = await y.purchase("rewardBoost", f);
  if (!t) return;
  if ((f.rewardBoosts || 0) > 0) f.rewardBoosts -= 1;
  (c.claimLevelReward(a, "boost"), T(), Z.pickup(), (A = !0));
}
async function doubleVictory() {
  if (c.screen !== "victory" || c.endless) return;
  const a = "L" + c.level;
  if (f.victoryDoubled?.[a]) return;
  if (!(await ut())) return;
  const e = Math.max(0, c.crystalsEarned);
  ((f.crystals += e),
    (c.crystalsEarned += e),
    (f.victoryDoubled = { ...(f.victoryDoubled || {}), [a]: 1 }),
    T(),
    (A = !0),
    oe());
}
async function continueAfterAd() {
  if (c.screen !== "defeat" || c.continueUsed) return;
  if (!(await ut())) return;
  (c.continueRun(), y.gameplayStart(), (A = !0));
}
qa();
