var Uu=Object.defineProperty;var Nu=(i,e,t)=>e in i?Uu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var se=(i,e,t)=>Nu(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();class Fu{constructor(){se(this,"ctx",null);se(this,"master",null);se(this,"muted",!1);se(this,"hiddenMute",!1)}unlock(){const e=this.ensure();e.state==="suspended"&&e.resume()}setMuted(e){this.muted=e,this.applyGain()}setHidden(e){this.hiddenMute=e,this.applyGain(),e?this.ctx?.suspend().catch(()=>{}):this.muted||this.ctx?.resume().catch(()=>{})}click(){this.tone(620,.05,"square",.04)}shoot(){this.tone(880,.06,"sawtooth",.035,420)}freeze(){this.tone(520,.12,"sine",.04,180)}zap(){this.noise(.08,.05),this.tone(1400,.07,"square",.03,400)}fusion(){this.tone(392,.08,"triangle",.05),this.tone(523,.1,"triangle",.05,void 0,.07),this.tone(784,.16,"triangle",.05,void 0,.14)}pickup(){this.tone(980,.08,"sine",.05,1400)}explosion(){this.noise(.18,.08),this.tone(140,.16,"sawtooth",.05,50)}waveClear(){this.tone(523,.1,"triangle",.05),this.tone(659,.12,"triangle",.05,void 0,.1),this.tone(784,.18,"triangle",.05,void 0,.2)}bossAlarm(){this.tone(220,.18,"square",.05),this.tone(180,.22,"square",.05,void 0,.2)}place(){this.tone(340,.07,"triangle",.04,220)}ensure(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.applyGain()}return this.ctx}applyGain(){this.master&&(this.master.gain.value=this.muted||this.hiddenMute?0:.9)}tone(e,t,n,s,r,a=0){if(this.muted||this.hiddenMute)return;const o=this.ensure(),l=o.currentTime+a,c=o.createOscillator(),u=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(40,r),l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+.01),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.02)}noise(e,t){if(this.muted||this.hiddenMute)return;const n=this.ensure(),s=n.createBuffer(1,Math.floor(n.sampleRate*e),n.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;const a=n.createBufferSource(),o=n.createGain(),l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900,a.buffer=s,o.gain.value=t,a.connect(l),l.connect(o),o.connect(this.master),a.start()}}const pc=5,Tr=1e3,Go=150,Ou=3.2,Bu=.45,mc=["energy","pulse","firewall","cryo","tesla"],Ct={energy:{id:"energy",cost:50,hp:180,damage:0,fireRate:0,range:0,projectile:"none",slow:0,slowTime:0,chain:0,splash:!1,freeze:0,genInterval:6.4,genAmount:25,blocks:!1,contactZap:!1,contactSlow:!1,color:"#ffd23a",accent:"#fff3a8"},pulse:{id:"pulse",cost:100,hp:220,damage:22,fireRate:.72,range:980,projectile:"plasma",slow:0,slowTime:0,chain:0,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!1,contactZap:!1,contactSlow:!1,color:"#2ee6ff",accent:"#d4fbff"},firewall:{id:"firewall",cost:75,hp:720,damage:0,fireRate:0,range:0,projectile:"none",slow:0,slowTime:0,chain:0,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!0,contactZap:!1,contactSlow:!1,color:"#ff9a3c",accent:"#ffe0b0"},cryo:{id:"cryo",cost:125,hp:240,damage:14,fireRate:1.15,range:980,projectile:"frost",slow:.45,slowTime:2.2,chain:0,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!1,contactZap:!1,contactSlow:!1,color:"#7af0d8",accent:"#e8fff8"},tesla:{id:"tesla",cost:150,hp:230,damage:30,fireRate:1.35,range:280,projectile:"none",slow:0,slowTime:0,chain:3,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!1,contactZap:!1,contactSlow:!1,color:"#e056ff",accent:"#ffd0ff"},superReactor:kt("superReactor",["energy","energy"],{cost:100,hp:260,genInterval:3.6,genAmount:50,color:"#ffe066",accent:"#fff6c8"}),doublePlasma:kt("doublePlasma",["pulse","pulse"],{cost:200,hp:280,damage:28,fireRate:.42,range:980,projectile:"plasma",color:"#3ad4ff",accent:"#e8fdff"}),titanShield:kt("titanShield",["firewall","firewall"],{cost:150,hp:1600,blocks:!0,color:"#ffb15a",accent:"#ffe7c8"}),absoluteZero:kt("absoluteZero",["cryo","cryo"],{cost:250,hp:300,damage:22,fireRate:1.05,range:980,projectile:"frost",slow:.7,slowTime:2.8,freeze:.7,splash:!0,color:"#9af7e4",accent:"#f4fffc"}),thunderSpire:kt("thunderSpire",["tesla","tesla"],{cost:300,hp:290,damage:38,fireRate:1.15,range:340,chain:6,color:"#f07aff",accent:"#ffe8ff"}),combatGenerator:kt("combatGenerator",["energy","pulse"],{cost:150,hp:250,damage:20,fireRate:.8,range:980,projectile:"plasma",genInterval:7.2,genAmount:25,color:"#ffd23a",accent:"#7af0ff"}),energyShield:kt("energyShield",["energy","firewall"],{cost:125,hp:860,blocks:!0,genInterval:7.4,genAmount:25,color:"#ffc14a",accent:"#ffb15a"}),cryoReactor:kt("cryoReactor",["energy","cryo"],{cost:175,hp:260,damage:12,fireRate:1.25,range:980,projectile:"frost",slow:.4,slowTime:2,genInterval:7.2,genAmount:25,color:"#d4f58a",accent:"#7af0d8"}),teslaGenerator:kt("teslaGenerator",["energy","tesla"],{cost:200,hp:250,damage:26,fireRate:1.45,range:280,chain:3,genInterval:7.2,genAmount:25,color:"#f0a0ff",accent:"#ffe08a"}),armorTurret:kt("armorTurret",["pulse","firewall"],{cost:175,hp:780,damage:24,fireRate:.78,range:980,projectile:"plasma",blocks:!0,color:"#4ec8ff",accent:"#ffb15a"}),cryoBlaster:kt("cryoBlaster",["pulse","cryo"],{cost:225,hp:270,damage:24,fireRate:.85,range:980,projectile:"frost",slow:.5,slowTime:2.4,color:"#5ee0f0",accent:"#b8fff0"}),plasmaArc:kt("plasmaArc",["pulse","tesla"],{cost:250,hp:270,damage:26,fireRate:.9,range:980,projectile:"plasma",chain:3,color:"#c07aff",accent:"#7af0ff"}),iceWall:kt("iceWall",["firewall","cryo"],{cost:200,hp:980,blocks:!0,contactSlow:!0,slow:.55,slowTime:1.6,color:"#ffb070",accent:"#9af7e4"}),shockBarrier:kt("shockBarrier",["firewall","tesla"],{cost:225,hp:900,damage:18,fireRate:1.1,range:160,chain:2,blocks:!0,contactZap:!0,color:"#ff8ad4",accent:"#e056ff"}),stormPrism:kt("stormPrism",["cryo","tesla"],{cost:275,hp:280,damage:28,fireRate:1.2,range:320,chain:4,slow:.5,slowTime:2.2,color:"#b8a0ff",accent:"#7af0d8"})};function kt(i,e,t){return{id:i,damage:0,fireRate:0,range:0,projectile:"none",slow:0,slowTime:0,chain:0,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!1,contactZap:!1,contactSlow:!1,parents:e,...t}}const gc=["superReactor","doublePlasma","titanShield","absoluteZero","thunderSpire","combatGenerator","energyShield","cryoReactor","teslaGenerator","armorTurret","cryoBlaster","plasmaArc","iceWall","shockBarrier","stormPrism"],_c={};for(const i of gc){const e=Ct[i].parents;_c[vc(e[0],e[1])]=i}function vc(i,e){return[i,e].sort().join("+")}function ra(i){return mc.includes(i)}function Vo(i,e){return!ra(i)||!ra(e)?null:_c[vc(i,e)]??null}const Xi={bug:{id:"bug",hp:70,shield:0,speed:34,damage:18,reward:4,scale:1},spam:{id:"spam",hp:95,shield:80,speed:26,damage:22,reward:7,scale:1.05},miner:{id:"miner",hp:320,shield:0,speed:16,damage:34,reward:12,scale:1.18},boss:{id:"boss",hp:2100,shield:0,speed:12,damage:70,reward:40,scale:1.85},minibug:{id:"minibug",hp:36,shield:0,speed:42,damage:10,reward:2,scale:.72}},ku=["turretDamage","cryoSplash","energyDrop","fusionCooldown","chainPlus","droneRecharge","coreHeal","critChance"],xc={damage:10,coreHp:10,startEnergy:8,energySpeed:8,crit:8};function Sc(i,e){return{damage:18,coreHp:16,startEnergy:14,energySpeed:16,crit:20}[i]+e*12}const zu=[{id:"noAds",yans:49,crystals:0},{id:"starterPack",yans:29,crystals:80},{id:"permX2",yans:39,crystals:0},{id:"autoCollect",yans:25,crystals:0},{id:"adSkip",yans:15,crystals:0},{id:"crystalsSmall",yans:19,crystals:120},{id:"crystalsLarge",yans:59,crystals:450}],Wo={ru:{coreHud:"Ядро сервера: HP",help:"Справка",helpTitle:"Как играть",helpBody:"Энергия → поставь ботов → слей их в гибридов → защити Ядро. Вирусы идут справа налево. Если они пройдут Дронов-Антивирусов, Ядро получит урон.",helpControls:"Выбери карточку, затем клетку. Два базовых бота на одной клетке сливаются. Утиль снимает юнита. Наведи курсор, чтобы увидеть подсказку.",replayTutorial:"Пройти обучение снова",skipTutorial:"Пропустить обучение",lockedWave:"Откроется позже",lockWave2:"Волна 2",lockWave3:"Волна 3",guide1:"Поставь Энерго-Дрона на подсвеченную клетку — он производит ⚡ энергию",guide2:"Появился вирус! Выбери Пульс-Турель и поставь на ту же дорожку",guide3:"Собери сферу ⚡ (наведи или кликни), чтобы копить энергию",guide4:"Секрет игры — Гибриды! Поставь вторую Пульс-Турель прямо поверх первой, чтобы создать Двойную Плазму!",tipEnergy:"⚡ Энергия — нужна для постройки и слияния ботов. Добывается Энерго-Дронами и из падающих сфер.",tipCore:"Защищай Ядро слева — если вирусы пробьются за Дронов-Антивирусов, игра окончена.",tipCrystals:"Кристаллы копятся за волны и тратятся на постоянные апгрейды базы.",tipSpeed:"Ускоряет бой. В локальном режиме ×2 доступен сразу.",tipPause:"Ставит бой на паузу.",tipMute:"Включает или выключает звук.",tipHelp:"Открывает краткую справку и паузу. Можно заново пройти обучение.",tipAlmanac:"Альманах показывает открытые рецепты гибридов и их характеристики.",tipUpgrades:"Постоянные улучшения базы за кристаллы.",tipShop:"Магазин Янов: наборы, автосбор и кристаллы.",tipChest:"Офлайн-сундук копит кристаллы, пока тебя нет.",tipRecycle:"Утиль снимает бота с клетки и возвращает часть энергии.",tipWave:"Номер текущей волны. Всего 10 волн, затем можно уйти в бесконечный режим.",tipSpam:"Спам-Бот держит щит POP-UP. Сначала сбей щит, потом бей самого бота.",tipDrone:"Дрон-Антивирус промчался по дорожке и смёл вирусов. Второй раз эта дорожка уже без дрона.",tipFusionReady:"Хватает энергии на слияние: поставь совместимого бота поверх другого.",tipPerk:"После волны выбери одно усиление. Оно действует до конца забега.",fusionHint:"Слияние: поставь совместимого базового бота на клетку с другим базовым ботом.",roleEnergy:"Производит сферы энергии. Сам не стреляет.",rolePulse:"Быстро стреляет плазмой по своей дорожке.",roleFirewall:"Прочный щит. Останавливает вирусов на клетке.",roleCryo:"Морозный выстрел бьёт и замедляет дорожку.",roleTesla:"Цепная молния бьёт цель и перескакивает на соседей.",roleHybrid:"Гибрид сильнее базовых ботов и сочетает их роли.",rotateTitle:"Поверни телефон горизонтально",rotateHint:"Так поле боя видно целиком, и игра начнётся сама.",playVertical:"Играть вертикально"},en:{coreHud:"Server Core: HP",help:"Help",helpTitle:"How to play",helpBody:"Energy → place bots → fuse them into hybrids → protect the Core. Viruses march right to left. If they pass the Antivirus Drones, the Core takes damage.",helpControls:"Pick a card, then a tile. Two base bots on one tile fuse. Recycle removes a unit. Hover for a tip.",replayTutorial:"Replay tutorial",skipTutorial:"Skip tutorial",lockedWave:"Unlocks later",lockWave2:"Wave 2",lockWave3:"Wave 3",guide1:"Place an Energy Drone on the highlighted tile — it produces ⚡ energy",guide2:"A virus appeared! Select Pulse Turret and place it on the same lane",guide3:"Collect the ⚡ orb (hover or click) to build energy",guide4:"The secret is Hybrids! Place a second Pulse Turret on the first one to make Double Plasma!",tipEnergy:"⚡ Energy builds and fuses bots. Energy Drones and falling orbs provide it.",tipCore:"Protect the Core on the left. If viruses get past the Antivirus Drones, the run ends.",tipCrystals:"Crystals come from waves and buy permanent base upgrades.",tipSpeed:"Speeds up combat. ×2 is free in local mode.",tipPause:"Pauses the battle.",tipMute:"Toggles sound.",tipHelp:"Opens a short help sheet and pauses. You can replay the tutorial.",tipAlmanac:"The Almanac shows unlocked hybrid recipes and stats.",tipUpgrades:"Permanent base upgrades bought with crystals.",tipShop:"Yan shop: packs, auto-collect, and crystals.",tipChest:"The offline chest stores crystals while you are away.",tipRecycle:"Recycle removes a bot and refunds part of its energy.",tipWave:"Current wave. There are 10 waves, then endless mode.",tipSpam:"Spam Bot holds a POP-UP shield. Break the shield first.",tipDrone:"An Antivirus Drone swept the lane. That lane has no drone left.",tipFusionReady:"You can fuse: place a compatible bot on top of another.",tipPerk:"After a wave, pick one upgrade. It lasts for the rest of the run.",fusionHint:"Fusion: place a compatible base bot on a tile that already has a base bot.",roleEnergy:"Produces energy orbs. Does not shoot.",rolePulse:"Fast plasma shots down its lane.",roleFirewall:"Tough shield that stops viruses on its tile.",roleCryo:"Frost shots damage and slow the lane.",roleTesla:"Chain lightning hits a target and jumps to neighbors.",roleHybrid:"A hybrid is stronger and combines both parent roles.",rotateTitle:"Turn your phone sideways",rotateHint:"The battlefield fits better, and the match starts by itself.",playVertical:"Play vertically"},tr:{coreHud:"Sunucu Çekirdeği: HP",help:"Yardım",helpTitle:"Nasıl oynanır",helpBody:"Enerji → bot yerleştir → hibrit birleştir → Çekirdeği koru. Virüsler sağdan sola yürür. Antivirüs Dronlarını geçerlerse Çekirdek hasar alır.",helpControls:"Kartı seç, sonra kareye koy. Aynı karedeki iki temel bot birleşir. Geri dönüşüm birimi kaldırır. İpucu için üzerine gel.",replayTutorial:"Eğitimi yeniden oyna",skipTutorial:"Eğitimi geç",lockedWave:"Sonra açılır",lockWave2:"Dalga 2",lockWave3:"Dalga 3",guide1:"Enerji Dronunu parlayan kareye koy — ⚡ enerji üretir",guide2:"Bir virüs belirdi! Nabız Taretini seç ve aynı hatta koy",guide3:"Enerji biriktirmek için ⚡ küreyi topla (üzerine gel veya tıkla)",guide4:"Oyunun sırrı Hibritler! İkinci Nabız Taretini birincinin üstüne koy ve Çifte Plazma yap!",tipEnergy:"⚡ Enerji bot kurmak ve birleştirmek içindir. Enerji Dronları ve düşen küreler sağlar.",tipCore:"Soldaki Çekirdeği koru. Virüsler Antivirüs Dronlarını geçerse oyun biter.",tipCrystals:"Kristaller dalgalardan gelir ve kalıcı geliştirmelerde harcanır.",tipSpeed:"Savaşı hızlandırır. Yerel modda ×2 hemen açıktır.",tipPause:"Savaşı duraklatır.",tipMute:"Sesi açar veya kapatır.",tipHelp:"Kısa yardımı açar ve duraklatır. Eğitimi yeniden oynatabilirsin.",tipAlmanac:"Almanak açılmış hibrit tariflerini ve özelliklerini gösterir.",tipUpgrades:"Kristallerle alınan kalıcı üs geliştirmeleri.",tipShop:"Yan mağazası: paketler, otomatik toplama ve kristaller.",tipChest:"Çevrimdışı sandık sen yokken kristal biriktirir.",tipRecycle:"Geri dönüşüm botu kaldırır ve enerjinin bir kısmını iade eder.",tipWave:"Geçerli dalga. 10 dalga vardır, sonra sonsuz mod açılır.",tipSpam:"Spam Bot POP-UP kalkanı taşır. Önce kalkanı kır.",tipDrone:"Antivirüs Dronu hattı süpürdü. Bu hatta dron kalmadı.",tipFusionReady:"Birleştirme hazır: uyumlu botu diğerinin üstüne koy.",tipPerk:"Dalgadan sonra bir güçlendirme seç. Koşu boyunca sürer.",fusionHint:"Füzyon: uyumlu temel botu, üzerinde temel bot olan kareye koy.",roleEnergy:"Enerji küresi üretir. Ateş etmez.",rolePulse:"Hattına hızlı plazma atar.",roleFirewall:"Karesindeki virüsleri durduran sağlam kalkan.",roleCryo:"Buz atışı hasar verir ve yavaşlatır.",roleTesla:"Zincir yıldırım hedefe vurur ve komşulara sıçrar.",roleHybrid:"Hibrit daha güçlüdür ve iki rolü birleştirir.",rotateTitle:"Telefonu yatay çevir",rotateHint:"Savaş alanı böyle daha iyi görünür ve oyun kendiliğinden başlar.",playVertical:"Dikey oyna"}},Hu={title:"Байт-Боты",subtitle:"Гибриды",tagline:"Собери линию, слей гибрид, удержи Серверное Ядро.",play:"В бой",endless:"Бесконечный режим",endlessLocked:"Откроется после волны 10",continueEndless:"Продолжить бесконечно",almanac:"Альманах",upgrades:"Апгрейды",shop:"Магазин",chest:"Сундук",settings:"Настройки",language:"Язык",mute:"Звук",muted:"Без звука",unmuted:"Звук вкл.",close:"Закрыть",back:"Назад",wave:"ВОЛНА",energy:"Энергия",crystals:"Кристаллы",core:"СЕРВЕРНОЕ ЯДРО",recycle:"Утиль",recycleHint:"Снять юнита и вернуть часть энергии",fusionReady:"ГИБРИД",fusionBusy:"Слияние на перезарядке",occupied:"Клетка занята",needEnergy:"Не хватает энергии",hybridBurst:"ГИБРИД!",perkTitle:"Выбери усиление",perkHint:"Одна карта на этот забег",reroll:"Реролл за рекламу",takeAll:"Взять все 3",takeAllAd:"Все 3 за рекламу",victory:"Ядро удержано!",victoryText:"10 волн отражены. Можно уйти в бесконечный режим.",defeat:"Ядро пало",defeatText:"Вирусы прорвали оборону. Кристаллы сохранены.",toMenu:"В меню",retry:"Ещё раз",pause:"Пауза",resume:"Продолжить",speed:"Скорость",unlockX2:"×2 за рекламу",almanacTitle:"Альманах Гибридов",almanacHint:"Слей пару базовых ботов на одной клетке, чтобы открыть рецепт.",locked:"Не открыт",recipe:"Рецепт",hp:"HP",dmg:"Урон",upgradesTitle:"Апгрейды базы",upgradesHint:"Кристаллы с волн и боссов усиливают следующий забег.",buy:"Купить",maxed:"Макс.",chestTitle:"Офлайн-сундук",chestHint:"Кристаллы копятся до 8 часов. Забери и удвой за рекламу.",claim:"Забрать",claimX2:"×2 за рекламу",chestEmpty:"Сундук ещё пуст",chestReady:"Можно забрать",shopTitle:"Магазин Янов",shopHint:"В браузере покупки тестовые. На Яндекс Играх откроется настоящий каталог.",owned:"Куплено",watchAd:"Смотреть рекламу",adTitle:"Реклама",adWait:"Награда через",adSkip:"Пропустить",adDone:"Награда получена",adFail:"Реклама не засчитана",boss:"БОСС-ТРОЯН",antivirus:"Антивирус",droneLaunch:"АНТИВИРУС!",waveClear:"Волна зачищена",endlessWave:"Бесконечная волна",crystalsGain:"Кристаллы",starterChest:"Стартовый сундук готов",mockMode:"Локальный режим",sdkMode:"Яндекс Игры",tutorial:"Выбери бота и поставь на клетку. Два базовых бота на одной клетке сливаются в гибрид.","unit.energy":"Энерго-Дрон","unit.pulse":"Пульс-Турель","unit.firewall":"Фаервол-Щит","unit.cryo":"Крио-Охладитель","unit.tesla":"Тесла-Катушка","unit.superReactor":"Супер-Реактор","unit.doublePlasma":"Двойная Плазма","unit.titanShield":"Титан-Щит","unit.absoluteZero":"Абсолютный Ноль","unit.thunderSpire":"Громовой Шпиль","unit.combatGenerator":"Боевой Генератор","unit.energyShield":"Энерго-Щит","unit.cryoReactor":"Крио-Реактор","unit.teslaGenerator":"Тесла-Генератор","unit.armorTurret":"Броне-Турель","unit.cryoBlaster":"Крио-Бластер","unit.plasmaArc":"Плазма-Дуга","unit.iceWall":"Ледяная Стена","unit.shockBarrier":"Шок-Барьер","unit.stormPrism":"Шторм-Призма","unitDesc.energy":"Периодически создаёт светящиеся сферы энергии.","unitDesc.pulse":"Быстро стреляет плазмой вдоль своей линии.","unitDesc.firewall":"Прочный голографический барьер. Держит врагов.","unitDesc.cryo":"Морозные импульсы бьют и замедляют линию.","unitDesc.tesla":"Цепная молния прыгает на соседних врагов и линии.","enemy.bug":"Баг-Жук","enemy.spam":"Спам-Бот","enemy.miner":"Майнер-Краб","enemy.boss":"Босс-Троян","enemy.minibug":"Мини-баг","perk.turretDamage":"+25% урон турелей","perkDesc.turretDamage":"Все стрелки бьют сильнее до конца забега.","perk.cryoSplash":"Крио-сплэш","perkDesc.cryoSplash":"Лёд задевает соседние линии и наносит урон.","perk.energyDrop":"+150 энергии","perkDesc.energyDrop":"Мгновенный бонус к запасу энергии.","perk.fusionCooldown":"Быстрое слияние","perkDesc.fusionCooldown":"Перезарядка слияния короче на 40%.","perk.chainPlus":"Молния +2 цели","perkDesc.chainPlus":"Цепная молния прыгает ещё на двух врагов.","perk.droneRecharge":"Перезарядка дрона","perkDesc.droneRecharge":"Возвращает один потраченный Антивирус-Дрон.","perk.coreHeal":"Ремонт ядра","perkDesc.coreHeal":"Серверное Ядро восстанавливает 20% HP.","perk.critChance":"+20% крит","perkDesc.critChance":"Шанс двойного урона у всех атак.","up.damage":"Урон базы","up.coreHp":"HP ядра","up.startEnergy":"Стартовая энергия","up.energySpeed":"Скорость энергии","up.crit":"Шанс крита","shop.noAds":"Без рекламы","shop.starterPack":"Стартовый набор","shop.permX2":"Постоянный ×2","shop.autoCollect":"Автосбор энергии","shop.adSkip":"Билеты пропуска","shop.crystalsSmall":"Горсть кристаллов","shop.crystalsLarge":"Сундук кристаллов","shopDesc.noAds":"Отключает межстраничную рекламу.","shopDesc.starterPack":"80 кристаллов и 1 билет пропуска.","shopDesc.permX2":"Скорость ×2 без повторной рекламы.","shopDesc.autoCollect":"Сферы энергии собираются сами.","shopDesc.adSkip":"3 пропуска rewarded-рекламы.","shopDesc.crystalsSmall":"120 кристаллов на апгрейды.","shopDesc.crystalsLarge":"450 кристаллов на апгрейды."},Gu={title:"ByteBots",subtitle:"Cyber Fusion",tagline:"Hold the lanes, fuse a hybrid, keep the Server Core online.",play:"Deploy",endless:"Endless Mode",endlessLocked:"Unlocks after wave 10",continueEndless:"Continue endless",almanac:"Almanac",upgrades:"Upgrades",shop:"Shop",chest:"Chest",settings:"Settings",language:"Language",mute:"Sound",muted:"Muted",unmuted:"Sound on",close:"Close",back:"Back",wave:"WAVE",energy:"Energy",crystals:"Crystals",core:"SERVER CORE",recycle:"Recycle",recycleHint:"Remove a unit and refund part of its energy",fusionReady:"HYBRID",fusionBusy:"Fusion cooling down",occupied:"Tile occupied",needEnergy:"Not enough energy",hybridBurst:"HYBRID!",perkTitle:"Choose an upgrade",perkHint:"One card for this run",reroll:"Reroll with ad",takeAll:"Take all 3",takeAllAd:"Take all 3 with ad",victory:"Core secured!",victoryText:"All 10 waves are down. Endless mode is open.",defeat:"Core breached",defeatText:"The viruses broke through. Crystals are saved.",toMenu:"Menu",retry:"Retry",pause:"Pause",resume:"Resume",speed:"Speed",unlockX2:"Unlock ×2 with ad",almanacTitle:"Hybrid Almanac",almanacHint:"Fuse two base bots on one tile to unlock a recipe.",locked:"Locked",recipe:"Recipe",hp:"HP",dmg:"DMG",upgradesTitle:"Base Upgrades",upgradesHint:"Crystals from waves and bosses strengthen the next run.",buy:"Buy",maxed:"Max",chestTitle:"Offline Chest",chestHint:"Crystals accrue for up to 8 hours. Claim, or double with an ad.",claim:"Claim",claimX2:"×2 with ad",chestEmpty:"Chest is still empty",chestReady:"Ready to claim",shopTitle:"Yan Shop",shopHint:"Browser purchases are simulated. On Yandex Games the real catalog opens.",owned:"Owned",watchAd:"Watch ad",adTitle:"Advertisement",adWait:"Reward in",adDone:"Reward granted",adFail:"Ad was not completed",adSkip:"Skip",boss:"TROJAN BOSS",antivirus:"Antivirus",droneLaunch:"ANTIVIRUS!",waveClear:"Wave cleared",endlessWave:"Endless wave",crystalsGain:"Crystals",starterChest:"Starter chest ready",mockMode:"Local mode",sdkMode:"Yandex Games",tutorial:"Pick a bot and place it on a tile. Two base bots on one tile fuse into a hybrid.","unit.energy":"Energy Drone","unit.pulse":"Pulse Turret","unit.firewall":"Firewall Shield","unit.cryo":"Cryo Cooler","unit.tesla":"Tesla Coil","unit.superReactor":"Super Reactor","unit.doublePlasma":"Double Plasma","unit.titanShield":"Titan Shield","unit.absoluteZero":"Absolute Zero","unit.thunderSpire":"Thunder Spire","unit.combatGenerator":"Combat Generator","unit.energyShield":"Energy Shield","unit.cryoReactor":"Cryo Reactor","unit.teslaGenerator":"Tesla Generator","unit.armorTurret":"Armor Turret","unit.cryoBlaster":"Cryo Blaster","unit.plasmaArc":"Plasma Arc","unit.iceWall":"Ice Wall","unit.shockBarrier":"Shock Barrier","unit.stormPrism":"Storm Prism","unitDesc.energy":"Periodically drops glowing energy orbs.","unitDesc.pulse":"Fast plasma shots down its lane.","unitDesc.firewall":"High-HP holographic barrier that blocks enemies.","unitDesc.cryo":"Frost pulses damage and slow the lane.","unitDesc.tesla":"Chain lightning arcs to nearby foes and lanes.","enemy.bug":"Bug Beetle","enemy.spam":"Spam Bot","enemy.miner":"Miner Crab","enemy.boss":"Trojan Boss","enemy.minibug":"Mini Bug","perk.turretDamage":"+25% turret damage","perkDesc.turretDamage":"All shooters hit harder for the rest of the run.","perk.cryoSplash":"Cryo splash","perkDesc.cryoSplash":"Frost spills into adjacent lanes and deals damage.","perk.energyDrop":"+150 energy","perkDesc.energyDrop":"Instant energy bonus.","perk.fusionCooldown":"Faster fusion","perkDesc.fusionCooldown":"Fusion cooldown is 40% shorter.","perk.chainPlus":"Lightning +2 targets","perkDesc.chainPlus":"Chain lightning jumps to two extra enemies.","perk.droneRecharge":"Drone recharge","perkDesc.droneRecharge":"Restores one spent Antivirus Drone.","perk.coreHeal":"Core repair","perkDesc.coreHeal":"Server Core restores 20% HP.","perk.critChance":"+20% crit","perkDesc.critChance":"Chance for every attack to deal double damage.","up.damage":"Base damage","up.coreHp":"Core HP","up.startEnergy":"Starting energy","up.energySpeed":"Energy speed","up.crit":"Crit chance","shop.noAds":"No ads","shop.starterPack":"Starter pack","shop.permX2":"Permanent ×2","shop.autoCollect":"Auto-collect energy","shop.adSkip":"Ad-skip tickets","shop.crystalsSmall":"Crystal pouch","shop.crystalsLarge":"Crystal chest","shopDesc.noAds":"Turns off interstitial ads.","shopDesc.starterPack":"80 crystals and 1 skip ticket.","shopDesc.permX2":"×2 speed without another ad.","shopDesc.autoCollect":"Energy orbs collect themselves.","shopDesc.adSkip":"3 rewarded-ad skips.","shopDesc.crystalsSmall":"120 crystals for upgrades.","shopDesc.crystalsLarge":"450 crystals for upgrades."},Vu={title:"ByteBotlar",subtitle:"Siber Füzyon",tagline:"Hatları tut, hibrit birleştir, Sunucu Çekirdeğini koru.",play:"Savaşa gir",endless:"Sonsuz Mod",endlessLocked:"10. dalgadan sonra açılır",continueEndless:"Sonsuza devam",almanac:"Almanak",upgrades:"Geliştirmeler",shop:"Mağaza",chest:"Sandık",settings:"Ayarlar",language:"Dil",mute:"Ses",muted:"Sessiz",unmuted:"Ses açık",close:"Kapat",back:"Geri",wave:"DALGA",energy:"Enerji",crystals:"Kristaller",core:"SUNUCU ÇEKİRDEĞİ",recycle:"Geri dönüşüm",recycleHint:"Birimi kaldır ve enerjinin bir kısmını geri al",fusionReady:"HİBRİT",fusionBusy:"Füzyon soğuyor",occupied:"Kare dolu",needEnergy:"Yeterli enerji yok",hybridBurst:"HİBRİT!",perkTitle:"Bir güçlendirme seç",perkHint:"Bu koşu için bir kart",reroll:"Reklamla yenile",takeAll:"Üçünü de al",takeAllAd:"Üçünü reklamla al",victory:"Çekirdek korundu!",victoryText:"10 dalga püskürtüldü. Sonsuz mod açık.",defeat:"Çekirdek düştü",defeatText:"Virüsler savunmayı yardı. Kristaller saklandı.",toMenu:"Menü",retry:"Tekrar",pause:"Duraklat",resume:"Devam",speed:"Hız",unlockX2:"Reklamla ×2",almanacTitle:"Hibrit Almanak",almanacHint:"Tarifi açmak için iki temel botu aynı karede birleştir.",locked:"Kilitli",recipe:"Tarif",hp:"HP",dmg:"Hasar",upgradesTitle:"Üs geliştirmeleri",upgradesHint:"Dalga ve boss kristalleri sonraki koşuyu güçlendirir.",buy:"Al",maxed:"Maks.",chestTitle:"Çevrimdışı sandık",chestHint:"Kristaller en fazla 8 saat birikir. Al veya reklamla ikiye katla.",claim:"Al",claimX2:"Reklamla ×2",chestEmpty:"Sandık henüz boş",chestReady:"Alınabilir",shopTitle:"Yan Mağazası",shopHint:"Tarayıcıda satın almalar denemedir. Yandex Games'te gerçek katalog açılır.",owned:"Alındı",watchAd:"Reklam izle",adTitle:"Reklam",adWait:"Ödül",adDone:"Ödül verildi",adFail:"Reklam tamamlanmadı",adSkip:"Geç",boss:"TRUVA PATRON",antivirus:"Antivirüs",droneLaunch:"ANTİVİRÜS!",waveClear:"Dalga temizlendi",endlessWave:"Sonsuz dalga",crystalsGain:"Kristaller",starterChest:"Başlangıç sandığı hazır",mockMode:"Yerel mod",sdkMode:"Yandex Games",tutorial:"Bir bot seç ve kareye koy. Aynı karedeki iki temel bot hibrite dönüşür.","unit.energy":"Enerji Dronu","unit.pulse":"Nabız Tareti","unit.firewall":"Güvenlik Duvarı","unit.cryo":"Kriyo Soğutucu","unit.tesla":"Tesla Bobini","unit.superReactor":"Süper Reaktör","unit.doublePlasma":"Çifte Plazma","unit.titanShield":"Titan Kalkan","unit.absoluteZero":"Mutlak Sıfır","unit.thunderSpire":"Gök Gürültüsü","unit.combatGenerator":"Savaş Jeneratörü","unit.energyShield":"Enerji Kalkanı","unit.cryoReactor":"Kriyo Reaktör","unit.teslaGenerator":"Tesla Jeneratör","unit.armorTurret":"Zırhlı Taret","unit.cryoBlaster":"Kriyo Blaster","unit.plasmaArc":"Plazma Yayı","unit.iceWall":"Buz Duvarı","unit.shockBarrier":"Şok Bariyeri","unit.stormPrism":"Fırtına Prizması","unitDesc.energy":"Düzenli olarak parlayan enerji küreleri üretir.","unitDesc.pulse":"Hattı boyunca hızlı plazma atar.","unitDesc.firewall":"Düşmanları tutan yüksek HP holografik bariyer.","unitDesc.cryo":"Buz darbeleri hasar verir ve yavaşlatır.","unitDesc.tesla":"Zincir yıldırım yakındaki düşmanlara ve hatlara sıçrar.","enemy.bug":"Böcek Bug","enemy.spam":"Spam Bot","enemy.miner":"Madenci Yengeç","enemy.boss":"Truva Patron","enemy.minibug":"Mini böcek","perk.turretDamage":"+%25 taret hasarı","perkDesc.turretDamage":"Tüm atıcılar koşu boyunca daha sert vurur.","perk.cryoSplash":"Kriyo sıçrama","perkDesc.cryoSplash":"Buz komşu hatlara taşar ve hasar verir.","perk.energyDrop":"+150 enerji","perkDesc.energyDrop":"Anında enerji bonusu.","perk.fusionCooldown":"Hızlı füzyon","perkDesc.fusionCooldown":"Füzyon beklemesi %40 kısalır.","perk.chainPlus":"Yıldırım +2 hedef","perkDesc.chainPlus":"Zincir yıldırım iki ekstra düşmana sıçrar.","perk.droneRecharge":"Dron yenileme","perkDesc.droneRecharge":"Harcanmış bir Antivirüs Dronunu geri getirir.","perk.coreHeal":"Çekirdek onarımı","perkDesc.coreHeal":"Sunucu Çekirdeği %20 HP yeniler.","perk.critChance":"+%20 kritik","perkDesc.critChance":"Her saldırının çift hasar şansı.","up.damage":"Üs hasarı","up.coreHp":"Çekirdek HP","up.startEnergy":"Başlangıç enerjisi","up.energySpeed":"Enerji hızı","up.crit":"Kritik şansı","shop.noAds":"Reklamsız","shop.starterPack":"Başlangıç paketi","shop.permX2":"Kalıcı ×2","shop.autoCollect":"Otomatik enerji","shop.adSkip":"Reklam geçiş bileti","shop.crystalsSmall":"Kristal kesesi","shop.crystalsLarge":"Kristal sandığı","shopDesc.noAds":"Geçiş reklamlarını kapatır.","shopDesc.starterPack":"80 kristal ve 1 geçiş bileti.","shopDesc.permX2":"Tekrar reklam olmadan ×2 hız.","shopDesc.autoCollect":"Enerji küreleri kendiliğinden toplanır.","shopDesc.adSkip":"3 ödüllü reklam geçişi.","shopDesc.crystalsSmall":"Geliştirmeler için 120 kristal.","shopDesc.crystalsLarge":"Geliştirmeler için 450 kristal."},Xo={ru:Hu,en:Gu,tr:Vu};let aa="ru";function Mc(i){aa=i,document.documentElement.lang=i}function $(i){return Xo[aa][i]??Wo[aa][i]??Xo.ru[i]??Wo.ru[i]??i}function di(i){return $(`unit.${i}`)}function Wu(i){return $(`up.${i}`)}function Xu(i){return $(`shop.${i}`)}const vt={x:214,y:198,w:1028,h:430},io=vt.w/9,so=vt.h/5;function vn(i,e){return{x:vt.x+(e+.5)*io,y:vt.y+(i+.5)*so}}function Ii(i){return vt.y+(i+.5)*so}function qo(i,e){if(i<vt.x||e<vt.y||i>vt.x+vt.w||e>vt.y+vt.h)return null;const t=Math.min(8,Math.max(0,Math.floor((i-vt.x)/io)));return{lane:Math.min(4,Math.max(0,Math.floor((e-vt.y)/so))),col:t}}const qu=86,Zs=176,Ar=vt.x+vt.w+36,$o=vt.x-8;class $u{constructor(e,t,n){se(this,"screen","menu");se(this,"energy",Go);se(this,"coreHp",Tr);se(this,"coreMax",Tr);se(this,"wave",1);se(this,"endless",!1);se(this,"time",0);se(this,"waveTime",0);se(this,"spawnIndex",0);se(this,"spawns",[]);se(this,"units",[]);se(this,"enemies",[]);se(this,"projectiles",[]);se(this,"orbs",[]);se(this,"particles",[]);se(this,"floaters",[]);se(this,"bolts",[]);se(this,"drones",[]);se(this,"selected",null);se(this,"hover",null);se(this,"hoverLabel","");se(this,"hoverOk",!1);se(this,"shake",0);se(this,"fusionCd",0);se(this,"passiveCd",3.5);se(this,"speed",1);se(this,"paused",!1);se(this,"crystalsEarned",0);se(this,"perkOffer",[]);se(this,"perks",Yo());se(this,"pointer",{x:0,y:0,down:!1});se(this,"dragId",null);se(this,"message","");se(this,"messageT",0);se(this,"tutorial",!1);se(this,"guideStep",0);se(this,"guideHold",!1);se(this,"guideTile",null);se(this,"tip","");se(this,"tipT",0);se(this,"coreLabel","");se(this,"coreTip","");se(this,"tipsSeen",new Set);se(this,"guideCollected",!1);se(this,"uid",1);se(this,"save");se(this,"audio");se(this,"events");se(this,"bossSpawned",!1);this.save=e,this.audio=t,this.events=n,this.resetDrones()}syncSave(e){this.save=e}startRun(e,t=!1){this.endless=e,this.tutorial=t&&!e,this.guideStep=this.tutorial?1:0,this.guideHold=this.tutorial,this.guideTile=this.tutorial?{lane:2,col:1}:null,this.tipsSeen.clear(),this.guideCollected=!1,this.tip="",this.screen="play",this.energy=Go+this.save.upgrades.startEnergy*25,this.coreMax=Tr+this.save.upgrades.coreHp*100,this.coreHp=this.coreMax,this.wave=e?11:1,this.time=0,this.units=[],this.enemies=[],this.projectiles=[],this.orbs=[],this.particles=[],this.floaters=[],this.bolts=[],this.selected=null,this.fusionCd=0,this.passiveCd=2.4,this.crystalsEarned=0,this.perks=Yo(),this.paused=!1,this.speed=1,this.resetDrones(),this.beginWave(),this.events.onHud()}update(e){const t=Math.min(.05,e)*(this.screen==="play"&&!this.paused?this.speed:1);this.time+=e,this.shake=Math.max(0,this.shake-e*18),this.messageT=Math.max(0,this.messageT-e),this.tickFx(e),this.tipT=Math.max(0,this.tipT-e),this.tipT<=0&&(this.tip=""),this.refreshGuide(),!(this.screen!=="play"||this.paused)&&(this.fusionCd=Math.max(0,this.fusionCd-t),this.guideHold||(this.waveTime+=t),this.guideHold||this.spawnDue(),this.passive(t),this.updateUnits(t),this.guideHold?this.freezeEnemies(t):this.updateEnemies(t),this.updateProjectiles(t),this.updateDrones(t),this.updateOrbs(t),this.checkWaveEnd(),this.updateHover())}select(e){this.selected=this.selected===e?null:e,this.audio.click(),this.events.onHud()}pointerMove(e,t){this.pointer.x=e,this.pointer.y=t,this.hover=qo(e,t),this.updateHover()}setHoverTile(e){this.hover=e,this.updateHover()}pointerDown(e,t){if(this.pointer.x=e,this.pointer.y=t,this.pointer.down=!0,this.screen!=="play"||this.paused||this.tryCollect(e,t))return;const n=this.hover??qo(e,t);n&&this.applyTile(n.lane,n.col)}tapHovered(){this.screen!=="play"||this.paused||!this.hover||this.applyTile(this.hover.lane,this.hover.col)}collectOrbUid(e){const t=this.orbs.find(n=>n.uid===e);t&&(this.collectOrb(t),this.orbs=this.orbs.filter(n=>n.life>0))}skipTutorial(){this.tutorial=!1,this.guideStep=0,this.guideHold=!1,this.guideTile=null,this.events.onHud()}unitUnlocked(e){return this.tutorial?this.wave<=1?e==="energy"||e==="pulse":this.wave===2?e==="energy"||e==="pulse"||e==="firewall":!0:!0}almanacUnlocked(){return!this.tutorial||this.wave>=3}pointerUp(){this.dragId&&this.hover&&this.screen==="play"&&!this.paused&&(this.selected=this.dragId,this.applyTile(this.hover.lane,this.hover.col)),this.dragId=null,this.pointer.down=!1}beginDrag(e){this.dragId=e,this.selected=e,this.events.onHud()}applyPerk(e){if(e==="turretDamage"&&(this.perks.turretDamage+=.25),e==="cryoSplash"&&(this.perks.cryoSplash=!0),e==="energyDrop"&&(this.energy+=150),e==="fusionCooldown"&&(this.perks.fusionMul*=.6),e==="chainPlus"&&(this.perks.chainPlus+=2),e==="droneRecharge"){const t=this.drones.find(n=>!n.ready&&!n.active);t&&(t.ready=!0)}e==="coreHeal"&&(this.coreHp=Math.min(this.coreMax,this.coreHp+this.coreMax*.2)),e==="critChance"&&(this.perks.critBonus+=.2),this.audio.click()}takePerks(e){for(const t of e)this.applyPerk(t);this.screen="play",this.wave+=1,this.beginWave(),this.events.onHud()}rerollPerks(){this.perkOffer=Ko(),this.events.onPerk(this.perkOffer)}beginWave(){if(this.waveTime=0,this.spawnIndex=0,this.bossSpawned=!1,this.spawns=Yu(this.wave,this.tutorial),this.tutorial&&this.wave===2){this.energy+=100,this.guideStep=4,this.guideHold=!0;const e=this.units.find(t=>t.id==="pulse");this.guideTile=e?{lane:e.lane,col:e.col}:{lane:2,col:2},this.showTip($("tipFusionReady"))}this.spawns.some(e=>e.id==="boss")&&this.audio.bossAlarm(),this.toast(this.endless||this.wave>10?`${$("endlessWave")} ${this.wave}`:`${$("wave")} ${this.wave}`)}spawnDue(){for(;this.spawnIndex<this.spawns.length&&this.spawns[this.spawnIndex].t<=this.waveTime;){const e=this.spawns[this.spawnIndex++];this.spawnEnemy(e.id,e.lane)}}spawnEnemy(e,t){const n=Xi[e],r=Zo(this.wave).hp*(1+Math.max(0,this.wave-1)*.08+(this.wave>10?(this.wave-10)*.08:0)),a=Math.round(n.hp*r),o={uid:this.uid++,id:e,lane:t,x:Ar+Math.random()*18,hp:a,maxHp:a,shield:n.shield,maxShield:n.shield,slow:0,slowT:0,freezeT:0,hitFlash:0,walk:Math.random()*6,spawnCd:e==="boss"?4.5:0,chewing:!1,dead:!1};this.enemies.push(o),e==="boss"&&(this.bossSpawned=!0),e==="spam"&&this.showTipOnce("spam",$("tipSpam"))}passive(e){const t=1+this.save.upgrades.energySpeed*.08;this.passiveCd-=e*t,this.passiveCd<=0&&(this.passiveCd=5.2,this.spawnOrb(vt.x+80+Math.random()*(vt.w-120),vt.y-8,25))}updateUnits(e){for(const t of this.units){const n=Ct[t.id];if(t.recoil=Math.max(0,t.recoil-e*6),t.flash=Math.max(0,t.flash-e*3),t.cheer=Math.max(0,t.cheer-e*2.4),n.genInterval>0&&(t.genCd-=e*(1+this.save.upgrades.energySpeed*.08),t.genCd<=0)){t.genCd=n.genInterval;const r=vn(t.lane,t.col);this.spawnOrb(r.x+10,r.y-18,n.genAmount),t.cheer=1}if(n.damage<=0&&n.chain<=0||(t.fireCd-=e,t.fireCd>0))continue;this.tryFire(t)&&(t.fireCd=n.fireRate||1)}}tryFire(e){const t=Ct[e.id],n=vn(e.lane,e.col);if(t.chain>0&&t.projectile==="none"){const a=this.nearestEnemy(n.x,e.lane,t.range);return a?(this.chainLightning(e,a,t.damage,t.chain+this.perks.chainPlus,t.slow,t.slowTime),e.recoil=1,e.flash=.6,this.audio.zap(),!0):!1}const s=this.firstEnemyInLane(e.lane,n.x);if(!s||s.x-n.x>t.range)return!1;const r=this.rollDamage(t.damage);return this.projectiles.push({x:n.x+16,y:n.y-4,vx:t.projectile==="frost"?340:460,lane:e.lane,kind:t.projectile==="frost"?"frost":"plasma",life:2.2,damage:r.amount,slow:t.slow,slowTime:t.slowTime,freeze:t.freeze,splash:t.splash||t.projectile==="frost"&&this.perks.cryoSplash,crit:r.crit}),t.chain>0&&this.chainLightning(e,s,t.damage*.55,t.chain+this.perks.chainPlus,t.slow,t.slowTime),e.recoil=1,t.projectile==="frost"?this.audio.freeze():this.audio.shoot(),!0}freezeEnemies(e){for(const t of this.enemies)t.hitFlash=Math.max(0,t.hitFlash-e*4),t.walk+=e*4}updateEnemies(e){for(const t of this.enemies){if(t.dead)continue;if(t.hitFlash=Math.max(0,t.hitFlash-e*4),t.slowT=Math.max(0,t.slowT-e),t.freezeT=Math.max(0,t.freezeT-e),t.slowT<=0&&(t.slow=0),t.walk+=e*8,t.id==="boss"&&(t.spawnCd-=e,t.spawnCd<=0)){t.spawnCd=5.2;const r=Math.max(0,Math.min(4,t.lane+(Math.random()<.5?-1:1)));this.spawnEnemy("minibug",r),this.burst(t.x,Ii(t.lane),"#c060ff",10)}if(t.freezeT>0)continue;const n=this.blockerAhead(t);if(n){t.chewing=!0;const r=Ct[n.id];n.hp-=Xi[t.id].damage*e*.55,n.flash=.4,r.contactSlow&&(t.slow=Math.max(t.slow,r.slow),t.slowT=Math.max(t.slowT,r.slowTime)),r.contactZap&&n.fireCd<=0&&(this.hurt(t,this.rollDamage(r.damage).amount,!1),n.fireCd=r.fireRate,this.audio.zap()),n.hp<=0&&this.removeUnit(n);continue}t.chewing=!1;const s=Xi[t.id].speed*Zo(this.wave).speed*(1-t.slow);t.x-=s*e,t.x<=$o&&this.breach(t)}this.enemies=this.enemies.filter(t=>!t.dead)}breach(e){const t=this.drones[e.lane];if(t.ready&&!t.active){t.ready=!1,t.active=!0,t.x=Zs,this.toast($("droneLaunch")),this.showTipOnce("drone",$("tipDrone")),this.audio.explosion();return}t.active||(e.x=$o,e.chewing=!0,this.coreHp-=Xi[e.id].damage*.35,this.shake=Math.max(this.shake,e.id==="boss"?10:4),this.coreHp<=0&&(this.coreHp=0,this.finish(!1)))}updateProjectiles(e){for(const t of this.projectiles){t.x+=t.vx*e,t.life-=e;const n=this.enemies.find(s=>!s.dead&&s.lane===t.lane&&Math.abs(s.x-t.x)<16&&s.x>vt.x-20);if(n){if(this.hurt(n,t.damage,t.crit),t.slow>0&&(n.slow=Math.max(n.slow,t.slow),n.slowT=Math.max(n.slowT,t.slowTime)),t.freeze>0&&(n.freezeT=Math.max(n.freezeT,t.freeze)),t.splash){for(const s of this.enemies)s.dead||s.uid===n.uid||Math.abs(s.lane-n.lane)<=1&&Math.abs(s.x-n.x)<70&&(this.hurt(s,t.damage*.55,!1),t.slow>0&&(s.slow=Math.max(s.slow,t.slow*.8),s.slowT=Math.max(s.slowT,t.slowTime)));this.burst(n.x,Ii(n.lane),"#cfe8ff",8)}t.life=0}}this.projectiles=this.projectiles.filter(t=>t.life>0&&t.x<Ar+40)}updateDrones(e){for(const t of this.drones)if(t.active){t.x+=520*e;for(const n of this.enemies)!n.dead&&n.lane===t.lane&&n.x<=t.x+10&&this.kill(n,!1);t.x>Ar+20&&(t.active=!1,t.x=Zs)}}updateOrbs(e){for(const t of this.orbs)t.life-=e,t.vy!==0&&(t.y+=t.vy*e,t.y>=t.bob&&(t.y=t.bob,t.vy=0)),(this.save.autoCollect||t.life<=0)&&this.collectOrb(t);this.orbs=this.orbs.filter(t=>t.life>0)}checkWaveEnd(){if(this.spawnIndex<this.spawns.length||this.enemies.length>0||this.drones.some(t=>t.active))return;const e=8+this.wave*2+(this.bossSpawned?18:0);if(this.crystalsEarned+=e,this.audio.waveClear(),this.events.onWaveClear(this.wave,e),!this.endless&&this.wave>=10){this.finish(!0);return}if(this.tutorial&&this.wave===1){this.wave+=1,this.beginWave(),this.events.onHud();return}this.tutorial&&this.wave>=2&&this.finishTutorial(),this.screen="perk",this.showTipOnce("perk",$("tipPerk")),this.perkOffer=Ko(),this.events.onPerk(this.perkOffer)}finish(e){this.screen=e?"victory":"defeat",e?this.events.onVictory(this.crystalsEarned):this.events.onDefeat(this.crystalsEarned)}applyTile(e,t){if(!this.selected)return!1;const n=this.units.find(c=>c.lane===e&&c.col===t);if(this.selected==="recycle"){if(!n)return!1;const c=Math.round(n.invested*Bu);return this.energy+=c,this.removeUnit(n),this.float(vn(e,t).x,vn(e,t).y-20,`+${c}⚡`,"#ffe08a",1),this.audio.place(),this.events.onHud(),!0}const s=Ct[this.selected];if(!this.unitUnlocked(this.selected))return this.toast($("lockedWave")),!1;if(this.energy<s.cost)return this.toast($("needEnergy")),!1;if(!n)return this.energy-=s.cost,this.placeUnit(this.selected,e,t,s.cost),this.audio.place(),this.events.onHud(),!0;const r=Vo(n.id,this.selected);if(!r)return this.toast($("occupied")),!1;if(this.fusionCd>0)return this.toast($("fusionBusy")),!1;this.energy-=s.cost;const a=n.invested+s.cost;this.removeUnit(n);const o=this.placeUnit(r,e,t,a);o.flash=1,this.fusionCd=Ou*this.perks.fusionMul;const l=vn(e,t);return this.burst(l.x,l.y,"#ffe08a",22),this.ring(l.x,l.y,"#7af7ff"),this.float(l.x,l.y-28,$("hybridBurst"),"#ffe08a",1.35),this.float(l.x,l.y-48,di(r),"#9af6ff",1),this.audio.fusion(),this.events.onDiscover(r),this.events.onHud(),!0}placeUnit(e,t,n,s){const r=Ct[e],a={uid:this.uid++,id:e,lane:t,col:n,hp:r.hp,maxHp:r.hp,fireCd:.2,genCd:r.genInterval>0?1.2:0,recoil:0,flash:.5,cheer:0,invested:s};return this.units.push(a),a}removeUnit(e){this.units=this.units.filter(n=>n.uid!==e.uid);const t=vn(e.lane,e.col);this.burst(t.x,t.y,"#8aa0c8",8)}updateHover(){if(this.hoverLabel="",this.hoverOk=!1,!this.hover||!this.selected||this.screen!=="play")return;const e=this.units.find(n=>n.lane===this.hover.lane&&n.col===this.hover.col);if(this.selected==="recycle"){this.hoverOk=!!e,this.hoverLabel=e?$("recycle"):"";return}if(!e){this.hoverOk=this.energy>=Ct[this.selected].cost;return}const t=Vo(e.id,this.selected);t?(this.hoverOk=this.fusionCd<=0&&this.energy>=Ct[this.selected].cost,this.hoverLabel=`${$("fusionReady")} → ${di(t)}`):this.hoverLabel=$("occupied")}tryCollect(e,t){const n=this.orbs.find(s=>Math.hypot(s.x-e,s.y-t)<22);return n?(this.collectOrb(n),this.orbs=this.orbs.filter(s=>s.life>0),!0):!1}collectOrb(e){e.life<=0||(this.energy+=e.value,this.guideCollected=!0,e.life=0,this.float(e.x,e.y-10,`+${e.value}`,"#ffe08a",1),this.audio.pickup(),this.events.onHud())}spawnOrb(e,t,n){this.orbs.push({uid:this.uid++,x:e,y:t-40,vy:50,value:n,life:8,bob:t})}chainLightning(e,t,n,s,r,a){const o=vn(e.lane,e.col),l=[{x:o.x,y:o.y-10}],c=new Set;let u=t,m=Math.max(1,s);for(;u&&m>0;){c.add(u.uid),l.push({x:u.x,y:Ii(u.lane)});const d=this.rollDamage(n);this.hurt(u,d.amount,d.crit),r>0&&(u.slow=Math.max(u.slow,r),u.slowT=Math.max(u.slowT,a)),m-=1,u=this.nextChain(u,c)}this.bolts.push({points:l,life:.18})}nextChain(e,t){let n=null,s=150;for(const r of this.enemies){if(r.dead||t.has(r.uid)||Math.abs(r.lane-e.lane)>1)continue;const a=Math.hypot(r.x-e.x,(r.lane-e.lane)*70);a<s&&(s=a,n=r)}return n}hurt(e,t,n){if(e.dead)return;let s=t;if(e.shield>0){const r=Math.min(e.shield,s);e.shield-=r,s-=r}e.hp-=s,e.hitFlash=.7,this.float(e.x,Ii(e.lane)-24,`${n?"★":""}${Math.round(t)}`,n?"#ffe08a":"#ffffff",n?1.2:1),e.id==="boss"&&(this.shake=Math.max(this.shake,3)),e.hp<=0&&this.kill(e,!0)}kill(e,t){e.dead||(e.dead=!0,this.burst(e.x,Ii(e.lane),e.id==="boss"?"#d080ff":"#ff6a78",e.id==="boss"?28:12),t&&(this.energy+=Xi[e.id].reward,this.events.onHud()),e.id==="boss"&&(this.shake=12,this.audio.explosion()))}rollDamage(e){const t=1+this.save.upgrades.damage*.08,n=1+this.perks.turretDamage,s=.05+this.save.upgrades.crit*.03+this.perks.critBonus,r=Math.random()<s;return{amount:e*t*n*(r?2:1),crit:r}}firstEnemyInLane(e,t){let n=null;for(const s of this.enemies)s.dead||s.lane!==e||s.x<t||(!n||s.x<n.x)&&(n=s);return n}nearestEnemy(e,t,n){let s=null,r=n;for(const a of this.enemies){if(a.dead||Math.abs(a.lane-t)>1)continue;const o=Math.hypot(a.x-e,(a.lane-t)*80);o<r&&(r=o,s=a)}return s}blockerAhead(e){let t=null,n=-1/0;for(const s of this.units){if(s.lane!==e.lane||!Ct[s.id].blocks)continue;const r=vn(s.lane,s.col).x;e.x<=r+22&&e.x>=r-8&&r>n&&(t=s,n=r)}return t}tickFx(e){for(const t of this.particles)t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=30*e;this.particles=this.particles.filter(t=>t.life>0);for(const t of this.floaters)t.life-=e,t.y+=t.vy*e;this.floaters=this.floaters.filter(t=>t.life>0);for(const t of this.bolts)t.life-=e;this.bolts=this.bolts.filter(t=>t.life>0)}burst(e,t,n,s){for(let r=0;r<s;r++){const a=Math.random()*Math.PI*2,o=40+Math.random()*120;this.particles.push({x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-20,life:.35+Math.random()*.35,maxLife:.7,size:2+Math.random()*3,color:n,kind:Math.random()<.3?"shard":"spark"})}}ring(e,t,n){this.particles.push({x:e,y:t,vx:0,vy:0,life:.45,maxLife:.45,size:18,color:n,kind:"ring"})}float(e,t,n,s,r){this.floaters.push({x:e,y:t,text:n,color:s,life:.9,vy:-28,scale:r})}refreshGuide(){this.coreLabel=`${$("coreHud")}: ${Math.max(0,Math.round(this.coreHp/Math.max(1,this.coreMax)*100))}%`,this.coreTip=$("tipCore"),!(!this.tutorial||this.screen!=="play")&&(this.guideStep===1&&this.units.some(e=>e.id==="energy")?(this.guideStep=2,this.guideHold=!0,this.guideTile={lane:2,col:2},this.enemies.some(e=>e.lane===2)||this.spawnEnemy("bug",2),this.events.onHud()):this.guideStep===2&&this.units.some(e=>e.id==="pulse"&&e.lane===2)?(this.guideStep=3,this.guideTile=null,this.orbs.length===0&&this.spawnOrb(vn(2,1).x,vn(2,1).y-10,25),this.events.onHud()):this.guideStep===3&&this.guideCollected?(this.guideStep=0,this.guideHold=!1,this.events.onHud()):this.guideStep===4&&this.units.some(e=>e.id==="doublePlasma")&&(this.guideStep=0,this.guideHold=!1,this.guideTile=null,this.events.onHud()))}finishTutorial(){this.tutorial=!1,this.guideStep=0,this.guideHold=!1,this.guideTile=null}showTipOnce(e,t){this.tipsSeen.has(e)||(this.tipsSeen.add(e),this.showTip(t))}showTip(e){this.tip=e,this.tipT=4.2,this.events.onHud()}toast(e){this.message=e,this.messageT=1.6,this.events.onHud()}resetDrones(){this.drones=Array.from({length:pc},(e,t)=>({lane:t,ready:!0,active:!1,x:Zs}))}get boss(){return this.enemies.find(e=>e.id==="boss"&&!e.dead)??null}}function Yo(){return{turretDamage:0,cryoSplash:!1,fusionMul:1,chainPlus:0,critBonus:0}}function Ko(){const i=[...ku],e=[];for(;e.length<3&&i.length;){const t=Math.floor(Math.random()*i.length);e.push(i.splice(t,1)[0])}return e}function Zo(i){return i<=1?{hp:.55,speed:.48}:i===2?{hp:.72,speed:.64}:i===3?{hp:.86,speed:.8}:i===4?{hp:.94,speed:.9}:{hp:1,speed:1}}function Yu(i,e=!1){if(i===1){const r=[{t:8,lane:1,id:"bug"},{t:13,lane:2,id:"bug"},{t:18,lane:3,id:"bug"}];return e||r.unshift({t:2.2,lane:2,id:"bug"}),r}if(i===2)return[{t:2,lane:2,id:"bug"},{t:6,lane:1,id:"bug"},{t:10,lane:3,id:"bug"},{t:14,lane:0,id:"spam"},{t:18,lane:4,id:"bug"}];const t=[],n=5+i*2,s=18+Math.min(10,i);for(let r=0;r<n;r++){const a=1.2+r/n*s,o=(r*2+i)%pc;let l="bug";i>=2&&r%4===3&&(l="spam"),i>=4&&r%5===0&&(l="miner"),i>=7&&r%3===0&&(l="spam"),t.push({t:a,lane:o,id:l})}return(i===5||i===10||i>10&&i%5===0)&&(t.push({t:s*.55,lane:2,id:"boss"}),t.push({t:s*.55+1.5,lane:1,id:"bug"}),t.push({t:s*.55+1.5,lane:3,id:"bug"})),t.sort((r,a)=>r.t-a.t),t}function yc(i,e){const t=i.getContext("2d");if(!t)return;const n=Math.min(2,window.devicePixelRatio||1);i.width=64*n,i.height=64*n,t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,64,64);const s=Ct[e];if(t.translate(32,36),t.fillStyle="rgba(0,0,0,0.28)",t.beginPath(),t.ellipse(0,18,16,5,0,0,Math.PI*2),t.fill(),t.fillStyle=s.color,t.beginPath(),t.ellipse(0,2,16,15,0,0,Math.PI*2),t.fill(),t.fillStyle=s.accent,t.beginPath(),t.ellipse(0,-2,12,10,0,0,Math.PI*2),t.fill(),Jo(t,-6,-3),Jo(t,6,-3),t.strokeStyle="#1a1020",t.lineWidth=1.6,t.beginPath(),t.arc(0,2,6,.2,Math.PI-.2),t.stroke(),(e==="energy"||e==="superReactor"||e==="combatGenerator"||e==="energyShield"||e==="cryoReactor"||e==="teslaGenerator")&&(t.strokeStyle="#ff4fd8",t.lineWidth=2,t.beginPath(),t.arc(0,-2,14,Math.PI,0),t.stroke()),(e==="pulse"||e==="doublePlasma"||e==="combatGenerator"||e==="armorTurret"||e==="cryoBlaster"||e==="plasmaArc")&&(t.fillStyle="#1a1428",t.fillRect(10,-2,12,4)),(e==="firewall"||e==="titanShield"||e==="energyShield"||e==="armorTurret"||e==="iceWall"||e==="shockBarrier")&&(t.strokeStyle="#fff3d0",t.lineWidth=2,t.strokeRect(-10,-2,20,12)),(e==="cryo"||e==="absoluteZero"||e==="cryoReactor"||e==="cryoBlaster"||e==="iceWall"||e==="stormPrism")&&(t.fillStyle="#e8ffff",t.beginPath(),t.moveTo(-8,-12),t.lineTo(-4,-20),t.lineTo(-1,-12),t.moveTo(2,-12),t.lineTo(6,-20),t.lineTo(9,-12),t.fill()),e==="tesla"||e==="thunderSpire"||e==="teslaGenerator"||e==="plasmaArc"||e==="shockBarrier"||e==="stormPrism"){t.fillStyle="#ff7af0";for(let r=0;r<3;r++)t.beginPath(),t.moveTo(-8+r*6,-12),t.lineTo(-5+r*6,-20),t.lineTo(-2+r*6,-12),t.fill()}s.parents&&(t.strokeStyle="#ffd15a",t.lineWidth=1.5,t.beginPath(),t.arc(0,0,22,0,Math.PI*2),t.stroke())}function Jo(i,e,t){i.fillStyle="#fffdf8",i.beginPath(),i.ellipse(e,t,4.2,4.6,0,0,Math.PI*2),i.fill(),i.fillStyle="#1a1020",i.beginPath(),i.arc(e,t+.4,2,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(e-1.1,t-1.1,1,0,Math.PI*2),i.fill()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ro="188",Ku=0,Qo=1,Zu=2,Js=1,Ju=2,es=3,pi=0,$t=1,pn=2,Ni=0,is=1,jo=2,el=3,tl=4,Qu=5,Ui=100,ju=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,ad=203,bc=204,Ec=205,od=206,ld=207,cd=208,ud=209,dd=210,hd=211,fd=212,pd=213,md=214,oa=0,la=1,ca=2,ss=3,ua=4,da=5,ha=6,fa=7,Tc=0,gd=1,_d=2,On=0,Ac=1,wc=2,Rc=3,Cc=4,Pc=5,Lc=6,Dc=7,Ic=300,ei=301,mi=302,Qs=303,js=304,pa=1e3,Un=1001,ma=1002,gt=1003,wr=1004,nl=1005,qt=1006,vd=1007,Oi=1008,Qt=1009,Uc=1010,Nc=1011,rs=1012,ao=1013,An=1014,mn=1015,wn=1016,oo=1017,lo=1018,Bi=1020,Fc=35902,Oc=35899,Bc=1021,kc=1022,En=1023,Hn=1026,In=1027,zc=1028,co=1029,gi=1030,uo=1031,ho=1033,er=33776,tr=33777,nr=33778,ir=33779,ga=35840,_a=35841,va=35842,xa=35843,Sa=36196,Ma=37492,ya=37496,ba=37488,Ea=37489,rr=37490,Ta=37491,Aa=37808,wa=37809,Ra=37810,Ca=37811,Pa=37812,La=37813,Da=37814,Ia=37815,Ua=37816,Na=37817,Fa=37818,Oa=37819,Ba=37820,ka=37821,za=36492,Ha=36494,Ga=36495,Va=36283,Wa=36284,ar=36285,Xa=36286,xd=3200,qa=0,Sd=1,Zn="",Gt="srgb",or="srgb-linear",lr="linear",st="srgb",Rr=7680,Md=519,yd=512,bd=513,Ed=514,Hc=515,Td=516,Ad=517,Gc=518,Vc=519,wd=35044,il="300 es",gn=2e3,as=2001;function Rd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){const i=cr("canvas");return i.style.display="block",i}const sl={};function rl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Wc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nn(...i){const e=i.join(" ");e in sl||(sl[e]=!0,Fe(...i))}function Pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ld={[oa]:oa,[ca]:ha,[ua]:ua,[ss]:da,[la]:la,[ha]:ca,[fa]:fa,[da]:ss};class xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cr=Math.PI/180,$a=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Dd(i,e){return(i%e+e)%e}function Pr(i,e,t){return(1-t)*i+t*e}function Ya(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=fo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=fo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const wo=class wo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wo.prototype.isVector2=!0;let ze=wo;class Hi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],d=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(m!==y||l!==d||c!==g||u!==_){let p=l*d+c*g+u*_+m*y;p<0&&(d=-d,g=-g,_=-_,y=-y,p=-p);let f=1-o;if(p<.9995){const S=Math.acos(p),A=Math.sin(S);f=Math.sin(f*S)/A,o=Math.sin(o*S)/A,l=l*f+d*o,c=c*f+g*o,u=u*f+_*o,m=m*f+y*o}else{l=l*f+d*o,c=c*f+g*o,u=u*f+_*o,m=m*f+y*o;const S=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=S,c*=S,u*=S,m*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],d=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+u*m+l*g-c*d,e[t+1]=l*_+u*d+c*m-o*g,e[t+2]=c*_+u*g+o*d-l*m,e[t+3]=u*_-o*m-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),d=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*u*m+c*g*_,this._y=c*g*m-d*u*_,this._z=c*u*_+d*g*m,this._w=c*u*m-d*g*_;break;case"YXZ":this._x=d*u*m+c*g*_,this._y=c*g*m-d*u*_,this._z=c*u*_-d*g*m,this._w=c*u*m+d*g*_;break;case"ZXY":this._x=d*u*m-c*g*_,this._y=c*g*m+d*u*_,this._z=c*u*_+d*g*m,this._w=c*u*m-d*g*_;break;case"ZYX":this._x=d*u*m-c*g*_,this._y=c*g*m+d*u*_,this._z=c*u*_-d*g*m,this._w=c*u*m+d*g*_;break;case"YZX":this._x=d*u*m+c*g*_,this._y=c*g*m+d*u*_,this._z=c*u*_-d*g*m,this._w=c*u*m-d*g*_;break;case"XZY":this._x=d*u*m-c*g*_,this._y=c*g*m-d*u*_,this._z=c*u*_+d*g*m,this._w=c*u*m+d*g*_;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],d=n+o+m;if(d>0){const g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){const g=2*Math.sqrt(1+n-o-m);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){const g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ro=class Ro{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lr.copy(this).projectOnVector(e),this.sub(Lr)}reflect(e){return this.sub(Lr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ro.prototype.isVector3=!0;let N=Ro;const Lr=new N,al=new Hi,Co=class Co{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],d=n[2],g=n[5],_=n[8],y=s[0],p=s[3],f=s[6],S=s[1],A=s[4],E=s[7],w=s[2],b=s[5],h=s[8];return r[0]=a*y+o*S+l*w,r[3]=a*p+o*A+l*b,r[6]=a*f+o*E+l*h,r[1]=c*y+u*S+m*w,r[4]=c*p+u*A+m*b,r[7]=c*f+u*E+m*h,r[2]=d*y+g*S+_*w,r[5]=d*p+g*A+_*b,r[8]=d*f+g*E+_*h,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,d=o*l-u*r,g=c*r-a*l,_=t*m+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=m*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dr.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dr.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Co.prototype.isMatrix3=!0;let Be=Co;const Dr=new Be,ol=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const Je=Nd();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mi;class Fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mi===void 0&&(Mi=cr("canvas")),Mi.width=e.width,Mi.height=e.height;const s=Mi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Od=0;class po{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ir(s[a].image)):r.push(Ir(s[a]))}else r=Ir(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ir(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Bd=0;const Ur=new N;class Ot extends xi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=Un,s=Un,r=qt,a=Oi,o=En,l=Qt,c=Ot.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ds(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ur).x}get height(){return this.source.getSize(Ur).y}get depth(){return this.source.getSize(Ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pa:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pa:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Ic;Ot.DEFAULT_ANISOTROPY=1;const Po=class Po{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],m=l[8],d=l[1],g=l[5],_=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(m-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,E=(g+1)/2,w=(f+1)/2,b=(u+d)/4,h=(m+y)/4,M=(_+p)/4;return A>E&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=h/n):E>w?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=h/r,s=M/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(m-y)*(m-y)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(m-y)/S,this.z=(d-u)/S,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Po.prototype.isVector4=!0;let ct=Po;class kd extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new po(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends kd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xc extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zd extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const gr=class gr{constructor(e,t,n,s,r,a,o,l,c,u,m,d,g,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,m,d,g,_,y,p)}set(e,t,n,s,r,a,o,l,c,u,m,d,g,_,y,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=m,f[14]=d,f[3]=g,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/yi.setFromMatrixColumn(e,0).length(),r=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const d=a*u,g=a*m,_=o*u,y=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=g+_*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,g=l*m,_=c*u,y=c*m;t[0]=d+y*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=g*o-_,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,g=l*m,_=c*u,y=c*m;t[0]=d-y*o,t[4]=-a*m,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,g=a*m,_=o*u,y=o*m;t[0]=l*u,t[4]=_*c-g,t[8]=d*c+y,t[1]=l*m,t[5]=y*c+d,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,g=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=y-d*m,t[8]=_*m+g,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*m+_,t[10]=d-y*m}else if(e.order==="XZY"){const d=a*l,g=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=d*m+y,t[5]=a*u,t[9]=g*m-_,t[2]=_*m-g,t[6]=o*u,t[10]=y*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Gd)}lookAt(e,t,n){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Vn.crossVectors(n,Kt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Vn.crossVectors(n,Kt)),Vn.normalize(),vs.crossVectors(Kt,Vn),s[0]=Vn.x,s[4]=vs.x,s[8]=Kt.x,s[1]=Vn.y,s[5]=vs.y,s[9]=Kt.y,s[2]=Vn.z,s[6]=vs.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],d=n[9],g=n[13],_=n[2],y=n[6],p=n[10],f=n[14],S=n[3],A=n[7],E=n[11],w=n[15],b=s[0],h=s[4],M=s[8],L=s[12],R=s[1],U=s[5],F=s[9],D=s[13],H=s[2],G=s[6],J=s[10],z=s[14],Q=s[3],W=s[7],j=s[11],Se=s[15];return r[0]=a*b+o*R+l*H+c*Q,r[4]=a*h+o*U+l*G+c*W,r[8]=a*M+o*F+l*J+c*j,r[12]=a*L+o*D+l*z+c*Se,r[1]=u*b+m*R+d*H+g*Q,r[5]=u*h+m*U+d*G+g*W,r[9]=u*M+m*F+d*J+g*j,r[13]=u*L+m*D+d*z+g*Se,r[2]=_*b+y*R+p*H+f*Q,r[6]=_*h+y*U+p*G+f*W,r[10]=_*M+y*F+p*J+f*j,r[14]=_*L+y*D+p*z+f*Se,r[3]=S*b+A*R+E*H+w*Q,r[7]=S*h+A*U+E*G+w*W,r[11]=S*M+A*F+E*J+w*j,r[15]=S*L+A*D+E*z+w*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],d=e[10],g=e[14],_=e[3],y=e[7],p=e[11],f=e[15],S=l*g-c*d,A=o*g-c*m,E=o*d-l*m,w=a*g-c*u,b=a*d-l*u,h=a*m-o*u;return t*(y*S-p*A+f*E)-n*(_*S-p*w+f*b)+s*(_*A-y*w+f*h)-r*(_*E-y*b+p*h)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],d=e[10],g=e[11],_=e[12],y=e[13],p=e[14],f=e[15],S=t*o-n*a,A=t*l-s*a,E=t*c-r*a,w=n*l-s*o,b=n*c-r*o,h=s*c-r*l,M=u*y-m*_,L=u*p-d*_,R=u*f-g*_,U=m*p-d*y,F=m*f-g*y,D=d*f-g*p,H=S*D-A*F+E*U+w*R-b*L+h*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return e[0]=(o*D-l*F+c*U)*G,e[1]=(s*F-n*D-r*U)*G,e[2]=(y*h-p*b+f*w)*G,e[3]=(d*b-m*h-g*w)*G,e[4]=(l*R-a*D-c*L)*G,e[5]=(t*D-s*R+r*L)*G,e[6]=(p*E-_*h-f*A)*G,e[7]=(u*h-d*E+g*A)*G,e[8]=(a*F-o*R+c*M)*G,e[9]=(n*R-t*F-r*M)*G,e[10]=(_*b-y*E+f*S)*G,e[11]=(m*E-u*b-g*S)*G,e[12]=(o*L-a*U-l*M)*G,e[13]=(t*U-n*L+s*M)*G,e[14]=(y*A-_*w-p*S)*G,e[15]=(u*w-m*A+d*S)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,d=r*c,g=r*u,_=r*m,y=a*u,p=a*m,f=o*m,S=l*c,A=l*u,E=l*m,w=n.x,b=n.y,h=n.z;return s[0]=(1-(y+f))*w,s[1]=(g+E)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(g-E)*b,s[5]=(1-(d+f))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(_+A)*h,s[9]=(p-S)*h,s[10]=(1-(d+y))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=yi.set(s[0],s[1],s[2]).length();const o=yi.set(s[4],s[5],s[6]).length(),l=yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),un.copy(this);const c=1/a,u=1/o,m=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=m,un.elements[9]*=m,un.elements[10]*=m,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=gn,l=!1){const c=this.elements,u=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s);let _,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===gn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===as)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,l=!1){const c=this.elements,u=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s);let _,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===gn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===as)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gr.prototype.isMatrix4=!0;let ot=gr;const yi=new N,un=new ot,Hd=new N(0,0,0),Gd=new N(1,1,1),Vn=new N,vs=new N,Kt=new N,cl=new ot,ul=new Hi;class ti{constructor(e=0,t=0,n=0,s=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class mo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const dl=new N,bi=new Hi,Rn=new ot,xs=new N,qi=new N,Wd=new N,Xd=new Hi,hl=new N(1,0,0),fl=new N(0,1,0),pl=new N(0,0,1),ml={type:"added"},qd={type:"removed"},Ei={type:"childadded",child:null},Nr={type:"childremoved",child:null};let Fr=!0,Or=!0;class Wt extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new N,t=new ti,n=new Hi,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Be}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Fr,this.matrixWorldAutoUpdate=Or,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xs.copy(e):xs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(qi,xs,this.up):Rn.lookAt(xs,qi,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),d=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Or}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Or=e}}Wt.DEFAULT_UP=new N(0,1,0);class Pt extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const p=t.getJointPose(y,n),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=u.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},ri={h:0,s:0,l:0};function kr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Dd(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kr(a,r,e+1/3),this.g=kr(a,r,e),this.b=kr(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Je.workingToColorSpace(Nt.copy(this),e),Math.round(Ze(Nt.r*255,0,255))*65536+Math.round(Ze(Nt.g*255,0,255))*256+Math.round(Ze(Nt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Nt.copy(this),t);const n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Gt){Je.workingToColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,s=Nt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(dn),this.setHSL(dn.h+e,dn.s+t,dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dn),e.getHSL(ri),dn.s===0&&(dn.h=ri.h),ri.s===0&&(ri.h=dn.h);const n=Pr(dn.h,ri.h,t),s=Pr(dn.s,ri.s,t),r=Pr(dn.l,ri.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new $e;$e.NAMES=qc;class go{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new go(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yd extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hn=new N,Cn=new N,zr=new N,Pn=new N,Ti=new N,Ai=new N,gl=new N,Hr=new N,Gr=new N,Vr=new N,Wr=new ct,Xr=new ct,qr=new ct;class Jn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Cn.subVectors(n,t),zr.subVectors(e,t);const a=hn.dot(hn),o=hn.dot(Cn),l=hn.dot(zr),c=Cn.dot(Cn),u=Cn.dot(zr),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const d=1/m,g=(c*l-o*u)*d,_=(a*u-o*l)*d;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wr.setScalar(0),Xr.setScalar(0),qr.setScalar(0),Wr.fromBufferAttribute(e,t),Xr.fromBufferAttribute(e,n),qr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wr,r.x),a.addScaledVector(Xr,r.y),a.addScaledVector(qr,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Cn.subVectors(e,t),hn.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),hn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),Hr.subVectors(e,n);const l=Ti.dot(Hr),c=Ai.dot(Hr);if(l<=0&&c<=0)return t.copy(n);Gr.subVectors(e,s);const u=Ti.dot(Gr),m=Ai.dot(Gr);if(u>=0&&m<=u)return t.copy(s);const d=l*m-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ti,a);Vr.subVectors(e,r);const g=Ti.dot(Vr),_=Ai.dot(Vr);if(_>=0&&g<=_)return t.copy(r);const y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ai,o);const p=u*_-g*m;if(p<=0&&m-u>=0&&g-_>=0)return gl.subVectors(r,s),o=(m-u)/(m-u+(g-_)),t.copy(s).addScaledVector(gl,o);const f=1/(p+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hs{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($i),Ms.subVectors(this.max,$i),wi.subVectors(e.a,$i),Ri.subVectors(e.b,$i),Ci.subVectors(e.c,$i),!$r(Kd,wi,Ri,Ci,Ms)))return!1;Wn.subVectors(Ri,wi),Xn.subVectors(Ci,Ri),ai.subVectors(wi,Ci);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return $r(t,wi,Ri,Ci,Ms)?(ys.crossVectors(Wn,Xn),t=[ys.x,ys.y,ys.z],$r(t,wi,Ri,Ci,Ms)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,Ss=new hs,wi=new N,Ri=new N,Ci=new N,Wn=new N,Xn=new N,ai=new N,$i=new N,Ms=new N,ys=new N,oi=new N,Kd=[1,0,0,0,1,0,0,0,1];function $r(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);const o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Mt=new N,bs=new ze;let Zd=0;class jn extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?fo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ud(e,this.array)}}class $c extends jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Jd=new hs,Yi=new N,Yr=new N;class fs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yi.subVectors(e,this.center);const t=Yi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yi.copy(e.center).add(Yr)),this.expandByPoint(Yi.copy(e.center).sub(Yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qd=0;const rn=new ot,Kr=new Wt,Pi=new N,Zt=new hs,Ki=new hs,xn=new N,Es=new N,Ts=new N;class Xt extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rd(e)?Yc:$c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Kr.lookAt(e),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Es.addVectors(this.boundingBox.min,Zt.min),Ts.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Es),this.boundingBox.expandByPoint(Ts)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Es.addVectors(Zt.min,Ki.min),Ts.addVectors(Zt.max,Ki.max),Zt.expandByPoint(Es),Zt.expandByPoint(Ts)):(Zt.expandByPoint(Ki.min),Zt.expandByPoint(Ki.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xn.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(e,c),xn.add(Pi)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;const u=new N,m=new N,d=new N,g=new ze,_=new ze,y=new ze,p=new N,f=new N;function S(L,R,U){c[L]=c[R]=c[U]=1,u.fromBufferAttribute(n,L),m.fromBufferAttribute(n,R),d.fromBufferAttribute(n,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,U),m.sub(u),d.sub(u),_.sub(g),y.sub(g);const F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(F),f.copy(d).multiplyScalar(_.x).addScaledVector(m,-y.x).multiplyScalar(F),o[L].add(p),o[R].add(p),o[U].add(p),l[L].add(f),l[R].add(f),l[U].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){const U=A[L],F=U.start,D=U.count;for(let H=F,G=Math.min(e.count,F+D);H<G;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const E=new N,w=new N,b=new N,h=new N;function M(L){b.fromBufferAttribute(s,L),h.copy(b);const R=o[L];E.copy(R),E.sub(b.multiplyScalar(b.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(h.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(h,E).normalize()),w.crossVectors(h,R);const F=w.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,m=new N;if(e)for(let d=0,g=e.count;d<g;d+=3){const _=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,m=o.normalized,d=new c.constructor(l.length*u);let g=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*u;for(let f=0;f<u;f++)d[_++]=c[g++]}return new jn(d,u,m)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){const d=c[u],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let m=0,d=c.length;m<d;m++){const g=c[m];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],m=r[c];for(let d=0,g=m.length;d<g;d++)u.push(m[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zr=new N,jd=new N,eh=new Be;class Yn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Zr.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Zr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||eh.getNormalMatrix(e),s=this.coplanarPoint(Zr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let th=0;class Si extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=is,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Dn=new N,Jr=new N,As=new N,ws=new N;class _r{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jr.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Jr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=ws.dot(this.direction),l=-ws.dot(As),c=ws.lengthSq(),u=Math.abs(1-a*a);let m,d,g,_;if(u>0)if(m=a*l-o,d=a*o-l,_=r*u,m>=0)if(d>=-_)if(d<=_){const y=1/u;m*=y,d*=y,g=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),g=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),g=-m*m+d*(d+2*l)+c;else d<=-_?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+d*(d+2*l)+c):d<=_?(m=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),g=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Jr).addScaledVector(As,d),g}intersectSphere(e,t){if(e.radius<0)return null;Dn.subVectors(e.center,this.origin);const n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,d=e.y-a.y,g=e.z-a.z,_=t.x-a.x,y=t.y-a.y,p=t.z-a.z,f=n.x-a.x,S=n.y-a.y,A=n.z-a.z,E=Math.abs(l),w=Math.abs(c),b=Math.abs(u);let h,M,L,R,U,F,D,H,G,J,z,Q;if(E>=w&&E>=b?(L=l,F=m,G=_,Q=f,l>=0?(h=c,M=u,R=d,U=g,D=y,H=p,J=S,z=A):(h=u,M=c,R=g,U=d,D=p,H=y,J=A,z=S)):w>=b?(L=c,F=d,G=y,Q=S,c>=0?(h=u,M=l,R=g,U=m,D=p,H=_,J=A,z=f):(h=l,M=u,R=m,U=g,D=_,H=p,J=f,z=A)):(L=u,F=g,G=p,Q=A,u>=0?(h=l,M=c,R=m,U=d,D=_,H=y,J=f,z=S):(h=c,M=l,R=d,U=m,D=y,H=_,J=S,z=f)),L===0)return null;const W=h/L,j=M/L,Se=1/L,Me=R-W*F,qe=U-j*F,K=D-W*G,_e=H-j*G,be=J-W*Q,Le=z-j*Q,ve=be*_e-Le*K,ke=Me*Le-qe*be,xt=K*qe-_e*Me;if(s){if(ve<0||ke<0||xt<0)return null}else if((ve<0||ke<0||xt<0)&&(ve>0||ke>0||xt>0))return null;const De=ve+ke+xt;if(De===0)return null;const it=Se*(ve*F+ke*G+xt*Q);return(De>0?it<0:it>0)?null:this.at(it/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class os extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _l=new ot,li=new _r,Rs=new fs,vl=new N,Cs=new N,Ps=new N,Ls=new N,xl=new N,Sl=new N,Ml=new N,Ds=new ze,Is=new ze,Us=new ze,Qr=new ct,Ns=new ct,yl=new N,Fs=new N;class Ft extends Wt{constructor(e=new Xt,t=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Ns.setScalar(0);for(let c=0,u=a.length;c<u;c++){const m=l[c];m!==0&&(Qr.fromBufferAttribute(a[c],t),o?Ns.addScaledVector(Qr,m):Ns.addScaledVector(Qr.sub(n),m))}n.add(Ns)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(Rs.containsPoint(li.origin)===!1&&(li.intersectSphere(Rs,vl)===null||li.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(_l.copy(r).invert(),li.copy(e.ray).applyMatrix4(_l),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const p=d[_],f=a[p.materialIndex],S=Math.max(p.start,g.start),A=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=S,w=A;E<w;E+=3){const b=o.getX(E),h=o.getX(E+1),M=o.getX(E+2);s=Os(this,f,e,n,c,u,m,b,h,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){const S=o.getX(p),A=o.getX(p+1),E=o.getX(p+2);s=Os(this,a,e,n,c,u,m,S,A,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){const p=d[_],f=a[p.materialIndex],S=Math.max(p.start,g.start),A=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=S,w=A;E<w;E+=3){const b=E,h=E+1,M=E+2;s=Os(this,f,e,n,c,u,m,b,h,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){const S=p,A=p+1,E=p+2;s=Os(this,a,e,n,c,u,m,S,A,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function nh(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===pi,o),l===null)return null;Fs.copy(o),Fs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Fs);return c<t.near||c>t.far?null:{distance:c,point:Fs.clone(),object:i}}function Os(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Cs),i.getVertexAttribute("position",l,Ps),i.getVertexAttribute("position",c,Ls);const u=nh(i,e,t,n,Cs,Ps,Ls,yl);if(u){const m=new N;Jn.getBarycoord(yl,Cs,Ps,Ls,m),s&&(i.getVertexAttribute("uv",o,Ds),i.getVertexAttribute("uv",l,Is),i.getVertexAttribute("uv",c,Us),u.uv=new ze().addScaledVector(Ds,m.x).addScaledVector(Is,m.y).addScaledVector(Us,m.z)),r&&(i.getVertexAttribute("uv1",o,Ds),i.getVertexAttribute("uv1",l,Is),i.getVertexAttribute("uv1",c,Us),u.uv1=new ze().addScaledVector(Ds,m.x).addScaledVector(Is,m.y).addScaledVector(Us,m.z)),a&&(i.getVertexAttribute("normal",o,xl),i.getVertexAttribute("normal",l,Sl),i.getVertexAttribute("normal",c,Ml),u.normal=new N().addScaledVector(xl,m.x).addScaledVector(Sl,m.y).addScaledVector(Ml,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};Jn.getNormal(Cs,Ps,Ls,d.normal),u.face=d,u.barycoord=m}return u}class ih extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gt,u=gt,m,d){super(null,a,o,l,c,u,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ci=new fs,sh=new ze(.5,.5),Bs=new N;class ls{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],d=r[6],g=r[7],_=r[8],y=r[9],p=r[10],f=r[11],S=r[12],A=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-a,g-u,f-_,w-S).normalize(),s[1].setComponents(c+a,g+u,f+_,w+S).normalize(),s[2].setComponents(c+o,g+m,f+y,w+A).normalize(),s[3].setComponents(c-o,g-m,f-y,w-A).normalize(),n)s[4].setComponents(l,d,p,E).normalize(),s[5].setComponents(c-l,g-d,f-p,w-E).normalize();else if(s[4].setComponents(c-l,g-d,f-p,w-E).normalize(),t===gn)s[5].setComponents(c+l,g+d,f+p,w+E).normalize();else if(t===as)s[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=sh.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Bs.x=s.normal.x>0?e.max.x:e.min.x,Bs.y=s.normal.y>0?e.max.y:e.min.y,Bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bl=new ot;class _o{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new _o().copy(this)}}class Kc extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ur=new N,dr=new N,El=new ot,Zi=new _r,ks=new fs,jr=new N,Tl=new N;class rh extends Wt{constructor(e=new Xt,t=new Kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ur.fromBufferAttribute(t,s-1),dr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ur.distanceTo(dr);e.setAttribute("lineDistance",new _t(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),ks.radius+=r,e.ray.intersectsSphere(ks)===!1)return;El.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(El);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const g=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=g,p=_-1;y<p;y+=c){const f=u.getX(y),S=u.getX(y+1),A=zs(this,e,Zi,l,f,S,y);A&&t.push(A)}if(this.isLineLoop){const y=u.getX(_-1),p=u.getX(g),f=zs(this,e,Zi,l,y,p,_-1);f&&t.push(f)}}else{const g=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=g,p=_-1;y<p;y+=c){const f=zs(this,e,Zi,l,y,y+1,y);f&&t.push(f)}if(this.isLineLoop){const y=zs(this,e,Zi,l,_-1,g,_-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function zs(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ur.fromBufferAttribute(o,s),dr.fromBufferAttribute(o,r),t.distanceSqToSegment(ur,dr,jr,Tl)>n)return;jr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(jr);if(!(c<e.near||c>e.far))return{distance:c,point:Tl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class Zc extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Al=new ot,Ka=new _r,Hs=new fs,Gs=new N;class ah extends Wt{constructor(e=new Xt,t=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Hs.radius+=r,e.ray.intersectsSphere(Hs)===!1)return;Al.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(Al);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=d,y=g;_<y;_++){const p=c.getX(_);Gs.fromBufferAttribute(m,p),wl(Gs,p,l,s,e,t,this)}}else{const d=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let _=d,y=g;_<y;_++)Gs.fromBufferAttribute(m,_),wl(Gs,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wl(i,e,t,n,s,r,a){const o=Ka.distanceSqToPoint(i);if(o<t){const l=new N;Ka.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Jc extends Ot{constructor(e=[],t=ei,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qc extends Ot{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki extends Ot{constructor(e,t,n=An,s,r,a,o=gt,l=gt,c,u=Hn,m=1){if(u!==Hn&&u!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:m};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jc extends ki{constructor(e,t=An,n=ei,s,r,a=gt,o=gt,l,c=Hn){const u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],m=[];let d=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(m,2));function _(y,p,f,S,A,E,w,b,h,M,L){const R=E/h,U=w/M,F=E/2,D=w/2,H=b/2,G=h+1,J=M+1;let z=0,Q=0;const W=new N;for(let j=0;j<J;j++){const Se=j*U-D;for(let Me=0;Me<G;Me++){const qe=Me*R-F;W[y]=qe*S,W[p]=Se*A,W[f]=H,c.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[f]=b>0?1:-1,u.push(W.x,W.y,W.z),m.push(Me/h),m.push(1-j/M),z+=1}}for(let j=0;j<M;j++)for(let Se=0;Se<h;Se++){const Me=d+Se+G*j,qe=d+Se+G*(j+1),K=d+(Se+1)+G*(j+1),_e=d+(Se+1)+G*j;l.push(Me,qe,_e),l.push(qe,K,_e),Q+=6}o.addGroup(g,Q,L),g+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ps extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],m=[],d=[],g=[];let _=0;const y=[],p=n/2;let f=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(g,2));function S(){const E=new N,w=new N;let b=0;const h=(t-e)/n;for(let M=0;M<=r;M++){const L=[],R=M/r,U=R*(t-e)+e;for(let F=0;F<=s;F++){const D=F/s,H=D*l+o,G=Math.sin(H),J=Math.cos(H);w.x=U*G,w.y=-R*n+p,w.z=U*J,m.push(w.x,w.y,w.z),E.set(G,h,J).normalize(),d.push(E.x,E.y,E.z),g.push(D,1-R),L.push(_++)}y.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){const R=y[L][M],U=y[L+1][M],F=y[L+1][M+1],D=y[L][M+1];(e>0||L!==0)&&(u.push(R,U,D),b+=3),(t>0||L!==r-1)&&(u.push(U,F,D),b+=3)}c.addGroup(f,b,0),f+=b}function A(E){const w=_,b=new ze,h=new N;let M=0;const L=E===!0?e:t,R=E===!0?1:-1;for(let F=1;F<=s;F++)m.push(0,p*R,0),d.push(0,R,0),g.push(.5,.5),_++;const U=_;for(let F=0;F<=s;F++){const H=F/s*l+o,G=Math.cos(H),J=Math.sin(H);h.x=L*J,h.y=p*R,h.z=L*G,m.push(h.x,h.y,h.z),d.push(0,R,0),b.x=G*.5+.5,b.y=J*.5*R+.5,g.push(b.x,b.y),_++}for(let F=0;F<s;F++){const D=w+F,H=U+F;E===!0?u.push(H,H+1,D):u.push(H+1,H,D),M+=3}c.addGroup(f,M,E===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vo extends ps{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new vo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xo extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const A=new N,E=new N,w=new N;for(let b=0;b<t.length;b+=3)g(t[b+0],A),g(t[b+1],E),g(t[b+2],w),l(A,E,w,S)}function l(S,A,E,w){const b=w+1,h=[];for(let M=0;M<=b;M++){h[M]=[];const L=S.clone().lerp(E,M/b),R=A.clone().lerp(E,M/b),U=b-M;for(let F=0;F<=U;F++)F===0&&M===b?h[M][F]=L:h[M][F]=L.clone().lerp(R,F/U)}for(let M=0;M<b;M++)for(let L=0;L<2*(b-M)-1;L++){const R=Math.floor(L/2);L%2===0?(d(h[M][R+1]),d(h[M+1][R]),d(h[M][R])):(d(h[M][R+1]),d(h[M+1][R+1]),d(h[M+1][R]))}}function c(S){const A=new N;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(S),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function u(){const S=new N;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];const E=p(S)/2/Math.PI+.5,w=f(S)/Math.PI+.5;a.push(E,1-w)}_(),m()}function m(){for(let S=0;S<a.length;S+=6){const A=a[S+0],E=a[S+2],w=a[S+4],b=Math.max(A,E,w),h=Math.min(A,E,w);b>.9&&h<.1&&(A<.2&&(a[S+0]+=1),E<.2&&(a[S+2]+=1),w<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function g(S,A){const E=S*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function _(){const S=new N,A=new N,E=new N,w=new N,b=new ze,h=new ze,M=new ze;for(let L=0,R=0;L<r.length;L+=9,R+=6){S.set(r[L+0],r[L+1],r[L+2]),A.set(r[L+3],r[L+4],r[L+5]),E.set(r[L+6],r[L+7],r[L+8]),b.set(a[R+0],a[R+1]),h.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),w.copy(S).add(A).add(E).divideScalar(3);const U=p(w);y(b,R+0,S,U),y(h,R+2,A,U),y(M,R+4,E,U)}}function y(S,A,E,w){w<0&&S.x===1&&(a[A]=S.x-1),E.x===0&&E.z===0&&(a[A]=w/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.vertices,e.indices,e.radius,e.detail)}}class So extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new So(e.radius,e.detail)}}class ms extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=e/o,d=t/l,g=[],_=[],y=[],p=[];for(let f=0;f<u;f++){const S=f*d-a;for(let A=0;A<c;A++){const E=A*m-r;_.push(E,-S,0),y.push(0,0,1),p.push(A/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const A=S+c*f,E=S+c*(f+1),w=S+1+c*(f+1),b=S+1+c*f;g.push(A,E,b),g.push(E,w,b)}this.setIndex(g),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class cs extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],m=new N,d=new N,g=[],_=[],y=[],p=[];for(let f=0;f<=n;f++){const S=[],A=f/n,E=a+A*o,w=e*Math.cos(E),b=Math.sqrt(e*e-w*w);let h=0;f===0&&a===0?h=.5/t:f===n&&l===Math.PI&&(h=-.5/t);for(let M=0;M<=t;M++){const L=M/t,R=s+L*r;m.x=-b*Math.cos(R),m.y=w,m.z=b*Math.sin(R),_.push(m.x,m.y,m.z),d.copy(m).normalize(),y.push(d.x,d.y,d.z),p.push(L+h,1-A),S.push(c++)}u.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){const A=u[f][S+1],E=u[f][S],w=u[f+1][S],b=u[f+1][S+1];(f!==0||a>0)&&g.push(A,E,b),(f!==n-1||l<Math.PI)&&g.push(E,w,b)}this.setIndex(g),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vr extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],m=[],d=new N,g=new N,_=new N;for(let y=0;y<=n;y++){const p=a+y/n*o;for(let f=0;f<=s;f++){const S=f/s*r;g.x=(e+t*Math.cos(p))*Math.cos(S),g.y=(e+t*Math.cos(p))*Math.sin(S),g.z=t*Math.sin(p),c.push(g.x,g.y,g.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),_.subVectors(g,d).normalize(),u.push(_.x,_.y,_.z),m.push(f/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){const f=(s+1)*y+p-1,S=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,E=(s+1)*y+p;l.push(f,S,E),l.push(S,A,E)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Rl(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=zi(i[t]);for(const s in n)e[s]=n[s]}return e}function Rl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function oh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const lh={clone:zi,merge:Ht};var ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class dh extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nu extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hh extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fh extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mo extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ph extends Mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ea=new ot,Cl=new N,Pl=new N;class iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Qt,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ea,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===as||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Vs=new N,Ws=new Hi,Sn=new N;class su extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vs,Ws,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Ws,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vs,Ws,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Ws,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const qn=new N,Ll=new ze,Dl=new ze;class an extends su{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Dl),t.subVectors(Dl,Ll)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class mh extends iu{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class gh extends Mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ru extends su{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _h extends iu{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Li=-90,Di=1;class yo extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Li,Di,e,t);s.layers=this.layers,this.add(s);const r=new an(Li,Di,e,t);r.layers=this.layers,this.add(r);const a=new an(Li,Di,e,t);a.layers=this.layers,this.add(a);const o=new an(Li,Di,e,t);o.layers=this.layers,this.add(o);const l=new an(Li,Di,e,t);l.layers=this.layers,this.add(l);const c=new an(Li,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===as)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vh extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ul=new ot;class xh{constructor(e,t,n=0,s=1/0){this.ray=new _r(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ul.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ul),this}intersectObject(e,t=!0,n=[]){return Za(e,this,n,t),n.sort(Nl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Za(e[s],this,n,t);return n.sort(Nl),n}}function Nl(i,e){return i.distance-e.distance}function Za(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Za(r[a],e,t,!0)}}function Fl(i,e,t,n){const s=Sh(n);switch(t){case Bc:return i*e;case zc:return i*e/s.components*s.byteLength;case co:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case uo:return i*e*2/s.components*s.byteLength;case kc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:case xa:return Math.max(i,16)*Math.max(e,8)/4;case ga:case va:return Math.max(i,8)*Math.max(e,8)/2;case Sa:case Ma:case ba:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case rr:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case za:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ar:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sh(i){switch(i){case Qt:case Uc:return{byteLength:1,components:1};case rs:case Nc:case wn:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case An:case ao:case mn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function au(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mh(i){const e=new WeakMap;function t(l,c){const u=l.array,m=l.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,m),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){const m=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,m);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){const y=d[g],p=d[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++g,d[g]=p)}d.length=g+1;for(let _=0,y=d.length;_<y;_++){const p=d[_];i.bufferSubData(u,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ph=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Df=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,op=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_p=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Np=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Op=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$p=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,em=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:yh,alphahash_pars_fragment:bh,alphamap_fragment:Eh,alphamap_pars_fragment:Th,alphatest_fragment:Ah,alphatest_pars_fragment:wh,aomap_fragment:Rh,aomap_pars_fragment:Ch,batching_pars_vertex:Ph,batching_vertex:Lh,begin_vertex:Dh,beginnormal_vertex:Ih,bsdfs:Uh,iridescence_fragment:Nh,bumpmap_pars_fragment:Fh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:kh,clipping_planes_vertex:zh,color_fragment:Hh,color_pars_fragment:Gh,color_pars_vertex:Vh,color_vertex:Wh,common:Xh,defaultnormal_vertex:qh,displacementmap_pars_vertex:$h,displacementmap_vertex:Yh,emissivemap_fragment:Kh,emissivemap_pars_fragment:Zh,colorspace_fragment:Jh,colorspace_pars_fragment:Qh,envmap_fragment:jh,envmap_common_pars_fragment:ef,envmap_pars_fragment:tf,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:af,fog_fragment:of,fog_pars_fragment:lf,gradientmap_pars_fragment:cf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:hf,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:vf,lights_physical_fragment:xf,lights_physical_pars_fragment:Sf,lights_fragment_begin:Mf,lights_fragment_maps:yf,lights_fragment_end:bf,lightprobes_pars_fragment:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:wf,logdepthbuf_vertex:Rf,map_fragment:Cf,map_pars_fragment:Pf,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:If,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:kf,normal_fragment_begin:zf,normal_fragment_maps:Hf,normal_pars_fragment:Gf,normal_pars_vertex:Vf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:Kf,opaque_fragment:Zf,packing:Jf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:ep,dithering_pars_fragment:tp,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:hp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:vp,uv_pars_vertex:xp,uv_vertex:Sp,worldpos_vertex:Mp,background_vert:yp,background_frag:bp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:wp,depth_vert:Rp,depth_frag:Cp,distance_vert:Pp,distance_frag:Lp,equirect_vert:Dp,equirect_frag:Ip,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:kp,meshmatcap_vert:zp,meshmatcap_frag:Hp,meshnormal_vert:Gp,meshnormal_frag:Vp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:$p,meshtoon_vert:Yp,meshtoon_frag:Kp,points_vert:Zp,points_frag:Jp,shadow_vert:Qp,shadow_frag:jp,sprite_vert:em,sprite_frag:tm};class bo extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new kn(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Ni});r.uniforms.tEquirect.value=t;const a=new Ft(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=qt),new yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ou{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yo(1,10,null),this._boxMesh=new Ft(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ei||e.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ol(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function hr(i,e,t){return new bo(i,{minFilter:Oi,generateMipmaps:e,type:wn,colorSpace:or,depthBuffer:t})}function Gi(i,e,t){return new _i({name:i,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:$t,blending:Ni,depthTest:!1,depthWrite:!1})}function Ol(i){return Gi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bl(i){return Gi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const nm=256,kl=256,im=512;class sm{constructor(e){this._cubeMapGenerator=new ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ya(6/r),16),nm),o=Math.min(2*a,kl),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hr(a,!1,!1),n.texture.minFilter=qt);const m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rm());const d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(m.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ei||e.mapping===mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ya(s),kl),im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function rm(){return Gi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ge={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},bn={basic:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ht([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ht([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ht([ge.points,ge.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ht([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ht([ge.common,ge.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ht([ge.sprite,ge.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Ht([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Ht([ge.lights,ge.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};bn.physical={uniforms:Ht([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Xs={r:0,b:0,g:0},am=new ot,lu=new Be;lu.set(-1,0,0,0,1,0,0,0,1);function om(i,e,t,n,s,r){const a=new $e(0);let o=s===!0?0:1,l,c,u=null,m=0,d=null,g=new WeakMap,_=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){const h=b.mapping;(h===ei||h===mi||h===Qs||h===js)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=e.get(b)}return b}function p(w){const b=w.background;let h=g.get(w);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(w,h));const M=w.backgroundBlurriness;if(h.texture!==b||h.version!==b.pmremVersion||h.blurriness!==M){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new sm(i)),h.renderTarget=_.fromTexture(b,M,h.renderTarget),h.texture!==b&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),b.addEventListener("dispose",h.onTextureDispose),h.texture=b),h.version=b.pmremVersion,h.blurriness=M}return h.renderTarget.texture}function f(w){let b=!1;const h=y(w);h===null?A(a,o):h&&h.isColor&&(A(h,1),b=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,b){const h=y(b);h&&h.isCubeTexture?(c===void 0&&(c=new Ft(new kn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:zi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(b.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lu),c.material.toneMapped=Je.getTransfer(h.colorSpace)!==st,(u!==h||m!==h.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,m=h.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new Ft(new ms(2,2),new _i({name:"BackgroundMaterial",uniforms:zi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Je.getTransfer(h.colorSpace)!==st,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||m!==h.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,m=h.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,b){w.getRGB(Xs,tu(i)),t.buffers.color.setClear(Xs.r,Xs.g,Xs.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:f,addToRenderList:S,dispose:E}}function lm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(U,F,D,H,G){let J=!1;const z=m(U,H,D,F);r!==z&&(r=z,c(r.object)),J=g(U,H,D,G),J&&_(U,H,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,E(U,F,D,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function m(U,F,D,H){const G=H.wireframe===!0;let J=n[F.id];J===void 0&&(J={},n[F.id]=J);const z=U.isInstancedMesh===!0?U.id:0;let Q=J[z];Q===void 0&&(Q={},J[z]=Q);let W=Q[D.id];W===void 0&&(W={},Q[D.id]=W);let j=W[G];return j===void 0&&(j=d(l()),W[G]=j),j}function d(U){const F=[],D=[],H=[];for(let G=0;G<t;G++)F[G]=0,D[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:H,object:U,attributes:{},index:null}}function g(U,F,D,H){const G=r.attributes,J=F.attributes;let z=0;const Q=D.getAttributes();for(const W in Q)if(Q[W].location>=0){const Se=G[W];let Me=J[W];if(Me===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor)),Se===void 0||Se.attribute!==Me||Me&&Se.data!==Me.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function _(U,F,D,H){const G={},J=F.attributes;let z=0;const Q=D.getAttributes();for(const W in Q)if(Q[W].location>=0){let Se=J[W];Se===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor));const Me={};Me.attribute=Se,Se&&Se.data&&(Me.data=Se.data),G[W]=Me,z++}r.attributes=G,r.attributesNum=z,r.index=H}function y(){const U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function p(U){f(U,0)}function f(U,F){const D=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;D[U]=1,H[U]===0&&(i.enableVertexAttribArray(U),H[U]=1),G[U]!==F&&(i.vertexAttribDivisor(U,F),G[U]=F)}function S(){const U=r.newAttributes,F=r.enabledAttributes;for(let D=0,H=F.length;D<H;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function A(U,F,D,H,G,J,z){z===!0?i.vertexAttribIPointer(U,F,D,G,J):i.vertexAttribPointer(U,F,D,H,G,J)}function E(U,F,D,H){y();const G=H.attributes,J=D.getAttributes(),z=F.defaultAttributeValues;for(const Q in J){const W=J[Q];if(W.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const Se=j.normalized,Me=j.itemSize,qe=e.get(j);if(qe===void 0)continue;const K=qe.buffer,_e=qe.type,be=qe.bytesPerElement,Le=_e===i.INT||_e===i.UNSIGNED_INT||j.gpuType===ao;if(j.isInterleavedBufferAttribute){const ve=j.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,xt=j.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)f(W.location+De,ve.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<W.locationSize;De++)p(W.location+De);i.bindBuffer(i.ARRAY_BUFFER,K);for(let De=0;De<W.locationSize;De++)A(W.location+De,Me/W.locationSize,_e,Se,ke*be,(xt+Me/W.locationSize*De)*be,Le)}else{if(j.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)f(W.location+ve,j.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<W.locationSize;ve++)p(W.location+ve);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ve=0;ve<W.locationSize;ve++)A(W.location+ve,Me/W.locationSize,_e,Se,Me*be,Me/W.locationSize*ve*be,Le)}}else if(z!==void 0){const Se=z[Q];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(W.location,Se);break;case 3:i.vertexAttrib3fv(W.location,Se);break;case 4:i.vertexAttrib4fv(W.location,Se);break;default:i.vertexAttrib1fv(W.location,Se)}}}}S()}function w(){L();for(const U in n){const F=n[U];for(const D in F){const H=F[D];for(const G in H){const J=H[G];for(const z in J)u(J[z].object),delete J[z];delete H[G]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const F=n[U.id];for(const D in F){const H=F[D];for(const G in H){const J=H[G];for(const z in J)u(J[z].object),delete J[z];delete H[G]}}delete n[U.id]}function h(U){for(const F in n){const D=n[F];for(const H in D){const G=D[H];if(G[U.id]===void 0)continue;const J=G[U.id];for(const z in J)u(J[z].object),delete J[z];delete G[U.id]}}}function M(U){for(const F in n){const D=n[F],H=U.isInstancedMesh===!0?U.id:0,G=D[H];if(G!==void 0){for(const J in G){const z=G[J];for(const Q in z)u(z[Q].object),delete z[Q];delete G[J]}delete D[H],Object.keys(D).length===0&&delete n[F]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:h,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function cm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==En&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){const M=h===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Qt&&h!==mn&&!M&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:E,maxSamples:w,samples:b}}function dm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Yn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){const g=m.length!==0||d||n!==0||s;return s=d,n=m.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,g){const _=m.clippingPlanes,y=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const S=r?0:n,A=S*4;let E=f.clippingState||null;l.value=E,E=u(_,d,A,g);for(let w=0;w!==A;++w)E[w]=t[w];f.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,d,g,_){const y=m!==null?m.length:0;let p=null;if(y!==0){if(p=l.value,_!==!0||p===null){const f=g+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let A=0,E=g;A!==y;++A,E+=4)a.copy(m[A]).applyMatrix4(S,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}const zl=256,hm=3,fm=20,cu=256,uu=16,pm=3,mm=new N,gm=new $e;class fr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=mm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(gm));const p=new yo(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=_,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zl,Ya(e))}_fromTexture(e,t){e.mapping===ei||e.mapping===mi?this._setSize(e.image.length===0?zl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=hr(e,!1,!1),n=Math.log2(e)-hm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=vm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uu);for(let a=0;a<=n;a++){const o=fr.lodToRoughness(a,n);if(a>n-pm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function _m(){return Gi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vm(){return Gi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xm(){return Gi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){const g=d.mapping;if(g===Qs||g===js)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const y=new bo(_.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const g=d.mapping,_=g===Qs||g===js,y=g===ei||g===mi;if(_||y){let p=t.get(d);const f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new fr(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return _&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new fr(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,g){return g===Qs?d.mapping=ei:g===js&&(d.mapping=mi),d}function l(d){let g=0;const _=6;for(let y=0;y<_;y++)d[y]!==void 0&&g++;return g===_}function c(d){const g=d.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function u(d){const g=d.target;g.removeEventListener("dispose",u);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Mm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(_){const y=_.attributes;for(const p in y)e.update(y[p],i.ARRAY_BUFFER)}function m(_){const y=_.index,p=_.attributes.position;let f=0;if(p===void 0)return;const S=y!==null?y.count:p.count-1,A=p.count>=65535?Yc:$c,E=new A(Math.ceil(S/3)*6,1),w=E.array;if(y!==null){const h=y.array;f=y.version;for(let M=0,L=0;M<S;M+=3){const R=h[M+0],U=h[M+1],F=h[M+2];w[L++]=R,w[L++]=U,w[L++]=U,w[L++]=F,w[L++]=F,w[L++]=R}}else{f=p.version;for(let h=0,M=0;h<S;h+=3){const L=h+0,R=h+1,U=h+2;w[M++]=L,w[M++]=R,w[M++]=R,w[M++]=U,w[M++]=U,w[M++]=L}}E.version=f;const b=r.get(_);b&&e.remove(b),r.set(_,E)}function d(_){const y=r.get(_);if(y){const p=_.index;p!==null&&y.version<p.version&&m(_)}else m(_);return r.get(_)}function g(){for(const _ in s){const y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function bm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function c(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,m*a,g),t.update(d,n,g))}function u(m,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,g);let y=0;for(let p=0;p<g;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Em(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tm(i,e,t){const n=new WeakMap,s=new ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==m){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var g=R;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let E=0;_===!0&&(E=1),y===!0&&(E=2),p===!0&&(E=3);let w=o.attributes.position.count*E,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const h=new Float32Array(w*b*4*m),M=new Xc(h,w,b,m);M.type=mn,M.needsUpdate=!0;const L=E*4;for(let U=0;U<m;U++){const F=f[U],D=S[U],H=A[U],G=w*b*4*U;for(let J=0;J<F.count;J++){const z=J*L;_===!0&&(s.fromBufferAttribute(F,J),h[G+z+0]=s.x,h[G+z+1]=s.y,h[G+z+2]=s.z,h[G+z+3]=0),y===!0&&(s.fromBufferAttribute(D,J),h[G+z+4]=s.x,h[G+z+5]=s.y,h[G+z+6]=s.z,h[G+z+7]=0),p===!0&&(s.fromBufferAttribute(H,J),h[G+z+8]=s.x,h[G+z+9]=s.y,h[G+z+10]=s.z,h[G+z+11]=H.itemSize===4?s.w:1)}}d={count:m,texture:M,size:new ze(w,b)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const y=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Am(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const wm={[Ac]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function Rm(i,e,t,n,s,r){const a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Xt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const m=new dh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ft(u,m),g=new ru(-1,1,1,-1,0,1);let _=null,y=null,p=!1,f,S=null,A=[],E=!1,w=performance.now();this.setSize=function(b,h){a.setSize(b,h),o!==null&&o.setSize(b,h),l!==null&&l.setSize(b,h);for(let M=0;M<A.length;M++){const L=A[M];L.setSize&&L.setSize(b,h)}},this.setEffects=function(b){A=b,E=A.length>0&&A[0].isRenderPass===!0;const h=a.width,M=a.height;A.length>0&&o===null&&(o=new Tn(h,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(h,M,{type:wn,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&A.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ki(h,M),r===!0&&(c.format=In,c.type=Bi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<A.length;R++){const U=A[R];U.setSize&&U.setSize(h,M),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,h){if(p||b.toneMapping===On&&A.length===0)return!1;if(S=h,h!==null){const M=h.width,L=h.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return E===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=On,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=f,p=!0;const h=performance.now(),M=(h-w)/1e3;w=h;let L=a,R=o;for(let U=0;U<A.length;U++){const F=A[U];F.enabled!==!1&&(F.render(b,R,L,M),F.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,m.defines={},Je.getTransfer(_)===st&&(m.defines.SRGB_TRANSFER="");const U=wm[y];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(S),b.render(d,g),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}const du=new Ot,hu=new ki(1,1),fu=new jc(1),pu=new Xc,mu=new zd,gu=new Jc,Hl=[],Gl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function Vi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xr(i,e){let t=Gl[e];t===void 0&&(t=new Int32Array(e),Gl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function Im(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),Tt(t,n)}}function Um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Tt(t,n)}}function Nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Tt(t,n)}}function Fm(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function Sr(i){return i.version===0&&(i.compareFunction=Vc,i.needsUpdate=!0),i}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sr(hu):r=du,t.setTexture2D(e||r,s)}function Xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mu,s)}function qm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sr(fu):r=gu,t.setTextureCube(e||r,s)}function $m(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pu,s)}function Ym(i){switch(i){case 5126:return Cm;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Im;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Hm;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return $m}}function Km(i,e){i.uniform1fv(this.addr,e)}function Zm(i,e){const t=Vi(e,this.size,2);i.uniform2fv(this.addr,t)}function Jm(i,e){const t=Vi(e,this.size,3);i.uniform3fv(this.addr,t)}function Qm(i,e){const t=Vi(e,this.size,4);i.uniform4fv(this.addr,t)}function jm(i,e){const t=Vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e0(i,e){const t=Vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t0(i,e){const t=Vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n0(i,e){i.uniform1iv(this.addr,e)}function i0(i,e){i.uniform2iv(this.addr,e)}function s0(i,e){i.uniform3iv(this.addr,e)}function r0(i,e){i.uniform4iv(this.addr,e)}function a0(i,e){i.uniform1uiv(this.addr,e)}function o0(i,e){i.uniform2uiv(this.addr,e)}function l0(i,e){i.uniform3uiv(this.addr,e)}function c0(i,e){i.uniform4uiv(this.addr,e)}function u0(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sr(hu):a=du;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function d0(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mu,r[a])}function h0(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sr(fu):a=gu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function f0(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pu,r[a])}function p0(i){switch(i){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return Qm;case 35674:return jm;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return f0}}class m0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}}class g0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p0(t.type)}}class _0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function ql(i,e){i.seq.push(e),i.map[e.id]=e}function v0(i,e,t){const n=i.name,s=n.length;for(ta.lastIndex=0;;){const r=ta.exec(n),a=ta.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ql(t,c===void 0?new m0(o,i,e):new g0(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new _0(o),ql(t,m)),t=m}}}class sr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);v0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function $l(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const x0=37297;let S0=0;function M0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Yl=new Be;function y0(i){Je._getMatrix(Yl,Je.workingColorSpace,i);const e=`mat3( ${Yl.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+M0(i.getShaderSource(e),o)}else return r}function b0(i,e){const t=y0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const E0={[Ac]:"Linear",[wc]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Pc]:"Custom"};function T0(i,e){const t=E0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qs=new N;function A0(){Je.getLuminanceCoefficients(qs);const i=qs.x.toFixed(4),e=qs.y.toFixed(4),t=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function R0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ts(i){return i!==""}function Zl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(i){return i.replace(P0,L0)}function L0(i,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ja(t)}const D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(i){return i.replace(D0,I0)}function I0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const U0={[Js]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function N0(i){return U0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const F0={[mi]:"ENVMAP_MODE_REFRACTION"};function O0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const B0={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function k0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B0[i.combine]||"ENVMAP_BLENDING_NONE"}function z0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=N0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=O0(t),m=k0(t),d=w0(t),g=R0(r),_=s.createProgram();let y,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ts).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ts).join(`
`),p.length>0&&(p+=`
`)):(y=[jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),p=[jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Ve.tonemapping_pars_fragment:"",t.toneMapping!==On?T0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,b0("linearToOutputTexel",t.outputColorSpace),A0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),a=Ja(a),a=Zl(a,t),a=Jl(a,t),o=Ja(o),o=Zl(o,t),o=Jl(o,t),a=Ql(a),o=Ql(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=f+y+a,A=f+p+o,E=$l(s,s.VERTEX_SHADER,S),w=$l(s,s.FRAGMENT_SHADER,A);s.attachShader(_,E),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(w)||"",H=U.trim(),G=F.trim(),J=D.trim();let z=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{const W=Kl(s,E,"vertex"),j=Kl(s,w,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+W+`
`+j)}else H!==""?Fe("WebGLProgram: Program Info Log:",H):(G===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:H,vertexShader:{log:G,prefix:y},fragmentShader:{log:J,prefix:p}})}s.deleteShader(E),s.deleteShader(w),h=new sr(s,_),M=C0(s,_)}let h;this.getUniforms=function(){return h===void 0&&b(this),h};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,x0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let H0=0;class G0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new V0(e),t.set(e,n)),n}}class V0{constructor(e){this.id=H0++,this.code=e,this.usedTimes=0}}function W0(i){return i===gi||i===rr||i===ar}function X0(i,e,t,n,s,r){const a=new mo,o=new G0,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function _(h,M,L,R,U,F){const D=R.fog,H=U.geometry,G=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?R.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,z=e.get(h.envMap||G,J),Q=d[h.type];let W=n.precision;h.precision!==null&&(W=n.getMaxPrecision(h.precision),W!==h.precision&&Fe("WebGLProgram.getParameters:",h.precision,"not supported, using",W,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=j!==void 0?j.length:0;let Me=0;H.morphAttributes.position!==void 0&&(Me=1),H.morphAttributes.normal!==void 0&&(Me=2),H.morphAttributes.color!==void 0&&(Me=3);let qe,K,_e,be;if(Q){const me=bn[Q];qe=me.vertexShader,K=me.fragmentShader}else{qe=h.vertexShader,K=h.fragmentShader;const me=o.getVertexShaderStage(h),Ge=o.getFragmentShaderStage(h);o.update(h,me,Ge),_e=me.id,be=Ge.id}const Le=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,De=!!h.map,it=!!h.matcap,ut=!!z,Ye=ut&&z.isPMREMTexture===!0,wt=!!h.aoMap,pt=!!h.lightMap,en=!!h.bumpMap&&h.wireframe===!1,dt=!!h.normalMap,on=!!h.displacementMap,Rt=!!h.emissiveMap,Yt=!!h.metalnessMap,tn=!!h.roughnessMap,nn=h.anisotropy>0,I=h.clearcoat>0,sn=h.diffuseRoughness>0,ht=h.dispersion>0,ft=h.retroreflectivity>0,le=h.iridescence>0,yt=h.sheen>0,Ie=h.transmission>0,Oe=nn&&!!h.anisotropyMap,T=I&&!!h.clearcoatMap,v=I&&!!h.clearcoatNormalMap,O=I&&!!h.clearcoatRoughnessMap,te=sn&&!!h.diffuseRoughnessMap,Z=le&&!!h.iridescenceMap,ae=le&&!!h.iridescenceThicknessMap,ce=yt&&!!h.sheenColorMap,q=yt&&!!h.sheenRoughnessMap,Y=!!h.specularMap,oe=!!h.specularColorMap,ye=!!h.specularIntensityMap,C=Ie&&!!h.transmissionMap,X=Ie&&!!h.thicknessMap,ne=!!h.gradientMap,re=!!h.alphaMap,fe=h.alphaTest>0,pe=!!h.alphaHash,Ue=!!h.extensions;let ie=On;h.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ie=i.toneMapping);const He=Ye?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,we={shaderID:Q,shaderType:h.type,shaderName:h.name,vertexShader:qe,fragmentShader:K,defines:h.defines,customVertexShaderID:_e,customFragmentShaderID:be,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:W,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:De,matcap:it,envMap:ut,envMapMode:ut&&z.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:wt,lightMap:pt,bumpMap:en,normalMap:dt,displacementMap:on,emissiveMap:Rt,normalMapObjectSpace:dt&&h.normalMapType===Sd,normalMapTangentSpace:dt&&h.normalMapType===qa,packedNormalMap:dt&&h.normalMapType===qa&&W0(h.normalMap.format),metalnessMap:Yt,roughnessMap:tn,anisotropy:nn,anisotropyMap:Oe,clearcoat:I,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:sn,diffuseRoughnessMap:te,dispersion:ht,retroreflection:ft,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:ae,sheen:yt,sheenColorMap:ce,sheenRoughnessMap:q,specularMap:Y,specularColorMap:oe,specularIntensityMap:ye,transmission:Ie,transmissionMap:C,thicknessMap:X,gradientMap:ne,opaque:h.transparent===!1&&h.blending===is&&h.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:pe,combine:h.combine,mapUv:De&&g(h.map.channel),aoMapUv:wt&&g(h.aoMap.channel),lightMapUv:pt&&g(h.lightMap.channel),bumpMapUv:en&&g(h.bumpMap.channel),normalMapUv:dt&&g(h.normalMap.channel),displacementMapUv:on&&g(h.displacementMap.channel),emissiveMapUv:Rt&&g(h.emissiveMap.channel),metalnessMapUv:Yt&&g(h.metalnessMap.channel),roughnessMapUv:tn&&g(h.roughnessMap.channel),anisotropyMapUv:Oe&&g(h.anisotropyMap.channel),clearcoatMapUv:T&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(h.sheenRoughnessMap.channel),specularMapUv:Y&&g(h.specularMap.channel),specularColorMapUv:oe&&g(h.specularColorMap.channel),specularIntensityMapUv:ye&&g(h.specularIntensityMap.channel),transmissionMapUv:C&&g(h.transmissionMap.channel),thicknessMapUv:X&&g(h.thicknessMap.channel),alphaMapUv:re&&g(h.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(dt||nn),vertexNormals:!!H.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(De||re),fog:!!D,useFog:h.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||H.attributes.normal===void 0&&dt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&h.map.isVideoTexture===!0&&Je.getTransfer(h.map.colorSpace)===st,decodeVideoTextureEmissive:Rt&&h.emissiveMap.isVideoTexture===!0&&Je.getTransfer(h.emissiveMap.colorSpace)===st,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===pn,flipSided:h.side===$t,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ue&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&h.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function y(h){const M=[];if(h.shaderID?M.push(h.shaderID):(M.push(h.customVertexShaderID),M.push(h.customFragmentShaderID)),h.defines!==void 0)for(const L in h.defines)M.push(L),M.push(h.defines[L]);return h.isRawShaderMaterial===!1&&(p(M,h),f(M,h)),M.push(h.customProgramCacheKey),M.join()}function p(h,M){h.push(M.precision),h.push(M.outputColorSpace),h.push(M.envMapMode),h.push(M.envMapPMREM),h.push(M.envMapMaxLod),h.push(M.envMapSize),h.push(M.mapUv),h.push(M.alphaMapUv),h.push(M.lightMapUv),h.push(M.aoMapUv),h.push(M.bumpMapUv),h.push(M.normalMapUv),h.push(M.displacementMapUv),h.push(M.emissiveMapUv),h.push(M.metalnessMapUv),h.push(M.roughnessMapUv),h.push(M.anisotropyMapUv),h.push(M.clearcoatMapUv),h.push(M.clearcoatNormalMapUv),h.push(M.clearcoatRoughnessMapUv),h.push(M.diffuseRoughnessMapUv),h.push(M.iridescenceMapUv),h.push(M.iridescenceThicknessMapUv),h.push(M.sheenColorMapUv),h.push(M.sheenRoughnessMapUv),h.push(M.specularMapUv),h.push(M.specularColorMapUv),h.push(M.specularIntensityMapUv),h.push(M.transmissionMapUv),h.push(M.thicknessMapUv),h.push(M.combine),h.push(M.fogExp2),h.push(M.sizeAttenuation),h.push(M.morphTargetsCount),h.push(M.numSunLights),h.push(M.numDirLights),h.push(M.numPointLights),h.push(M.numSpotLights),h.push(M.numSpotLightMaps),h.push(M.numHemiLights),h.push(M.numRectAreaLights),h.push(M.numSunLightShadows),h.push(M.numDirLightShadows),h.push(M.numPointLightShadows),h.push(M.numSpotLightShadows),h.push(M.numSpotLightShadowsWithMaps),h.push(M.numLightProbeGrids),h.push(M.shadowMapType),h.push(M.toneMapping),h.push(M.numClippingPlanes),h.push(M.numClipIntersection),h.push(M.depthPacking)}function f(h,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function S(h){const M=d[h.type];let L;if(M){const R=bn[M];L=lh.clone(R.uniforms)}else L=h.uniforms;return L}function A(h,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new z0(i,M,h,s),c.push(L),u.set(M,L)),L}function E(h){if(--h.usedTimes===0){const M=c.indexOf(h);c[M]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function w(h){o.remove(h)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:b}}function q0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,_,y,p,f){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:g,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:f},i[e]=S):(S.id=d.id,S.object=d,S.geometry=g,S.material=_,S.materialVariant=a(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=p,S.group=f),e++,S}function l(d,g,_,y,p,f,S){S.reversedDepth===!0&&(p=-p);const A=o(d,g,_,y,p,f);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(d,g,_,y,p,f){const S=o(d,g,_,y,p,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,g){t.length>1&&t.sort(d||$0),n.length>1&&n.sort(g||ec),s.length>1&&s.sort(g||ec)}function m(){for(let d=e,g=i.length;d<g;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function Y0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new tc,i.set(n,[a])):s>=r.length?(a=new tc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new $e};break;case"SpotLight":t={position:new N,direction:new N,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Z0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let J0=0;function Q0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j0(i){const e=new K0,t=Z0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ot,a=new ot;function o(c){let u=0,m=0,d=0,g=0,_=0,y=0,p=0,f=0,S=0,A=0,E=0,w=0,b=0,h=0,M=0,L=0;c.sort(Q0);for(let U=0,F=c.length;U<F;U++){const D=c[U],H=D.color,G=D.intensity,J=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*G,m+=H.g*G,d+=H.b*G;else if(D.isSunLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=z;const Se=W.getViewportCount();for(let Me=0;Me<Se;Me++)n.sunShadowMatrix[y+Me]=W.getMatrix(Me),n.sunShadowCascade[y+Me]=W._cascadeData[Me];y+=Se,_++}n.sun[g]=Q,g++}else if(D.isDirectionalLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=Q,p++}else if(D.isSpotLight){const Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(H).multiplyScalar(G),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[S]=Q;const W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[S]=W.matrix,D.castShadow){const j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=z,h++}S++}else if(D.isRectAreaLight){const Q=e.get(D);Q.color.copy(H).multiplyScalar(G),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=Q,A++}else if(D.isPointLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=D.shadow.matrix,b++}n.point[f]=Q,f++}else if(D.isHemisphereLight){const Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(G),Q.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[E]=Q,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=d;const R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==E||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==h||R.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=f,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=E,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=h,R.numSpotMaps=M,n.version=J0++)}function l(c,u){let m=0,d=0,g=0,_=0,y=0,p=0;const f=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const E=c[S];if(E.isSunLight){const w=n.sun[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(f),m++}else if(E.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(E.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),_++}else if(E.isRectAreaLight){const w=n.rectArea[y];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(f),g++}else if(E.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function nc(i){const e=new j0(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new nc(i),e.set(s,[o])):r>=a.length?(o=new nc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ig=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],sg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ic=new ot,Ji=new N,na=new N;function rg(i,e,t){let n=new ls;const s=new ze,r=new ze,a=new ct,o=new hh,l=new fh,c={},u=t.maxTextureSize,m={[pi]:$t,[$t]:pi,[pn]:pn},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),g=d.clone();g.defines.HORIZONTAL_PASS=1;const _=new Xt;_.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ft(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let f=this.type;this.render=function(b,h,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Ju&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=f!==this.type;D&&h.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=b.length;H<G;H++){const J=b[H],z=J.shadow;if(z===void 0){Fe("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===es){if(J.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(s.x,s.y,{format:gi,type:wn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new ki(s.x,s.y,mn),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=Hn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt}else J.isPointLight?(z.map=new bo(s.x),z.map.depthTexture=new jc(s.x,An)):(z.map=new Tn(s.x,s.y),z.map.depthTexture=new ki(s.x,s.y,An)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=Hn,this.type===Js?(z.map.depthTexture.compareFunction=W?Gc:Hc,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,M);const Se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Me=0;Me<j;Me++){const qe=z.getCamera(Me);if(J.isPointLight){const K=z.camera,_e=z.matrix,be=J.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),Ji.setFromMatrixPosition(J.matrixWorld),K.position.copy(Ji),na.copy(K.position),na.add(ig[Me]),K.up.copy(sg[Me]),K.lookAt(na),K.updateMatrixWorld(),_e.makeTranslation(-Ji.x,-Ji.y,-Ji.z),ic.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ic,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(z.map),i.clear());const K=z.getViewport(Me);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=z.getFrustum(Me),E(h,M,qe,J,Se,this.type)}z.isPointLightShadow!==!0&&this.type===es&&S(z,M),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,U)};function S(b,h){const M=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Tn(s.x,s.y,{format:gi,type:wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(h,null,M,d,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(h,null,M,g,y,null)}function A(b,h,M,L){let R=null;const U=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){const F=R.uuid,D=h.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let G=H[D];G===void 0&&(G=R.clone(),H[D]=G,h.addEventListener("dispose",w)),R=G}if(R.visible=h.visible,R.wireframe=h.wireframe,L===es?R.side=h.shadowSide!==null?h.shadowSide:h.side:R.side=h.shadowSide!==null?h.shadowSide:m[h.side],R.alphaMap=h.alphaMap,R.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,R.map=h.map,R.clipShadows=h.clipShadows,R.clippingPlanes=h.clippingPlanes,R.clipIntersection=h.clipIntersection,R.displacementMap=h.displacementMap,R.displacementScale=h.displacementScale,R.displacementBias=h.displacementBias,R.wireframeLinewidth=h.wireframeLinewidth,R.linewidth=h.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=M}return R}function E(b,h,M,L,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const H=e.update(b),G=b.material;if(Array.isArray(G)){const J=H.groups;for(let z=0,Q=J.length;z<Q;z++){const W=J[z],j=G[W.materialIndex];if(j&&j.visible){const Se=A(b,j,L,U);b.onBeforeShadow(i,b,h,M,H,Se,W),i.renderBufferDirect(M,null,H,Se,b,W),b.onAfterShadow(i,b,h,M,H,Se,W)}}}else if(G.visible){const J=A(b,G,L,U);b.onBeforeShadow(i,b,h,M,H,J,null),i.renderBufferDirect(M,null,H,J,b,null),b.onAfterShadow(i,b,h,M,H,J,null)}}const D=b.children;for(let H=0,G=D.length;H<G;H++)E(D[H],h,M,L,R,U)}function w(b){b.target.removeEventListener("dispose",w);for(const M in c){const L=c[M],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function ag(i,e){function t(){let C=!1;const X=new ct;let ne=null;const re=new ct(0,0,0,0);return{setMask:function(fe){ne!==fe&&!C&&(i.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){C=fe},setClear:function(fe,pe,Ue,ie,He){He===!0&&(fe*=ie,pe*=ie,Ue*=ie),X.set(fe,pe,Ue,ie),re.equals(X)===!1&&(i.clearColor(fe,pe,Ue,ie),re.copy(X))},reset:function(){C=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,ne=null,re=null,fe=null;return{setReversed:function(pe){if(X!==pe){const Ue=e.get("EXT_clip_control");pe?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),X=pe;const ie=fe;fe=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(pe){pe?ve(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!C&&(i.depthMask(pe),ne=pe)},setFunc:function(pe){if(X&&(pe=Ld[pe]),re!==pe){switch(pe){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=pe}},setLocked:function(pe){C=pe},setClear:function(pe){fe!==pe&&(fe=pe,X&&(pe=1-pe),i.clearDepth(pe))},reset:function(){C=!1,ne=null,re=null,fe=null,X=!1}}}function s(){let C=!1,X=null,ne=null,re=null,fe=null,pe=null,Ue=null,ie=null,He=null;return{setTest:function(we){C||(we?ve(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(we){X!==we&&!C&&(i.stencilMask(we),X=we)},setFunc:function(we,me,Ge){(ne!==we||re!==me||fe!==Ge)&&(i.stencilFunc(we,me,Ge),ne=we,re=me,fe=Ge)},setOp:function(we,me,Ge){(pe!==we||Ue!==me||ie!==Ge)&&(i.stencilOp(we,me,Ge),pe=we,Ue=me,ie=Ge)},setLocked:function(we){C=we},setClear:function(we){He!==we&&(i.clearStencil(we),He=we)},reset:function(){C=!1,X=null,ne=null,re=null,fe=null,pe=null,Ue=null,ie=null,He=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},m={},d={},g=new WeakMap,_=[],y=null,p=!1,f=null,S=null,A=null,E=null,w=null,b=null,h=null,M=new $e(0,0,0),L=0,R=!1,U=null,F=null,D=null,H=null,G=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Q>=2);let j=null,Se={};const Me=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),K=new ct().fromArray(Me),_e=new ct().fromArray(qe);function be(C,X,ne,re){const fe=new Uint8Array(4),pe=i.createTexture();i.bindTexture(C,pe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ne;Ue++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(X+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return pe}const Le={};Le[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(ss),dt(!1),on(Qo),ve(i.CULL_FACE),pt(Ni);function ve(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ke(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function xt(C,X){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===X&&d[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),d[i.DRAW_FRAMEBUFFER]=X,d[i.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(i.bindFramebuffer(C,X),d[C]=X,!0)}function De(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function it(C,X){let ne=_,re=!1;if(C){ne=g.get(X),ne===void 0&&(ne=[],g.set(X,ne));const fe=C.textures;if(ne.length!==fe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ue=fe.length;pe<Ue;pe++)ne[pe]=i.COLOR_ATTACHMENT0+pe;ne.length=fe.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function ut(C){return y!==C?(i.useProgram(C),y=C,!0):!1}const Ye={[Ui]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Ye[td]=i.MIN,Ye[nd]=i.MAX;const wt={[id]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(C,X,ne,re,fe,pe,Ue,ie,He,we){if(C===Ni){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),C!==Qu){if(C!==f||we!==R){if((S!==Ui||w!==Ui)&&(i.blendEquation(i.FUNC_ADD),S=Ui,w=Ui),we)switch(C){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",C);break}else switch(C){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",C);break}A=null,E=null,b=null,h=null,M.set(0,0,0),L=0,f=C,R=we}return}fe=fe||X,pe=pe||ne,Ue=Ue||re,(X!==S||fe!==w)&&(i.blendEquationSeparate(Ye[X],Ye[fe]),S=X,w=fe),(ne!==A||re!==E||pe!==b||Ue!==h)&&(i.blendFuncSeparate(wt[ne],wt[re],wt[pe],wt[Ue]),A=ne,E=re,b=pe,h=Ue),(ie.equals(M)===!1||He!==L)&&(i.blendColor(ie.r,ie.g,ie.b,He),M.copy(ie),L=He),f=C,R=!1}function en(C,X){C.side===pn?ke(i.CULL_FACE):ve(i.CULL_FACE);let ne=C.side===$t;X&&(ne=!ne),dt(ne),C.blending===is&&C.transparent===!1?pt(Ni):pt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const re=C.stencilWrite;o.setTest(re),re&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Yt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function on(C){C!==Ku?(ve(i.CULL_FACE),C!==F&&(C===Qo?i.cullFace(i.BACK):C===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),F=C}function Rt(C){C!==D&&(z&&i.lineWidth(C),D=C)}function Yt(C,X,ne){C?(ve(i.POLYGON_OFFSET_FILL),(H!==X||G!==ne)&&(H=X,G=ne,a.getReversed()&&(X=-X,ne=-ne),i.polygonOffset(X,ne))):ke(i.POLYGON_OFFSET_FILL)}function tn(C){C?ve(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function nn(C){C===void 0&&(C=i.TEXTURE0+J-1),j!==C&&(i.activeTexture(C),j=C)}function I(C,X,ne){ne===void 0&&(j===null?ne=i.TEXTURE0+J-1:ne=j);let re=Se[ne];re===void 0&&(re={type:void 0,texture:void 0},Se[ne]=re),(re.type!==C||re.texture!==X)&&(j!==ne&&(i.activeTexture(ne),j=ne),i.bindTexture(C,X||Le[C]),re.type=C,re.texture=X)}function sn(){const C=Se[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function le(){try{i.texSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function yt(){try{i.texSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function T(){try{i.texStorage2D(...arguments)}catch(C){et("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){et("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function te(){try{i.texImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function Z(C){return m[C]!==void 0?m[C]:i.getParameter(C)}function ae(C,X){m[C]!==X&&(i.pixelStorei(C,X),m[C]=X)}function ce(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function q(C){_e.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),_e.copy(C))}function Y(C,X){let ne=c.get(X);ne===void 0&&(ne=new WeakMap,c.set(X,ne));let re=ne.get(C);re===void 0&&(re=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,re,re),ne.set(C,re))}function oe(C,X,ne){const fe=c.get(X).get(C);l[fe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ne),l[fe]=ne)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},j=null,Se={},d={},l={},g=new WeakMap,_=[],y=null,p=!1,f=null,S=null,A=null,E=null,w=null,b=null,h=null,M=new $e(0,0,0),L=0,R=!1,U=null,F=null,D=null,H=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:ke,bindFramebuffer:xt,getBoundFramebuffer:De,drawBuffers:it,useProgram:ut,setBlending:pt,setMaterial:en,setFlipSided:dt,setCullFace:on,setLineWidth:Rt,setPolygonOffset:Yt,setScissorTest:tn,activeTexture:nn,bindTexture:I,unbindTexture:sn,compressedTexImage2D:ht,compressedTexImage3D:ft,texImage2D:O,texImage3D:te,pixelStorei:ae,getParameter:Z,updateUBOMapping:Y,uniformBlockBinding:oe,texStorage2D:T,texStorage3D:v,texSubImage2D:le,texSubImage3D:yt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Oe,scissor:ce,viewport:q,reset:ye}}function og(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,m=new Set;let d;const g=new WeakMap,_=new Set,y=new FinalizationRegistry(T=>_.delete(T));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,v){return p?new OffscreenCanvas(T,v):cr("canvas")}function S(T,v,O){let te=1;const Z=Oe(T);if((Z.width>O||Z.height>O)&&(te=O/Math.max(Z.width,Z.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ae=Math.floor(te*Z.width),ce=Math.floor(te*Z.height);d===void 0&&(d=f(ae,ce));const q=v?f(ae,ce):d;return q.width=ae,q.height=ce,q.getContext("2d").drawImage(T,0,0,ae,ce),Fe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+ce+")."),q}else return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function A(T){return T.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function E(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,O,te,Z,ae=!1){if(T!==null){if(i[T]!==void 0)return i[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&ce&&(q=ce.R16_EXT),O===i.SHORT&&ce&&(q=ce.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),v===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&ce&&(q=ce.RG16_EXT),O===i.SHORT&&ce&&(q=ce.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&ce&&(q=ce.RGB16_EXT),O===i.SHORT&&ce&&(q=ce.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){const Y=ae?lr:Je.getTransfer(Z);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Y===st?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ce&&(q=ce.RGBA16_EXT),O===i.SHORT&&ce&&(q=ce.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function h(T,v){let O;return T?v===null||v===An||v===Bi?O=i.DEPTH24_STENCIL8:v===mn?O=i.DEPTH32F_STENCIL8:v===rs&&(O=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===An||v===Bi?O=i.DEPTH_COMPONENT24:v===mn?O=i.DEPTH_COMPONENT32F:v===rs&&(O=i.DEPTH_COMPONENT16),O}function M(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==gt&&T.minFilter!==qt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){const v=new WeakRef(T);n.get(T).__ref=v,_.add(v),y.register(T,v,v)}function R(T){const v=n.get(T).__ref;v!==void 0&&(_.delete(v),y.unregister(v))}function U(T){D(T.target)}function F(T){H(T.target)}function D(T){T.removeEventListener("dispose",U),R(T),J(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&m.delete(T)}function H(T){T.removeEventListener("dispose",F),R(T),Q(T)}function G(){for(const T of _){const v=T.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):D(v))}_.clear(),m.clear()}function J(T){const v=n.get(T);if(v.__webglInit===void 0)return;const O=T.source,te=g.get(O);if(te){const Z=te[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&z(T),Object.keys(te).length===0&&g.delete(O)}n.remove(T)}function z(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const O=T.source,te=g.get(O);delete te[v.__cacheKey],a.memory.textures--}function Q(T){const v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();const O=T.depthTexture;if(O&&O.renderTarget===T&&D(O),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let ae=0;ae<v.__webglFramebuffer[Z].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[Z][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const te=T.textures;for(let Z=0,ae=te.length;Z<ae;Z++){const ce=n.get(te[Z]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[Z])}n.remove(T)}let W=0;function j(){W=0}function Se(){return W}function Me(T){W=T}function qe(){const T=W;return T>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function K(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function _e(T,v){const O=n.get(T);if(T.isVideoTexture&&yt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const te=T.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(O,T,v);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function be(T,v){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){pt(O,T,v);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function Le(T,v){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){pt(O,T,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ve(T,v){const O=n.get(T);if(T.version>0&&O.__version!==T.version){en(O,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}const ke={[pa]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},xt={[gt]:i.NEAREST,[wr]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[vd]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},De={[yd]:i.NEVER,[Vc]:i.ALWAYS,[bd]:i.LESS,[Hc]:i.LEQUAL,[Ed]:i.EQUAL,[Gc]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function it(T,v){let O=v.magFilter,te=v.minFilter;if(v.type===mn&&v.format!==Hn&&v.format!==In&&e.has("OES_texture_float_linear")===!1&&((O!==gt||te!==gt&&te!==wr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=gt,te=te!==gt&&te!==qt&&v.mipmaps.length>0?wr:gt),i.texParameteri(T,i.TEXTURE_WRAP_S,ke[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ke[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ke[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,xt[O]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,xt[te]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,De[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===gt||v.minFilter!==nl&&v.minFilter!==Oi||v.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ut(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),L(v));const te=v.source;let Z=g.get(te);Z===void 0&&(Z={},g.set(te,Z));const ae=K(v);if(ae!==T.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[ae].usedTimes++;const ce=Z[T.__cacheKey];ce!==void 0&&(Z[T.__cacheKey].usedTimes--,ce.usedTimes===0&&z(v)),T.__cacheKey=ae,T.__webglTexture=Z[ae].texture}return O}function Ye(T,v,O){return Math.floor(Math.floor(T/O)/v)}function wt(T,v,O,te){const ae=T.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,te,v.data);else{ae.sort((ye,C)=>ye.start-C.start);let ce=0;for(let ye=1;ye<ae.length;ye++){const C=ae[ce],X=ae[ye],ne=C.start+C.count,re=Ye(X.start,v.width,4),fe=Ye(C.start,v.width,4);X.start<=ne+1&&re===fe&&Ye(X.start+X.count-1,v.width,4)===re?C.count=Math.max(C.count,X.start+X.count-C.start):(++ce,ae[ce]=X)}ae.length=ce+1;const q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ye=0,C=ae.length;ye<C;ye++){const X=ae[ye],ne=Math.floor(X.start/4),re=Math.ceil(X.count/4),fe=ne%v.width,pe=Math.floor(ne/v.width),Ue=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,fe,pe,Ue,ie,O,te,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function pt(T,v,O){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);const Z=ut(T,v),ae=v.source;t.bindTexture(te,T.__webglTexture,i.TEXTURE0+O);const ce=n.get(ae);if(ae.version!==ce.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ie=Je.getPrimaries(Je.workingColorSpace),He=v.colorSpace===Zn?null:Je.getPrimaries(v.colorSpace),we=v.colorSpace===Zn||ie===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=S(v.image,!1,s.maxTextureSize);Y=Ie(v,Y);const oe=r.convert(v.format,v.colorSpace),ye=r.convert(v.type);let C=b(v.internalFormat,oe,ye,v.normalized,v.colorSpace,v.isVideoTexture);it(te,v);let X;const ne=v.mipmaps,re=v.isVideoTexture!==!0,fe=ce.__version===void 0||Z===!0,pe=ae.dataReady,Ue=M(v,Y);if(v.isDepthTexture)C=h(v.format===In,v.type),fe&&(re?t.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,oe,ye,null));else if(v.isDataTexture)if(ne.length>0){re&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,C,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)X=ne[ie],re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,oe,ye,X.data):t.texImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,oe,ye,X.data);v.generateMipmaps=!1}else re?(fe&&t.texStorage2D(i.TEXTURE_2D,Ue,C,Y.width,Y.height),pe&&wt(v,Y,oe,ye)):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,oe,ye,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,C,ne[0].width,ne[0].height,Y.depth);for(let ie=0,He=ne.length;ie<He;ie++)if(X=ne[ie],v.format!==En)if(oe!==null)if(re){if(pe)if(v.layerUpdates.size>0){const we=Fl(X.width,X.height,v.format,v.type);for(const me of v.layerUpdates){const Ge=X.data.subarray(me*we/X.data.BYTES_PER_ELEMENT,(me+1)*we/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,me,X.width,X.height,1,oe,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,oe,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,C,X.width,X.height,Y.depth,0,X.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,Y.depth,oe,ye,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,C,X.width,X.height,Y.depth,0,oe,ye,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,C,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)X=ne[ie],v.format!==En?oe!==null?re?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,X.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,oe,ye,X.data):t.texImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,oe,ye,X.data)}else if(v.isDataArrayTexture)if(re){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,C,Y.width,Y.height,Y.depth),pe)if(v.layerUpdates.size>0){const ie=Fl(Y.width,Y.height,v.format,v.type);for(const He of v.layerUpdates){const we=Y.data.subarray(He*ie/Y.data.BYTES_PER_ELEMENT,(He+1)*ie/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Y.width,Y.height,1,oe,ye,we)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,ye,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,oe,ye,Y.data);else if(v.isData3DTexture)re?(fe&&t.texStorage3D(i.TEXTURE_3D,Ue,C,Y.width,Y.height,Y.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,ye,Y.data)):t.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,oe,ye,Y.data);else if(v.isFramebufferTexture){if(fe)if(re)t.texStorage2D(i.TEXTURE_2D,Ue,C,Y.width,Y.height);else{let ie=Y.width,He=Y.height;for(let we=0;we<Ue;we++)t.texImage2D(i.TEXTURE_2D,we,C,ie,He,0,oe,ye,null),ie>>=1,He>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ie){ie.appendChild(Y),m.add(v),ie.onpaint=Ge=>{const St=Ge.changedElements;for(const ln of m)St.includes(ln.image)&&(ln.needsUpdate=!0)},ie.requestPaint();return}let He;try{He=ie.getElementImageDefaultSize(Y)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ie.requestPaint();return}const we=Math.ceil(He.width),me=Math.ceil(He.height);if(we===0||me===0)return;(fe||T.__width!==we||T.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,me,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=we,T.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:we,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&fe){const ie=Oe(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ue,C,ie.width,ie.height)}for(let ie=0,He=ne.length;ie<He;ie++)X=ne[ie],re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,ye,X):t.texImage2D(i.TEXTURE_2D,ie,C,oe,ye,X);v.generateMipmaps=!1}else if(re){if(fe){const ie=Oe(Y);t.texStorage2D(i.TEXTURE_2D,Ue,C,ie.width,ie.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ye,Y)}else t.texImage2D(i.TEXTURE_2D,0,C,oe,ye,Y);A(v)&&v.mipmapsAutoUpdate===!0&&E(te),ce.__version=ae.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function en(T,v,O){if(v.image.length!==6)return;const te=ut(T,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const ae=n.get(Z);if(Z.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+O);const ce=Je.getPrimaries(Je.workingColorSpace),q=v.colorSpace===Zn?null:Je.getPrimaries(v.colorSpace),Y=v.colorSpace===Zn||ce===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const oe=v.isCompressedTexture||v.image[0].isCompressedTexture,ye=v.image[0]&&v.image[0].isDataTexture,C=[];for(let me=0;me<6;me++)!oe&&!ye?C[me]=S(v.image[me],!0,s.maxCubemapSize):C[me]=ye?v.image[me].image:v.image[me],C[me]=Ie(v,C[me]);const X=C[0],ne=r.convert(v.format,v.colorSpace),re=r.convert(v.type);let fe=b(v.internalFormat,ne,re,v.normalized,v.colorSpace);const pe=v.isVideoTexture!==!0,Ue=ae.__version===void 0||te===!0,ie=Z.dataReady;let He=M(v,X);it(i.TEXTURE_CUBE_MAP,v);let we;if(v.isDepthTexture){if(fe=h(v.format===In,v.type),Ue)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,X.width,X.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,X.width,X.height,0,ne,re,null)}else if(oe){pe&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,X.width,X.height);for(let me=0;me<6;me++){we=C[me].mipmaps;for(let Ge=0;Ge<we.length;Ge++){const St=we[Ge];v.format!==En?ne!==null?pe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,0,0,St.width,St.height,ne,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,fe,St.width,St.height,0,St.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,0,0,St.width,St.height,ne,re,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge,fe,St.width,St.height,0,ne,re,St.data)}}}else{if(we=v.mipmaps,pe&&Ue){we.length>0&&He++;const me=Oe(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,me.width,me.height)}for(let me=0;me<6;me++)if(ye){pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,C[me].width,C[me].height,ne,re,C[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,C[me].width,C[me].height,0,ne,re,C[me].data);for(let Ge=0;Ge<we.length;Ge++){const ln=we[Ge].image[me].image;pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,0,0,ln.width,ln.height,ne,re,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,fe,ln.width,ln.height,0,ne,re,ln.data)}}else{pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,re,C[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,fe,ne,re,C[me]);for(let Ge=0;Ge<we.length;Ge++){const St=we[Ge];pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,0,0,ne,re,St.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ge+1,fe,ne,re,St.image[me])}}}A(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function dt(T,v,O,te,Z,ae){const ce=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=b(O.internalFormat,ce,q,O.normalized,O.colorSpace),oe=n.get(v),ye=n.get(O);if(ye.__renderTarget=v,!oe.__hasExternalTextures){const C=Math.max(1,v.width>>ae),X=Math.max(1,v.height>>ae);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,Y,C,X,v.depth,0,ce,q,null):t.texImage2D(Z,ae,Y,C,X,0,ce,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Z,ye.__webglTexture,0,ft(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Z,ye.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(T,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const te=v.depthTexture,Z=te&&te.isDepthTexture?te.type:null,ae=h(v.stencilBuffer,Z),ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(v),ae,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,T)}else{const te=v.textures;for(let Z=0;Z<te.length;Z++){const ae=te[Z],ce=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),Y=b(ae.internalFormat,ce,q,ae.normalized,ae.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(v),Y,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(T,v,O){const te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(v.depthTexture);Z.__renderTarget=v;const ae=te?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),te?ve(v.depthTexture,0):_e(v.depthTexture,0);const ce=Z.__webglTexture,q=ft(v),Y=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,oe=v.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Hn)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Y,ce,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Y,ce,0);else if(v.depthTexture.format===In)le(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Y,ce,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Y,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(T){const v=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const te=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",Z)};te.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=te}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)Rt(v.__webglFramebuffer[te],T,te);else T.texture.mipmaps.length>0?Rt(v.__webglFramebuffer[0],T,0):Rt(v.__webglFramebuffer,T,0);else if(O){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),on(v.__webglDepthbuffer[te],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ae)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),on(v.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(T,v,O){const te=n.get(T);v!==void 0&&dt(te.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Yt(T)}function nn(T){const v=T.texture,O=n.get(T),te=n.get(v);T.addEventListener("dispose",F),L(T);const Z=T.textures,ae=T.isWebGLCubeRenderTarget===!0,ce=Z.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),ae){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ce)for(let q=0,Y=Z.length;q<Y;q++){const oe=n.get(Z[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&le(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<Z.length;q++){const Y=Z[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const oe=r.convert(Y.format,Y.colorSpace),ye=r.convert(Y.type),C=b(Y.internalFormat,oe,ye,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),X=ft(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),on(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)dt(O.__webglFramebuffer[q][Y],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else dt(O.__webglFramebuffer[q],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);A(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let q=0,Y=Z.length;q<Y;q++){const oe=Z[q],ye=n.get(oe);let C=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,ye.__webglTexture),it(C,oe),dt(O.__webglFramebuffer,T,oe,i.COLOR_ATTACHMENT0+q,C,0),A(oe)&&E(C)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,te.__webglTexture),it(q,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)dt(O.__webglFramebuffer[Y],T,v,i.COLOR_ATTACHMENT0,q,Y);else dt(O.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,q,0);A(v)?E(q):v.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Yt(T)}function I(T){const v=T.textures;for(let O=0,te=v.length;O<te;O++){const Z=v[O];if(A(Z)&&Z.mipmapsAutoUpdate===!0){const ae=w(T),ce=n.get(Z).__webglTexture;t.bindTexture(ae,ce),E(ae),t.unbindTexture()}}}const sn=[];function ht(T){if(T.samples>0){if(le(T)===!1){const v=T.textures,O=T.width,te=T.height;let Z=i.COLOR_BUFFER_BIT;const ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),q=v.length>1;if(q)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,O,te,0,0,O,te,Z,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+oe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&sn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ft(T){return Math.min(s.maxSamples,T.samples)}function le(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function yt(T){const v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function Ie(T,v){const O=T.colorSpace,te=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==or&&O!==Zn&&(Je.getTransfer(O)===st?(te!==En||Z!==Qt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",O)),v}function Oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=j,this.getTextureUnits=Se,this.setTextureUnits=Me,this.setTexture2D=_e,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=le,this.dispose=G}function lg(i,e){function t(n,s=Zn){let r;const a=Je.getTransfer(s);if(n===Qt)return i.UNSIGNED_BYTE;if(n===oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===kc)return i.RGB;if(n===En)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===co)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===va||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ma||n===ya||n===ba||n===Ea||n===rr||n===Ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===Ma)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ba)return r.COMPRESSED_R11_EAC;if(n===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rr)return r.COMPRESSED_RG11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Aa||n===wa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===Ha||n===Ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Wa||n===ar||n===Xa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _i({vertexShader:cg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends xi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,d=null,g=null,_=null;const y=typeof XRWebGLBinding<"u",p=new dg,f={},S=t.getContextAttributes();let A=null,E=null;const w=[],b=[],h=new ze;let M=null,L=null;const R=new an;R.viewport=new ct;const U=new an;U.viewport=new ct;const F=[R,U],D=new vh;let H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _e=w[K];return _e===void 0&&(_e=new Br,w[K]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(K){let _e=w[K];return _e===void 0&&(_e=new Br,w[K]=_e),_e.getGripSpace()},this.getHand=function(K){let _e=w[K];return _e===void 0&&(_e=new Br,w[K]=_e),_e.getHandSpace()};function J(K){const _e=b.indexOf(K.inputSource);if(_e===-1)return;const be=w[_e];be!==void 0&&(be.update(K.inputSource,K.frame,c||a),be.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<w.length;K++){const _e=b[K];_e!==null&&(b[K]=null,w[K].disconnect(_e))}H=null,G=null,p.reset();for(const K in f)delete f[K];if(e.setRenderTarget(A),g=null,d=null,m=null,s=null,E=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(h.width,h.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(h),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?In:Hn,Le=S.stencil?Bi:An);const ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Tn(d.textureWidth,d.textureHeight,{format:En,type:Qt,depthTexture:new ki(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Tn(g.framebufferWidth,g.framebufferHeight,{format:En,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(K){for(let _e=0;_e<K.removed.length;_e++){const be=K.removed[_e],Le=b.indexOf(be);Le>=0&&(b[Le]=null,w[Le].disconnect(be))}for(let _e=0;_e<K.added.length;_e++){const be=K.added[_e];let Le=b.indexOf(be);if(Le===-1){for(let ke=0;ke<w.length;ke++)if(ke>=b.length){b.push(be),Le=ke;break}else if(b[ke]===null){b[ke]=be,Le=ke;break}if(Le===-1)break}const ve=w[Le];ve&&ve.connect(be)}}function W(K,_e){_e===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_e.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _e=K.near,be=K.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(be=p.depthFar)),D.near=U.near=R.near=_e,D.far=U.far=R.far=be,(H!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,G=D.far),D.layers.mask=K.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Le=K.parent,ve=D.cameras;W(D,Le);for(let ke=0;ke<ve.length;ke++)W(ve[ke],Le);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),j(K,D,Le)};function j(K,_e,be){be===null?K.matrix.copy(_e.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(_e.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_e.projectionMatrix),K.projectionMatrixInverse.copy(_e.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$a*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(K){return f[K]};let Se=null;function Me(K,_e){if(u=_e.getViewerPose(c||a),_=_e,u!==null){const be=u.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Le=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let De=0;De<be.length;De++){const it=be[De];let ut=null;if(g!==null)ut=g.getViewport(it);else{const wt=m.getViewSubImage(d,it);ut=wt.viewport,De===0&&(e.setRenderTargetTextures(E,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(E))}let Ye=F[De];Ye===void 0&&(Ye=new an,Ye.layers.enable(De),Ye.viewport=new ct,F[De]=Ye),Ye.matrix.fromArray(it.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(it.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ut.x,ut.y,ut.width,ut.height),De===0&&(D.matrix.copy(Ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(Ye)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();const De=m.getDepthInformation(be[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let De=0;De<be.length;De++){const it=be[De].camera;if(it){let ut=f[it];ut||(ut=new eu,f[it]=ut);const Ye=m.getCameraImage(it);ut.sourceTexture=Ye}}}}for(let be=0;be<w.length;be++){const Le=b[be],ve=w[be];Le!==null&&ve!==void 0&&ve.update(Le,_e,c||a)}Se&&Se(K,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),_=null}const qe=new au;qe.setAnimationLoop(Me),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}}const fg=new ot,_u=new Be;_u.set(-1,0,0,0,1,0,0,0,1);function pg(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,tu(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,A,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&g(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,S,A):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$t&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$t&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const S=e.get(f),A=S.envMap,E=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_u),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,A){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=A*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){const S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mg(i,e,t,n){let s={},r={};function a(S,A){const E=A.program;n.uniformBlockBinding(S,E,s[S.id])}function o(S,A){let E=s[S.id];E===void 0&&(_(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",p));const w=A.program;n.updateUBOMapping(S,w);const b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){const A=i.createBuffer(),E=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){const A=s[S.id],E=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,h=E.length;b<h;b++){const M=E[b];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)u(M[L],b,L,w);else u(M,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,A,E,w){if(d(S,A,E,w)===!0){const b=S.__offset,h=S.value;if(Array.isArray(h)){let M=0;for(let L=0;L<h.length;L++){const R=h[L],U=y(R,!0);m(R,S.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function m(S,A,E){typeof S=="number"||typeof S=="boolean"?A[E]=S:S.isMatrix3?(A[E]=S.elements[0],A[E+1]=S.elements[1],A[E+2]=S.elements[2],A[E+3]=0,A[E+4]=S.elements[3],A[E+5]=S.elements[4],A[E+6]=S.elements[5],A[E+7]=0,A[E+8]=S.elements[6],A[E+9]=S.elements[7],A[E+10]=S.elements[8],A[E+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-E),E):S.toArray(A,E)}function d(S,A,E,w){const b=S.value,h=A+"_"+E;if(Array.isArray(b)){w[h]===void 0&&(w[h]=[]);const M=w[h];let L=!1;for(let R=0;R<b.length;R++)g(b[R],M,R)===!0&&(L=!0);return L}return g(b,w,h)}function g(S,A,E){if(A[E]===void 0)return typeof S=="number"||typeof S=="boolean"?A[E]=S:ArrayBuffer.isView(S)?A[E]=S.slice():A[E]=S.clone(),!0;{const w=A[E];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let E=0;const w=16;for(let h=0,M=A.length;h<M;h++){const L=Array.isArray(A[h])?A[h]:[A[h]];for(let R=0,U=L.length;R<U;R++){const F=L[R],D=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(A[h])||Array.isArray(F.value);let G=E;for(let z=0,Q=D.length;z<Q;z++){const W=D[z],j=y(W,H),Se=E%w,Me=Se%j.boundary,qe=Se+Me;E+=Me,qe!==0&&w-qe<j.storage&&(E+=w-qe),z===0&&(G=E),E+=j.storage}const J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((E-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}const b=E%w;return b>0&&(E+=w-b),S.__size=E,S.__cache={},this}function y(S,A){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(S){const A=S.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}const gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function _g(){return Mn===null&&(Mn=new ih(gg,16,16,gi,wn),Mn.name="DFG_LUT",Mn.minFilter=qt,Mn.magFilter=qt,Mn.wrapS=Un,Mn.wrapT=Un,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class vg{constructor(e={}){const{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Qt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const y=g,p=new Set([ho,uo,co]),f=new Set([Qt,An,rs,Bi,oo,lo]),S=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,b=null;const h=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,F=null,D=null,H=null,G=null;this._outputColorSpace=Gt;let J=0,z=0,Q=null,W=-1,j=null;const Se=new ct,Me=new ct;let qe=null;const K=new $e(0);let _e=0,be=t.width,Le=t.height,ve=1,ke=null,xt=null;const De=new ct(0,0,be,Le),it=new ct(0,0,be,Le);let ut=!1;const Ye=new ls,wt=new _o;let pt=!1,en=!1;const dt=new ot,on=new N,Rt=new ct,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function nn(){return Q===null?ve:1}let I=n;function sn(x,P){return t.getContext(x,P)}let ht,ft,le,yt,Ie,Oe,T,v,O,te,Z,ae,ce,q,Y,oe,ye,C,X,ne,re,fe,pe;try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ro}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",me,!1),I===null){const P="webgl2";if(I=sn(P,x),I===null)throw sn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(x){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),et("WebGLRenderer: "+x.message),x}function Ue(){ht=new Mm(I),ht.init(),re=new lg(I,ht),ft=new um(I,ht,e,re),le=new ag(I,ht),ft.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=I.createFramebuffer(),H=I.createFramebuffer(),G=I.createFramebuffer(),yt=new Em(I),Ie=new q0,Oe=new og(I,ht,le,Ie,ft,re,yt),T=new Sm(R),v=new Mh(I),fe=new lm(I,v),O=new ym(I,v,yt,fe),te=new Am(I,O,v,fe,yt),C=new Tm(I,ft,Oe),Y=new dm(Ie),Z=new X0(R,T,ht,ft,fe,Y),ae=new pg(R,Ie),ce=new Y0,q=new eg(ht),ye=new om(R,T,le,te,_,l),oe=new rg(R,te,ft),pe=new mg(I,yt,ft,le),X=new cm(I,ht,yt),ne=new bm(I,ht,yt),yt.programs=Z.programs,R.capabilities=ft,R.extensions=ht,R.properties=Ie,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=yt}y!==Qt&&(L=new Rm(y,t.width,t.height,o,s,r));const ie=new hg(R,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const x=ht.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=ht.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(x){x===void 0||x===ve||(ve=x,this.setSize(be,Le,!1))},this.getSize=function(x){return x.set(be,Le)},this.setSize=function(x,P,V=!0){if(ie.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=x,Le=P,t.width=Math.floor(x*ve),t.height=Math.floor(P*ve),V===!0&&(t.style.width=x+"px",t.style.height=P+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(be*ve,Le*ve).floor()},this.setDrawingBufferSize=function(x,P,V){be=x,Le=P,ve=V,t.width=Math.floor(x*V),t.height=Math.floor(P*V),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(y===Qt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Se)},this.getViewport=function(x){return x.copy(De)},this.setViewport=function(x,P,V,B){x.isVector4?De.set(x.x,x.y,x.z,x.w):De.set(x,P,V,B),le.viewport(Se.copy(De).multiplyScalar(nn()).round())},this.getScissor=function(x){return x.copy(it)},this.setScissor=function(x,P,V,B){x.isVector4?it.set(x.x,x.y,x.z,x.w):it.set(x,P,V,B),le.scissor(Me.copy(it).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(x){le.setScissorTest(ut=x)},this.setOpaqueSort=function(x){ke=x},this.setTransparentSort=function(x){xt=x},this.getClearColor=function(x){return x.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,V=!0){let B=0;if(x){let k=!1;if(Q!==null){const ue=Q.texture.format;k=p.has(ue)}if(k){const ue=Q.texture.type,Ee=f.has(ue),de=ye.getClearColor(),xe=ye.getClearAlpha(),Re=de.r,Ne=de.g,Ke=de.b;Ee?(S[0]=Re,S[1]=Ne,S[2]=Ke,S[3]=xe,I.clearBufferuiv(I.COLOR,0,S)):(A[0]=Re,A[1]=Ne,A[2]=Ke,A[3]=xe,I.clearBufferiv(I.COLOR,0,A))}else B|=I.COLOR_BUFFER_BIT}P&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),F=x},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),ye.dispose(),ce.dispose(),q.dispose(),Oe.dispose(),Ie.dispose(),T.dispose(),te.dispose(),O.dispose(),fe.dispose(),pe.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Do),ie.removeEventListener("sessionend",Io),ni.stop()};function He(x){x.preventDefault(),rl("WebGLRenderer: Context Lost."),U=!0}function we(){rl("WebGLRenderer: Context Restored."),U=!1;const x=yt.autoReset,P=oe.enabled,V=oe.autoUpdate,B=oe.needsUpdate,k=oe.type;Ue(),yt.autoReset=x,oe.enabled=P,oe.autoUpdate=V,oe.needsUpdate=B,oe.type=k}function me(x){et("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ge(x){const P=x.target;P.removeEventListener("dispose",Ge),St(P)}function St(x){ln(x),Ie.remove(x)}function ln(x){const P=Ie.get(x).programs;P!==void 0&&(P.forEach(function(V){Z.releaseProgram(V)}),(x.isShaderMaterial||x.isNodeMaterial)&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,V,B,k,ue){P===null&&(P=Yt);const Ee=k.isMesh&&k.matrixWorld.determinantAffine()<0,de=Lu(x,P,V,B,k);le.setMaterial(B,Ee);let xe=V.index,Re=1;if(B.wireframe===!0){if(xe=O.getWireframeAttribute(V),xe===void 0)return;Re=2}const Ne=V.drawRange,Ke=V.attributes.position;let Ae=Ne.start*Re,We=(Ne.start+Ne.count)*Re;ue!==null&&(Ae=Math.max(Ae,ue.start*Re),We=Math.min(We,(ue.start+ue.count)*Re)),xe!==null?(Ae=Math.max(Ae,0),We=Math.min(We,xe.count)):Ke!=null&&(Ae=Math.max(Ae,0),We=Math.min(We,Ke.count));const mt=We-Ae;if(mt<0||mt===1/0)return;fe.setup(k,B,de,V,xe);let at,rt=X;if(xe!==null&&(at=v.get(xe),rt=ne,rt.setIndex(at)),k.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*nn()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(k.isLine){let Dt=B.linewidth;Dt===void 0&&(Dt=1),le.setLineWidth(Dt*nn()),k.isLineSegments?rt.setMode(I.LINES):k.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else k.isPoints?rt.setMode(I.POINTS):k.isSprite&&rt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Dt=k._multiDrawStarts,Te=k._multiDrawCounts,Bt=k._multiDrawCount,tt=xe?v.get(xe).bytesPerElement:1,ii=Ie.get(B).currentProgram.getUniforms();for(let It=0;It<Bt;It++)ii.setValue(I,"_gl_DrawID",It),rt.render(Dt[It]/tt,Te[It])}else if(k.isInstancedMesh)rt.renderInstances(Ae,mt,k.count);else if(V.isInstancedBufferGeometry){const Dt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Te=Math.min(V.instanceCount,Dt);rt.renderInstances(Ae,mt,Te)}else rt.render(Ae,mt)};function Lo(x,P,V,B){F!==null&&x.isNodeMaterial&&F.setObject(B,x),pt===!0&&Y.setState(x,V,!1),x.transparent===!0&&x.side===pn&&x.forceSinglePass===!1?(x.side=$t,x.needsUpdate=!0,Wi(x,P,B),x.side=pi,x.needsUpdate=!0,Wi(x,P,B),x.side=pn):Wi(x,P,B)}this.compile=function(x,P,V=null){V===null&&(V=x),F!==null&&F.renderStart(x,P,V),b=q.get(V),b.init(P),M.push(b),V.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),x!==V&&x.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),en=this.localClippingEnabled,pt=Y.init(this.clippingPlanes,en),pt===!0&&Y.setGlobalState(this.clippingPlanes,P),F!==null&&oe.render(b.state.shadowsArray,V,P);const B=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let Ee=0;Ee<ue.length;Ee++){const de=ue[Ee];Lo(de,V,P,k),B.add(de)}else Lo(ue,V,P,k),B.add(ue)}),b=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(x,P,V=null){const B=this.compile(x,P,V);return new Promise(k=>{function ue(){if(B.forEach(function(Ee){const xe=Ie.get(Ee).currentProgram;(xe===void 0||xe.isReady())&&B.delete(Ee)}),B.size===0){k(x);return}setTimeout(ue,10)}ht.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let br=null;function Cu(x){br&&br(x)}function Do(){ni.stop()}function Io(){ni.start()}const ni=new au;ni.setAnimationLoop(Cu),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(x){br=x,ie.setAnimationLoop(x),x===null?ni.stop():ni.start()},ie.addEventListener("sessionstart",Do),ie.addEventListener("sessionend",Io),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(x,P);const V=ie.enabled===!0&&ie.isPresenting===!0,B=L!==null&&(Q===null||V)&&L.begin(R,Q);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,P,Q),b=q.get(x,M.length),b.init(P),b.state.textureUnits=Oe.getTextureUnits(),M.push(b),dt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?wt.setFromArrayCamera(P):Ye.setFromProjectionMatrix(dt,gn,P.reversedDepth),en=this.localClippingEnabled,pt=Y.init(this.clippingPlanes,en),w=ce.get(x,h.length),w.init(),h.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&Er(Ee,P,-1/0,R.sortObjects)}Er(x,P,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(ke,xt),tn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,tn&&ye.addToRenderList(w,x),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Y.beginShadows();const k=b.state.shadowsArray;if(oe.render(k,x,P),pt===!0&&Y.endShadows(),(B&&L.hasRenderPass())===!1){const Ee=w.opaque,de=w.transmissive;if(b.setupLights(),P.isArrayCamera){const xe=P.cameras;if(de.length>0)for(let Re=0,Ne=xe.length;Re<Ne;Re++){const Ke=xe[Re];No(Ee,de,x,Ke)}tn&&ye.render(x);for(let Re=0,Ne=xe.length;Re<Ne;Re++){const Ke=xe[Re];Uo(w,x,Ke,Ke.viewport)}}else de.length>0&&No(Ee,de,x,P),tn&&ye.render(x),Uo(w,x,P)}Q!==null&&z===0&&(Oe.updateMultisampleRenderTarget(Q),Oe.updateRenderTargetMipmap(Q)),B&&L.end(R),x.isScene===!0&&x.onAfterRender(R,x,P),fe.resetDefaultState(),W=-1,j=null,M.pop(),M.length>0?(b=M[M.length-1],Oe.setTextureUnits(b.state.textureUnits),pt===!0&&Y.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,h.pop(),h.length>0?w=h[h.length-1]:w=null,F!==null&&F.renderEnd()};function Er(x,P,V,B){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)b.pushLight(x),x.castShadow&&b.pushShadow(x);else if(x.isSprite){const Ee=P.isArrayCamera?wt:Ye;if(!x.frustumCulled||x.intersectsFrustum(Ee)){B&&Rt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(dt);const de=te.update(x),xe=x.material;xe.visible&&w.push(x,de,xe,V,Rt.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){const Ee=P.isArrayCamera?wt:Ye;if(!x.frustumCulled||x.intersectsFrustum(Ee)){const de=te.update(x),xe=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Rt.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Rt.copy(de.boundingSphere.center)),Rt.applyMatrix4(x.matrixWorld).applyMatrix4(dt)),Array.isArray(xe)){const Re=de.groups;for(let Ne=0,Ke=Re.length;Ne<Ke;Ne++){const Ae=Re[Ne],We=xe[Ae.materialIndex];We&&We.visible&&w.push(x,de,We,V,Rt.z,Ae,P)}}else xe.visible&&w.push(x,de,xe,V,Rt.z,null,P)}}}const ue=x.children;for(let Ee=0,de=ue.length;Ee<de;Ee++)Er(ue[Ee],P,V,B)}function Uo(x,P,V,B){const{opaque:k,transmissive:ue,transparent:Ee}=x;b.setupLightsView(V),pt===!0&&Y.setGlobalState(R.clippingPlanes,V),B&&le.viewport(Se.copy(B)),k.length>0&&gs(k,P,V),ue.length>0&&gs(ue,P,V),Ee.length>0&&gs(Ee,P,V),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function No(x,P,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){const Ae=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new Tn(1,1,{generateMipmaps:!0,type:Ae?wn:Qt,minFilter:Oi,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const ue=b.state.transmissionRenderTarget[B.id],Ee=B.viewport||Se;ue.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),xe=R.getActiveCubeFace(),Re=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(K),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),tn&&ye.render(V);const Ne=R.toneMapping;R.toneMapping=On;const Ke=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),pt===!0&&Y.setGlobalState(R.clippingPlanes,B),gs(x,V,B),Oe.updateMultisampleRenderTarget(ue),Oe.updateRenderTargetMipmap(ue),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let We=0,mt=P.length;We<mt;We++){const at=P[We],{object:rt,geometry:Dt,material:Te,group:Bt}=at;if(Te.side===pn&&rt.layers.test(B.layers)){const tt=Te.side;Te.side=$t,Te.needsUpdate=!0,Fo(rt,V,B,Dt,Te,Bt),Te.side=tt,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Oe.updateMultisampleRenderTarget(ue),Oe.updateRenderTargetMipmap(ue))}R.setRenderTarget(de,xe,Re),R.setClearColor(K,_e),Ke!==void 0&&(B.viewport=Ke),R.toneMapping=Ne}function gs(x,P,V){const B=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ue=x.length;k<ue;k++){const Ee=x[k],{object:de,geometry:xe,group:Re}=Ee;let Ne=Ee.material;Ne.allowOverride===!0&&B!==null&&(Ne=B),de.layers.test(V.layers)&&Fo(de,P,V,xe,Ne,Re)}}function Fo(x,P,V,B,k,ue){F!==null&&k.isNodeMaterial&&F.setObject(x,k),x.onBeforeRender(R,P,V,B,k,ue),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(R,P,V,B,x,ue),k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,R.renderBufferDirect(V,P,B,k,x,ue),k.side=pi,k.needsUpdate=!0,R.renderBufferDirect(V,P,B,k,x,ue),k.side=pn):R.renderBufferDirect(V,P,B,k,x,ue),x.onAfterRender(R,P,V,B,k,ue)}function Oo(x){let P=0;for(const V of x)V.texture!==null&&P++;return P}function Wi(x,P,V){P.isScene!==!0&&(P=Yt);const B=Ie.get(x),k=b.state.lights,ue=b.state.shadowsArray,Ee=k.state.version,de=Z.getParameters(x,k.state,ue,P,V,b.state.lightProbeGridArray),xe=Z.getProgramCacheKey(de);let Re=B.programs;B.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;const Ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;B.envMap=T.get(x.envMap||B.environment,Ne),B.envMapRotation=B.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Re===void 0&&(x.addEventListener("dispose",Ge),Re=new Map,B.programs=Re,B.programVariants=new Map);let Ke=Re.get(xe);if(Ke!==void 0){if(B.currentProgram===Ke&&B.lightsStateVersion===Ee)return ko(x,de),Ke}else de.uniforms=Z.getUniforms(x),F!==null&&x.isNodeMaterial&&F.build(x,V,de),x.onBeforeCompile(de,R),Ke=Z.acquireProgram(de,xe),Re.set(xe,Ke),B.uniforms=de.uniforms;const Ae=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ae.clippingPlanes=Y.uniform),ko(x,de),B.needsLights=Iu(x),B.lightsStateVersion=Ee,B.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Oo(b.state.lightProbeGridArray),B.currentProgram=Ke,B.uniformsList=null,Ke}function Pu(x,P,V,B,k){const ue=Ie.get(x),Ee=ue.currentProgram.id+","+B+","+k;let de=ue.programVariants.get(Ee);return de===void 0?(de=Wi(x,P,V),ue.programVariants.set(Ee,de)):(ue.currentProgram=de,ue.uniformsList=null,ue.outputColorSpace=B,ue.toneMapping=k),de}function Bo(x){if(x.uniformsList===null){const P=x.currentProgram.getUniforms();x.uniformsList=sr.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function ko(x,P){const V=Ie.get(x);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Lu(x,P,V,B,k){P.isScene!==!0&&(P=Yt),Oe.resetTextureUnits();const ue=P.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,de=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Je.workingColorSpace,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Re=T.get(B.envMap||Ee,xe),Ne=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ke=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ae=!!V.morphAttributes.position,We=!!V.morphAttributes.normal,mt=!!V.morphAttributes.color;let at=On;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(at=R.toneMapping);const rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Dt=rt!==void 0?rt.length:0,Te=Ie.get(B),Bt=b.state.lights;if(pt===!0&&(en===!0||x!==j)){const lt=x===j&&B.id===W;Y.setState(B,x,lt)}let tt=!1,ii=!1;B.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Bt.state.version||k.isBatchedMesh&&Te.batching===!1||!k.isBatchedMesh&&Te.batching===!0||k.isBatchedMesh&&Te.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Te.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Te.instancing===!1||!k.isInstancedMesh&&Te.instancing===!0||k.isSkinnedMesh&&Te.skinning===!1||!k.isSkinnedMesh&&Te.skinning===!0||k.isInstancedMesh&&Te.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Te.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Te.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Te.instancingMorph===!1&&k.morphTexture!==null||Te.envMap!==Re||B.fog===!0&&Te.fog!==ue||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Y.numPlanes||Te.numIntersection!==Y.numIntersection)||Te.vertexAlphas!==Ne||Te.vertexTangents!==Ke||Te.morphTargets!==Ae||Te.morphNormals!==We||Te.morphColors!==mt||Te.morphTargetsCount!==Dt||Te.numLightProbeGrids!==Oo(b.state.lightProbeGridArray)?tt=!0:(Te.outputColorSpace!==de||Te.toneMapping!==at)&&(ii=!0):(tt=!0,Te.__version=B.version);let It=Te.currentProgram;(tt===!0||ii===!0)&&(It=ii===!0?Pu(B,P,k,de,at):Wi(B,P,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,It,Te));let _s=!1,Gn=!1,si=!1;const je=It.getUniforms(),At=Te.uniforms;if(le.useProgram(It.program)&&(_s=!0,Gn=!0,si=!0),B.id!==W&&(W=B.id,Gn=!0),_s||j!==x){le.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),je.setValue(I,"projectionMatrix",x.projectionMatrix),je.setValue(I,"viewMatrix",x.matrixWorldInverse);const bt=je.map.cameraPosition;bt!==void 0&&bt.setValue(I,on.setFromMatrixPosition(x.matrixWorld)),ft.logarithmicDepthBuffer&&je.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&je.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,Gn=!0,si=!0)}if(Te.needsLights&&(Bt.state.sunShadowMap.length>0&&je.setValue(I,"sunShadowMap",Bt.state.sunShadowMap,Oe),Bt.state.directionalShadowMap.length>0&&je.setValue(I,"directionalShadowMap",Bt.state.directionalShadowMap,Oe),Bt.state.spotShadowMap.length>0&&je.setValue(I,"spotShadowMap",Bt.state.spotShadowMap,Oe),Bt.state.pointShadowMap.length>0&&je.setValue(I,"pointShadowMap",Bt.state.pointShadowMap,Oe)),k.isSkinnedMesh){je.setOptional(I,k,"bindMatrix"),je.setOptional(I,k,"bindMatrixInverse");const lt=k.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),je.setValue(I,"boneTexture",lt.boneTexture,Oe))}k.isBatchedMesh&&(je.setOptional(I,k,"batchingTexture"),je.setValue(I,"batchingTexture",k._matricesTexture,Oe),je.setOptional(I,k,"batchingIdTexture"),je.setValue(I,"batchingIdTexture",k._indirectTexture,Oe),je.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&je.setValue(I,"batchingColorTexture",k._colorsTexture,Oe));const cn=V.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&C.update(k,V,It),(Gn||Te.receiveShadow!==k.receiveShadow)&&(Te.receiveShadow=k.receiveShadow,je.setValue(I,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(At.envMapIntensity.value=P.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=_g()),Gn){if(je.setValue(I,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&Du(At,si),ue&&B.fog===!0&&ae.refreshFogUniforms(At,ue),ae.refreshMaterialUniforms(At,B,ve,Le,b.state.transmissionRenderTarget[x.id]),Te.needsLights&&Te.numLightProbeGrids>0){const lt=E;let bt=0;for(const _n of b.state.lightProbeGridArray)_n.texture!==null&&(lt.textures[bt]=_n.texture,lt.min[bt]=_n.boundingBox.min,lt.max[bt]=_n.boundingBox.max,lt.resolution[bt]=_n.resolution,lt.intensity[bt]=_n.intensity,bt++);for(const _n in lt)lt[_n].length=bt;At.probesSH.value=lt.textures,At.probesMin.value=lt.min,At.probesMax.value=lt.max,At.probesResolution.value=lt.resolution,At.probesIntensity.value=lt.intensity}sr.upload(I,Bo(Te),At,Oe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(sr.upload(I,Bo(Te),At,Oe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&je.setValue(I,"center",k.center),je.setValue(I,"modelViewMatrix",k.modelViewMatrix),je.setValue(I,"normalMatrix",k.normalMatrix),je.setValue(I,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){const lt=B.uniformsGroups;for(let bt=0,_n=lt.length;bt<_n;bt++){const Ho=lt[bt];pe.update(Ho,It),pe.bind(Ho,It)}}return It}function Du(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Iu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(x,P,V){const B=Ie.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ie.get(x.texture).__webglTexture=P,Ie.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){const V=Ie.get(x);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,V=0){Q=x,J=P,z=V;let B=null,k=!1,ue=!1;if(x){const de=Ie.get(x);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(I.FRAMEBUFFER,de.__webglFramebuffer),Se.copy(x.viewport),Me.copy(x.scissor),qe=x.scissorTest,le.viewport(Se),le.scissor(Me),le.setScissorTest(qe),W=-1;return}else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(x);else if(de.__hasExternalTextures)Oe.rebindTextures(x,Ie.get(x.texture).__webglTexture,Ie.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ne=x.depthTexture;if(de.__boundDepthTexture!==Ne){if(Ne!==null&&Ie.has(Ne)&&(x.width!==Ne.image.width||x.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(x)}}const xe=x.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);const Re=Ie.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Re[P])?B=Re[P][V]:B=Re[P],k=!0):x.samples>0&&Oe.useMultisampledRTT(x)===!1?B=Ie.get(x).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[V]:B=Re,Se.copy(x.viewport),Me.copy(x.scissor),qe=x.scissorTest}else Se.copy(De).multiplyScalar(ve).round(),Me.copy(it).multiplyScalar(ve).round(),qe=ut;if(V!==0&&(B=D),le.bindFramebuffer(I.FRAMEBUFFER,B)&&le.drawBuffers(x,B),le.viewport(Se),le.scissor(Me),le.setScissorTest(qe),k){const de=Ie.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,V)}else if(ue){const de=P;for(let xe=0;xe<x.textures.length;xe++){const Re=Ie.get(x.textures[xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+xe,Re.__webglTexture,V,de)}}else if(x!==null&&V!==0){const de=Ie.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,de.__webglTexture,V)}W=-1};function zo(x){const P=Ie.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=ft.textureFormatReadable(x.format),P.__typeReadable=ft.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,V,B,k,ue,Ee,de=0){if(!(x&&x.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(xe=xe[Ee]),Array.isArray(xe)&&(xe=xe[0]),xe){const Re=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,xe);try{const Ne=x.textures[de],Ke=Ne.format,Ae=Ne.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);const We=zo(Ne);if(We.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-B&&V>=0&&V<=x.height-k&&I.readPixels(P,V,B,k,re.convert(Ke),re.convert(Ae),ue)}finally{le.bindFramebuffer(I.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(x,P,V,B,k,ue,Ee,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(xe=xe[Ee]),Array.isArray(xe)&&(xe=xe[0]),xe)if(P>=0&&P<=x.width-B&&V>=0&&V<=x.height-k){const Re=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,xe);const Ne=x.textures[de],Ke=Ne.format,Ae=Ne.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+de);const We=zo(Ne);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.bufferData(I.PIXEL_PACK_BUFFER,ue.byteLength,I.STREAM_READ),I.readPixels(P,V,B,k,re.convert(Ke),re.convert(Ae),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(I.READ_FRAMEBUFFER,Re);const at=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pd(I,at,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ue),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(mt),I.deleteSync(at),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,V=0){const B=Math.pow(2,-V),k=Math.floor(x.image.width*B),ue=Math.floor(x.image.height*B),Ee=P!==null?P.x:0,de=P!==null?P.y:0;Oe.setTexture2D(x,0),le.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Ee,de,k,ue),le.unbindTexture()},this.copyTextureToTexture=function(x,P,V=null,B=null,k=0,ue=0){let Ee,de,xe,Re,Ne,Ke,Ae,We,mt;const at=x.isCompressedTexture?x.mipmaps[ue]:x.image;if(V!==null)Ee=V.max.x-V.min.x,de=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,Ne=V.min.y,Ke=V.isBox3?V.min.z:0;else{const je=Math.pow(2,-k);Ee=Math.floor(x.width*je),de=Math.floor(x.height*je),x.isDataArrayTexture?xe=at.depth:x.isData3DTexture?xe=Math.floor(at.depth*je):xe=1,Re=0,Ne=0,Ke=0}B!==null?(Ae=B.x,We=B.y,mt=B.z):(Ae=0,We=0,mt=0);const rt=re.convert(P.format),Dt=re.convert(P.type);let Te;P.isData3DTexture?(Oe.setTexture3D(P,0),Te=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Oe.setTexture2DArray(P,0),Te=I.TEXTURE_2D_ARRAY):(Oe.setTexture2D(P,0),Te=I.TEXTURE_2D),le.activeTexture(I.TEXTURE0),le.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),le.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),le.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const Bt=le.getParameter(I.UNPACK_ROW_LENGTH),tt=le.getParameter(I.UNPACK_IMAGE_HEIGHT),ii=le.getParameter(I.UNPACK_SKIP_PIXELS),It=le.getParameter(I.UNPACK_SKIP_ROWS),_s=le.getParameter(I.UNPACK_SKIP_IMAGES);le.pixelStorei(I.UNPACK_ROW_LENGTH,at.width),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at.height),le.pixelStorei(I.UNPACK_SKIP_PIXELS,Re),le.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),le.pixelStorei(I.UNPACK_SKIP_IMAGES,Ke);const Gn=x.isDataArrayTexture||x.isData3DTexture,si=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){const je=Ie.get(x),At=Ie.get(P),cn=Ie.get(je.__renderTarget),lt=Ie.get(At.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,cn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let bt=0;bt<xe;bt++)Gn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(x).__webglTexture,k,Ke+bt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(P).__webglTexture,ue,mt+bt)),I.blitFramebuffer(Re,Ne,Re+Ee,Ne+de,Ae,We,Ae+Ee,We+de,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Ie.has(x)){const je=Ie.get(x),At=Ie.get(P);le.bindFramebuffer(I.READ_FRAMEBUFFER,H),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let cn=0;cn<xe;cn++)Gn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,k,Ke+cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,k),si?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,ue,mt+cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,ue),k!==0?I.blitFramebuffer(Re,Ne,Re+Ee,Ne+de,Ae,We,Ae+Ee,We+de,I.COLOR_BUFFER_BIT,I.NEAREST):si?I.copyTexSubImage3D(Te,ue,Ae,We,mt+cn,Re,Ne,Ee,de):I.copyTexSubImage2D(Te,ue,Ae,We,Re,Ne,Ee,de);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else si?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Te,ue,Ae,We,mt,Ee,de,xe,rt,Dt,at.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,ue,Ae,We,mt,at.width,at.height,xe,rt,at.data):I.texSubImage3D(Te,ue,Ae,We,mt,Ee,de,xe,rt,Dt,at):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ue,Ae,We,Ee,de,rt,Dt,at.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ue,Ae,We,at.width,at.height,rt,at.data):I.texSubImage2D(I.TEXTURE_2D,ue,Ae,We,Ee,de,rt,Dt,at);le.pixelStorei(I.UNPACK_ROW_LENGTH,Bt),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tt),le.pixelStorei(I.UNPACK_SKIP_PIXELS,ii),le.pixelStorei(I.UNPACK_SKIP_ROWS,It),le.pixelStorei(I.UNPACK_SKIP_IMAGES,_s),ue===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(x){Ie.get(x).__webglFramebuffer===void 0&&Oe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Oe.setTextureCube(x,0):x.isData3DTexture?Oe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Oe.setTexture2DArray(x,0):Oe.setTexture2D(x,0),le.unbindTexture()},this.resetState=function(){J=0,z=0,Q=null,le.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Ce={box:new kn(1,1,1),sphere:new cs(.5,16,12),cyl:new ps(.5,.5,1,14),cone:new vo(.5,1,8),torus:new vr(.5,.08,8,18),ico:new So(.5,0),plane:new ms(1,1)},sc=new Map;function Xe(i,e="#000000",t=.35,n=.42,s=1){const r=`${i}|${e}|${t}|${n}|${s}`;let a=sc.get(r);return a||(a=new nu({color:i,emissive:e,emissiveIntensity:e==="#000000"?0:.38,metalness:t,roughness:n,transparent:s<1,opacity:s}),sc.set(r,a)),a}function Pe(i,e,t,n,s,r=0,a=0,o=0){const l=new Ft(i,e);return l.scale.set(t,n,s),l.position.set(r,a,o),l}function Mr(){return Pe(Ce.cyl,Xe("#02040c","#000000",0,1,.4),.78,.02,.78,0,.02,0)}const xg={energy:{shape:"round",face:"happy",iris:"#3a2208",parts:["phones","halo","antenna"]},pulse:{shape:"chunk",face:"cheeky",iris:"#063044",parts:["cannon"]},firewall:{shape:"fort",face:"grumpy",iris:"#3a1808",parts:["shield","antenna"]},cryo:{shape:"plush",face:"starry",iris:"#0a3a48",parts:["horns"]},tesla:{shape:"chunk",face:"punk",iris:"#3a0848",parts:["hair","coil"]},superReactor:{shape:"round",face:"happy",iris:"#3a2208",parts:["phones","halo","antenna","halo"]},doublePlasma:{shape:"chunk",face:"cheeky",iris:"#063044",parts:["cannon","twin"]},titanShield:{shape:"fort",face:"grumpy",iris:"#3a1808",parts:["shield","shield","antenna"]},absoluteZero:{shape:"plush",face:"starry",iris:"#0a3a48",parts:["horns","horns"]},thunderSpire:{shape:"chunk",face:"punk",iris:"#3a0848",parts:["hair","coil","coil"]},combatGenerator:{shape:"round",face:"happy",iris:"#3a2208",parts:["phones","halo","cannon"]},energyShield:{shape:"fort",face:"happy",iris:"#3a2208",parts:["phones","shield","halo"]},cryoReactor:{shape:"round",face:"starry",iris:"#0a3a48",parts:["phones","horns","halo"]},teslaGenerator:{shape:"round",face:"punk",iris:"#3a0848",parts:["phones","hair","coil"]},armorTurret:{shape:"fort",face:"cheeky",iris:"#063044",parts:["shield","cannon","antenna"]},cryoBlaster:{shape:"chunk",face:"starry",iris:"#0a3a48",parts:["cannon","horns"]},plasmaArc:{shape:"chunk",face:"punk",iris:"#3a0848",parts:["cannon","hair","coil"]},iceWall:{shape:"fort",face:"starry",iris:"#0a3a48",parts:["shield","horns"]},shockBarrier:{shape:"fort",face:"punk",iris:"#3a0848",parts:["shield","hair","coil"]},stormPrism:{shape:"plush",face:"punk",iris:"#3a0848",parts:["horns","hair","coil"]}};function ui(i,e,t=.62){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),r=new Qc(n);r.colorSpace=Gt,r.anisotropy=4;const a=new os({map:r,transparent:!0,depthWrite:!1,side:pn}),o=new Ft(Ce.plane,a);o.scale.set(t,t,1),o.renderOrder=2;const l={mesh:o,canvas:n,ctx:s,texture:r,kind:i,iris:e,key:""};return ns(l,"idle",!1,0,!1),l}function ns(i,e,t,n,s){const r=`${e}|${t?1:0}|${n.toFixed(2)}|${s?1:0}`;if(i.key===r)return;i.key=r;const{ctx:a,kind:o,iris:l}=i;a.clearRect(0,0,256,256);const c=e==="hit"||e==="shock",u=e==="fire"||e==="brace",m=o==="boss"?108:112,d=o==="googly"?46:42,g=c?40:u?34:o==="starry"?40:36,_=t?6:c?46:u?26:40;(o==="happy"||o==="starry"||o==="drone")&&(rc(a,58,168),rc(a,198,168)),ac(a,128-d+n*10,m,g,_,l,o,t,c,-1),ac(a,128+d+n*10,m+(o==="boss"?8:0),o==="boss"?g*.78:g,_,l,o,t,c,1),Mg(a,o,e,d),yg(a,o,e),s&&bg(a),i.texture.needsUpdate=!0}function rc(i,e,t){i.fillStyle="rgba(255, 120, 140, 0.55)",i.beginPath(),i.ellipse(e,t,18,10,0,0,Math.PI*2),i.fill()}function ac(i,e,t,n,s,r,a,o,l,c){if(i.fillStyle="#fffdf8",i.beginPath(),i.ellipse(e,t,n,s,a==="googly"?c*.25:0,0,Math.PI*2),i.fill(),i.lineWidth=5,i.strokeStyle="#1a1020",i.stroke(),o)return;const u=e+(a==="googly"?c*6:0),m=t+(l?4:2);i.fillStyle=r,i.beginPath(),i.ellipse(u,m,n*.48,s*.62,0,0,Math.PI*2),i.fill(),i.fillStyle="#120814",i.beginPath(),i.ellipse(u,m,n*.24,s*(l?.42:.36),0,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(u-n*.16,m-s*.22,Math.max(3,n*.16),0,Math.PI*2),i.fill(),a==="starry"&&(i.fillStyle="#fff7b0",Sg(i,u+n*.18,m+s*.1,5))}function Sg(i,e,t,n){i.beginPath();for(let s=0;s<5;s++){const r=-Math.PI/2+s*Math.PI*2/5,a=r+Math.PI/5;i.lineTo(e+Math.cos(r)*n,t+Math.sin(r)*n),i.lineTo(e+Math.cos(a)*n*.45,t+Math.sin(a)*n*.45)}i.closePath(),i.fill()}function Mg(i,e,t,n){const s=t==="fire"||t==="brace"||e==="grumpy"||e==="crab"||e==="boss",r=t==="hit"||t==="shock";i.strokeStyle="#1a1020",i.lineWidth=8,i.lineCap="round";for(const a of[-1,1]){const o=128+a*n,l=r?58:68;i.beginPath(),e==="cheeky"||e==="punk"?(i.moveTo(o-a*22,l+(a<0?8:-2)),i.lineTo(o+a*18,l+(a<0?-6:6))):s&&!r?(i.moveTo(o-a*20,l-4),i.lineTo(o+a*18,l+10)):(i.moveTo(o-18,l+4),i.quadraticCurveTo(o,l-8,o+18,l+2)),i.stroke()}}function yg(i,e,t){if(i.lineWidth=7,i.lineCap="round",i.strokeStyle="#1a1020",i.fillStyle="#1a1020",t==="hit"||t==="shock"){i.beginPath(),i.ellipse(128,188,16,20,0,0,Math.PI*2),i.fill(),i.fillStyle="#ff8aa0",i.beginPath(),i.ellipse(128,196,8,8,0,0,Math.PI*2),i.fill();return}if(e==="boss"){i.fillStyle="#2a0818",i.beginPath(),i.moveTo(62,176),i.quadraticCurveTo(128,236,196,172),i.quadraticCurveTo(128,206,62,176),i.fill(),i.fillStyle="#fff6ea";for(let n=0;n<6;n++){const s=78+n*18;i.beginPath(),i.moveTo(s,182),i.lineTo(s+8,206),i.lineTo(s+16,182),i.fill()}return}if(e==="spam"){i.beginPath(),i.arc(128,168,46,.15,Math.PI-.15),i.stroke(),i.fillStyle="#fff",i.fillRect(96,176,64,16);return}if(e==="googly"||e==="crab"){i.beginPath(),i.moveTo(104,184),i.quadraticCurveTo(128,e==="crab"?172:198,152,184),i.stroke(),e==="googly"&&(i.fillStyle="#fff",i.beginPath(),i.moveTo(112,186),i.lineTo(118,200),i.lineTo(124,186),i.moveTo(134,186),i.lineTo(140,200),i.lineTo(146,186),i.fill());return}if(t==="fire"||t==="brace"||e==="grumpy"){i.beginPath(),i.moveTo(104,186),i.lineTo(152,186),i.stroke();return}i.beginPath(),i.arc(128,168,e==="punk"||e==="cheeky"?40:32,.2,Math.PI-.2),i.stroke(),(e==="punk"||e==="cheeky")&&(i.fillStyle="#ff7aa2",i.beginPath(),i.ellipse(150,196,8,5,.4,0,Math.PI*2),i.fill())}function bg(i){i.strokeStyle="rgba(255, 230, 120, 0.95)",i.lineWidth=4,i.beginPath(),i.moveTo(40,40),i.lineTo(78,92),i.lineTo(60,140),i.moveTo(210,36),i.lineTo(176,88),i.lineTo(198,132),i.stroke()}function Eg(i){const e=Ct[i],t=xg[i],n=new Pt,s=new Pt;n.add(Mr()),n.add(s);const r=[],a=Xe(e.color,e.color,.28,.38).clone(),o=Xe(e.accent,e.accent,.2,.32).clone(),l=Xe("#1a1428","#000000",.25,.5).clone();r.push(a,o);const c=[];t.shape==="round"?(s.add(Pe(Ce.sphere,a,.92,.78,.86,0,.48,0)),s.add(Pe(Ce.sphere,o,.7,.42,.62,0,.78,.02))):t.shape==="plush"?(s.add(Pe(Ce.sphere,a,.98,.86,.9,0,.5,0)),s.add(Pe(Ce.sphere,Xe("#f4fffc","#d8fff6",.1,.4),.5,.36,.28,0,.32,.3)),s.add(Pe(Ce.sphere,o,.28,.22,.18,-.42,.28,.1)),s.add(Pe(Ce.sphere,o,.28,.22,.18,.42,.28,.1))):t.shape==="fort"?(s.add(Pe(Ce.box,a,.86,.7,.7,0,.46,0)),s.add(Pe(Ce.box,o,.7,.16,.74,0,.78,0)),s.add(Pe(Ce.sphere,a,.28,.22,.22,-.42,.22,.18)),s.add(Pe(Ce.sphere,a,.28,.22,.22,.42,.22,.18))):(s.add(Pe(Ce.box,a,.78,.62,.66,0,.44,0)),s.add(Pe(Ce.sphere,a,.7,.55,.62,0,.72,0)),s.add(Pe(Ce.cyl,l,.7,.12,.7,0,.16,0)));let u,m,d,g;for(const f of t.parts)if(f==="phones"){const S=Pe(Ce.torus,l,.95,.95,.7,0,.86,0);S.rotation.y=Math.PI/2,s.add(S),s.add(Pe(Ce.cyl,Xe("#ff4fd8","#ff4fd8",.2,.3),.22,.16,.22,-.48,.78,0)),s.add(Pe(Ce.cyl,Xe("#ff4fd8","#ff4fd8",.2,.3),.22,.16,.22,.48,.78,0))}else if(f==="halo"){const S=Pe(Ce.torus,Xe("#ffe566","#ffe566",.15,.25),1.05,1.05,1.05,0,1.12,0);S.rotation.x=Math.PI/2,S.name="spin",m=S,s.add(S)}else if(f==="antenna"){const S=new Pt;S.name="wiggle",S.position.set(.16,.98,0),S.add(Pe(Ce.cyl,l,.05,.28,.05,0,.12,0));const A=Pe(Ce.sphere,Xe("#ffe566","#ffe566",.1,.2),.14,.14,.14,0,.3,0);A.name="orb",d=A,S.add(A),s.add(S),c.push(S)}else if(f==="cannon"||f==="twin"){const S=new Pt;S.name=f==="cannon"&&!u?"barrel":"barrel2",S.position.set(.18,f==="twin"?.4:.52,f==="twin"?.16:0),S.add(Pe(Ce.cyl,l,.2,.55,.2,.28,0,0)),S.children[0].rotation.z=Math.PI/2,S.add(Pe(Ce.sphere,o,.2,.2,.2,.58,0,0)),s.add(S),u||(u=S),c.push(S)}else if(f==="shield"){const S=Pe(Ce.sphere,Xe(e.accent,e.color,.2,.28,.55),.95,.72,.22,0,.34,.34);s.add(S),g=Pe(Ce.box,Xe("#ffe08a","#ffe08a",.1,.3,0),.5,.04,.04,.05,.5,.52),g.visible=!1,s.add(g)}else if(f==="horns")for(const S of[-1,1]){const A=Pe(Ce.cone,Xe("#e8ffff","#9af7ff",.15,.22),.16,.38,.16,S*.28,1.08,.02);A.rotation.z=S*-.35,A.name="wiggle",s.add(A),c.push(A)}else if(f==="hair")for(let S=0;S<5;S++){const A=Pe(Ce.cone,Xe("#ff7af0","#ff4fd8",.15,.25),.1,.34,.1,-.28+S*.14,1.08,-.02);A.rotation.z=(S-2)*.18,A.name="wiggle",s.add(A),c.push(A)}else if(f==="coil"){const S=new Pt;S.name="spin",S.position.y=.7;for(let A=0;A<3;A++){const E=Pe(Ce.torus,o,.62-A*.06,.62-A*.06,.62-A*.06,0,.28+A*.1,0);E.rotation.x=Math.PI/2,S.add(E)}s.add(S),m=S}const _=ui(t.face,t.iris,t.shape==="fort"?.58:.66),y=t.parts.includes("shield")?.58:t.shape==="plush"?.56:.5;if(_.mesh.position.set(0,t.shape==="plush"?.7:.68,y),s.add(_.mesh),e.parents){const f=Pe(Ce.torus,Xe("#ffd15a","#ffd15a",.2,.28),1.02,1.02,1.02,0,.08,0);f.rotation.x=Math.PI/2,n.add(f)}n.scale.setScalar(i==="superReactor"||i==="titanShield"||i==="thunderSpire"||i==="absoluteZero"?1.28:1.18),n.userData.baseScale=n.scale.x;const p={root:n,body:s,face:_,barrel:u,spin:m,orb:d,wiggles:c,flashMats:r,crack:g};return n.userData.rig=p,n.userData.unitId=i,p}function Tg(i){const e=new Pt,t=new Pt;e.add(Mr()),e.add(t);const n=[],s=[],r=[],a=[];let o,l;if(i==="bug"||i==="minibug"){const u=Xe("#ff3b4e","#ff6a78",.25,.4).clone();a.push(u),t.add(Pe(Ce.sphere,u,.78,.58,.7,0,.38,0)),t.add(Pe(Ce.sphere,Xe("#ff8aa0","#ff8aa0",.15,.4),.42,.28,.3,0,.28,-.22));for(const m of[-1,1]){const d=new Pt;d.position.set(m*.12,.62,-.05),d.add(Pe(Ce.cyl,u,.04,.28,.04,0,.12,0)),d.add(Pe(Ce.sphere,Xe("#ffe08a","#ffe08a",.1,.3),.08,.08,.08,m*.04,.28,0)),t.add(d),r.push(d);for(let g=0;g<3;g++){const _=Pe(Ce.box,u,.08,.08,.26,m*.36,.16,-.16+g*.14);n.push(_),t.add(_)}}o=ui("googly","#3a0810",.58),o.mesh.position.set(0,.46,-.34),o.mesh.rotation.y=Math.PI,i==="minibug"?e.scale.setScalar(.74):e.scale.setScalar(1.18)}else if(i==="spam"){const u=Xe("#ff4fd8","#ff7ae8",.22,.36).clone();a.push(u),t.add(Pe(Ce.box,u,.62,.7,.52,0,.48,0)),t.add(Pe(Ce.box,Xe("#2a1030"),.7,.12,.56,0,.16,0)),o=ui("spam","#3a0840",.56),o.mesh.position.set(0,.58,-.28),o.mesh.rotation.y=Math.PI;const m=new nu({map:Ag(),transparent:!0,opacity:.94,emissive:"#ff4fd8",emissiveIntensity:.55,metalness:.05,roughness:.28});l=Pe(Ce.box,m,.08,.78,.7,.46,.52,0),t.add(l),e.scale.setScalar(1.08)}else if(i==="miner"){const u=Xe("#ffb03a","#ffd27a",.3,.38).clone();a.push(u),t.add(Pe(Ce.sphere,u,.95,.62,.8,0,.42,0)),t.add(Pe(Ce.box,Xe("#7a3a10","#000000",.3,.45),.7,.16,.4,0,.62,-.1));for(const m of[-1,1]){const d=new Pt;d.position.set(m*.48,.38,-.08),d.add(Pe(Ce.sphere,u,.28,.2,.22,m*.12,0,0)),d.add(Pe(Ce.cone,u,.16,.28,.16,m*.28,.04,-.08)),s.push(d),t.add(d)}o=ui("crab","#3a1808",.6),o.mesh.position.set(0,.5,-.38),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.16)}else{const u=Xe("#5a1a78","#c44dff",.28,.36).clone();a.push(u),t.add(Pe(Ce.sphere,u,1.15,1.2,.95,0,.9,0)),t.add(Pe(Ce.cone,Xe("#ff3b4e","#ff3b4e",.2,.32),.28,.62,.28,-.42,1.55,0)),t.add(Pe(Ce.cone,Xe("#ff3b4e","#ff3b4e",.2,.32),.22,.48,.22,.38,1.48,.08)),t.add(Pe(Ce.sphere,Xe("#2a0838"),.7,.28,.4,0,.42,-.2)),o=ui("boss","#ffef8a",.86),o.mesh.position.set(0,1.02,-.48),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.28)}t.add(o.mesh);const c={root:e,body:t,face:o,legs:n,shield:l,claws:s,wiggles:r,flashMats:a};return e.userData.rig=c,c}let Qi=null;function Ag(){if(Qi)return Qi;const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d");return e.fillStyle="#ff2ec8",e.fillRect(0,0,256,128),e.strokeStyle="#fff",e.lineWidth=10,e.strokeRect(8,8,240,112),e.fillStyle="#fff",e.font="bold 42px sans-serif",e.textAlign="center",e.fillText("POP-UP!",128,78),Qi=new Qc(i),Qi.colorSpace=Gt,Qi}function wg(){const i=new Pt;i.add(Mr()),i.add(Pe(Ce.cyl,Xe("#1a4a68","#1a6a88",.3,.4),1.05,.2,1.05,0,.14,0));const e=Pe(Ce.ico,Xe("#3ad4ff","#7af0ff",.15,.18,.95),.7,1.2,.7,0,1.05,0);e.name="crystal",i.add(e);const t=ui("core","#083044",.46);t.mesh.position.set(0,1.02,.28),t.mesh.name="face",i.add(t.mesh),i.userData.face=t;for(let n=0;n<2;n++){const s=Pe(Ce.torus,Xe("#7af0ff","#4de2ff",.15,.22),.72+n*.12,.72+n*.12,.72+n*.12,0,.4+n*.28,0);s.rotation.x=Math.PI/2,s.name=`ring${n}`,i.add(s)}return i}function Rg(){const i=new Pt;i.add(Mr()),i.add(Pe(Ce.sphere,Xe("#2ee6ff","#7af0ff",.2,.32),.7,.42,.55,0,.38,0)),i.add(Pe(Ce.box,Xe("#7af0ff","#4de2ff",.15,.28),.16,.05,.62,-.02,.4,.42)),i.add(Pe(Ce.box,Xe("#7af0ff","#4de2ff",.15,.28),.16,.05,.62,-.02,.4,-.42));const e=ui("drone","#083044",.4);e.mesh.position.set(.02,.42,.28),i.add(e.mesh),i.userData.face=e;const t=Pe(Ce.cone,Xe("#7af0ff","#7af0ff",.1,.2,.75),.12,.4,.12,-.46,.36,0);return t.rotation.z=Math.PI/2,t.name="trail",t.visible=!1,i.add(t),i.scale.setScalar(1.12),i}function Cg(){const i=new Pt,e=Pe(Ce.ico,Xe("#ffd15a","#ffe08a",.15,.2),.36,.44,.36,0,.42,0);e.name="gem",i.add(e);const t=Pe(Ce.sphere,new os({transparent:!0,opacity:0,depthWrite:!1}),1.2,1.2,1.2,0,.42,0);return i.add(t),i}function $s(i,e){return(i*.85+e*.37)%3.6>3.42}const zn=1.18;function zt(i){return(i-2)*zn}function ji(i){return(i+.5)*zn}function yn(i){return(i-vt.x)/io*zn+zn*.5}function oc(){return yn(qu)}function lc(){return yn(Zs)}const $n=zn*9,Pg=zn*5;class Lg{constructor(e,t){se(this,"renderer");se(this,"scene",new Yd);se(this,"camera");se(this,"raycaster",new xh);se(this,"pointer",new ze);se(this,"tiles",[]);se(this,"tileMats",[]);se(this,"bots",new Map);se(this,"foes",new Map);se(this,"orbs",new Map);se(this,"drones",[]);se(this,"core");se(this,"shots",[]);se(this,"bolts",[]);se(this,"sparks",[]);se(this,"sparkLife",[]);se(this,"dust");se(this,"labels");se(this,"hpNodes",new Map);se(this,"floaterNodes",[]);se(this,"coreLabel");se(this,"hoverLabel");se(this,"sway",{x:0,y:0});se(this,"targetSway",{x:0,y:0});se(this,"pan",{x:0,z:0});se(this,"seenHybrids",new Set);se(this,"fusionFx",[]);se(this,"dying",[]);se(this,"canvas");se(this,"width",1);se(this,"height",1);this.canvas=e,this.labels=t,this.renderer=new vg({canvas:e,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setClearColor("#070614",1),this.renderer.outputColorSpace=Gt,this.camera=new an(42,16/9,.1,80),this.camera.position.set($n*.42,8.4,9.4),this.camera.lookAt($n*.46,.2,.15),this.scene.fog=new go("#0a0820",16,34),this.scene.add(new ph("#9ecbff","#1a1030",.72));const n=new Il("#fff4dc",1.05);n.position.set(-4,10,6),this.scene.add(n);const s=new Il("#6ad8ff",.55);s.position.set(6,4,-6),this.scene.add(s);const r=new gh("#7a5cff",.4,18);r.position.set(2,3,2),this.scene.add(r),this.buildDeck(),this.core=wg(),this.core.position.set(oc(),0,0),this.scene.add(this.core);for(let a=0;a<5;a++){const o=Rg();o.position.set(lc(),0,zt(a)),this.drones.push(o),this.scene.add(o)}this.dust=this.makeDust(),this.scene.add(this.dust);for(let a=0;a<70;a++){const o=new Ft(new cs(.05,6,6),Xe("#ffe08a","#ffe08a",.1,.3).clone());o.visible=!1,this.sparks.push(o),this.sparkLife.push(0),this.scene.add(o)}this.coreLabel=document.createElement("div"),this.coreLabel.className="world-label core-label",this.hoverLabel=document.createElement("div"),this.hoverLabel.className="world-label hover-label",this.labels.append(this.coreLabel,this.hoverLabel)}resize(e,t,n){this.width=e,this.height=t,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.frameCamera(0),this.camera.updateProjectionMatrix()}setPointer(e,t){this.targetSway.x=e,this.targetSway.y=t}nudgePan(e,t){const n=this.width/Math.max(1,this.height)<1;this.pan.x=cc(this.pan.x-e*(n?.018:.012),-2.4,2.4),this.pan.z=cc(this.pan.z+t*(n?.016:.01),-1.8,1.8)}resetPan(){this.pan.x=0,this.pan.z=0}pick(e,t){const n=this.canvas.getBoundingClientRect();this.pointer.x=(e-n.left)/n.width*2-1,this.pointer.y=-((t-n.top)/n.height)*2+1,this.camera.updateMatrixWorld(),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects([...this.orbs.values()],!0);if(s[0]){let a=s[0].object;for(;a&&a.userData.orbUid==null;)a=a.parent;if(a)return{tile:null,orb:a.userData.orbUid,unit:null}}const r=this.raycaster.intersectObjects(this.tiles,!1);if(r[0]){const a=r[0].object.userData,o=this.unitAt(a.lane,a.col);return{tile:{lane:a.lane,col:a.col},orb:null,unit:o}}return{tile:null,orb:null,unit:null}}tileScreen(e,t){return this.project(ji(t),.4,zt(e))}render(e,t){const n=e.time;this.sway.x+=(this.targetSway.x-this.sway.x)*Math.min(1,t*3),this.sway.y+=(this.targetSway.y-this.sway.y)*Math.min(1,t*3),this.frameCamera(e.shake),this.syncTiles(e,n),this.syncCore(e,n),this.syncDrones(e,n),this.syncBots(e,n),this.syncEnemies(e,n),this.syncOrbs(e,n),this.syncShots(e),this.syncBolts(e),this.syncSparks(e,t),this.syncFusion(t),this.syncDying(t),this.dust.rotation.y=n*.02,this.renderer.render(this.scene,this.camera),this.syncLabels(e)}unitAt(e,t){for(const[n,s]of this.bots)if(s.root.userData.lane===e&&s.root.userData.col===t)return n;return null}buildDeck(){const e=new Ft(new kn($n+1.6,.28,Pg+1.4),Xe("#10182e","#1a2850",.35,.55));e.position.set($n*.5,-.2,0),this.scene.add(e);const t=new kn(zn*.9,.16,zn*.9);for(let n=0;n<5;n++){const s=new Ft(new kn($n+.2,.04,.05),Xe("#3ad0ff","#3ad0ff",.2,.3));s.position.set($n*.5,.02,zt(n)+zn*.48),s.userData.laneRail=n,this.scene.add(s);for(let r=0;r<9;r++){const a=Xe((n+r)%2===0?"#2a4a86":"#1e3a70","#1a3a78",.28,.46).clone(),o=new Ft(t,a);o.position.set(ji(r),.02,zt(n)),o.userData={lane:n,col:r},this.tiles.push(o),this.tileMats.push(a),this.scene.add(o)}}}makeDust(){const t=new Float32Array(540);for(let s=0;s<180;s++)t[s*3]=(Math.random()-.2)*16,t[s*3+1]=Math.random()*5,t[s*3+2]=(Math.random()-.5)*12;const n=new Xt;return n.setAttribute("position",new jn(t,3)),new ah(n,new Zc({color:"#7ad8ff",size:.045,transparent:!0,opacity:.55}))}syncTiles(e,t){const n=new Set;for(const s of e.enemies)e.units.some(a=>a.lane===s.lane&&(Ct[a.id].damage>0||Ct[a.id].blocks||Ct[a.id].chain>0))||n.add(s.lane);for(let s=0;s<this.tiles.length;s++){const r=this.tiles[s],a=this.tileMats[s],o=r.userData.lane,l=r.userData.col,c=e.hover&&e.hover.lane===o&&e.hover.col===l,u=e.guideTile&&e.guideTile.lane===o&&e.guideTile.col===l;let m="#16325c",d=.25;n.has(o)&&(m="#ff5d7a",d=.35+Math.sin(t*6)*.2),c&&(m=e.hoverOk?"#5dffb0":e.hoverLabel.startsWith("ГИБРИД")||e.hoverLabel.startsWith("HYBRID")||e.hoverLabel.startsWith("HİBRİT")?"#ffd15a":"#ff6d7a",d=.9),u&&(m="#ffd15a",d=.7+Math.sin(t*7)*.35),a.emissive.set(m),a.emissiveIntensity=d,r.position.y=.02+(c||u?.04:0)}}syncCore(e,t){const n=e.coreHp/Math.max(1,e.coreMax),s=this.core.getObjectByName("crystal");s&&(s.rotation.y=t*.6);for(let a=0;a<3;a++){const o=this.core.getObjectByName(`ring${a}`);o&&(o.rotation.z=t*(.4+a*.2)*(a%2===0?1:-1))}this.core.scale.setScalar(.96+n*.06);const r=this.core.userData.face;r&&ns(r,n<.35?"hit":"idle",$s(t,2),Math.sin(t*.6)*.4,n<.35)}syncDrones(e,t){for(const n of e.drones){const s=this.drones[n.lane];s.visible=n.ready||n.active;const r=n.active?yn(n.x):lc();s.position.set(r,.08+Math.sin(t*4+n.lane)*.04,zt(n.lane));const a=s.getObjectByName("trail");a&&(a.visible=n.active),s.scale.setScalar(1.12+Math.sin(t*5+n.lane)*.04);const o=s.userData.face;o&&ns(o,n.active?"fire":"idle",$s(t,n.lane+1),.2,!1)}}syncBots(e,t){const n=new Set;for(const s of e.units){n.add(s.uid);let r=this.bots.get(s.uid);(!r||r.root.userData.unitId!==s.id)&&(r&&this.scene.remove(r.root),r=Eg(s.id),this.bots.set(s.uid,r),this.scene.add(r.root),!ra(s.id)&&!this.seenHybrids.has(s.uid)&&(this.seenHybrids.add(s.uid),this.spawnFusion(ji(s.col),zt(s.lane)),r.root.scale.setScalar(.2))),r.root.userData.lane=s.lane,r.root.userData.col=s.col;const a=r.root.userData.baseScale||1.18,o=r.root.scale.x<a?Math.min(a,r.root.scale.x+.12):a,l=Math.sin(t*(s.id==="energy"||s.id==="superReactor"?5.2:3.4)+s.uid),c=s.cheer;r.root.scale.set(o*(1+l*.05+c*.12),o*(1-l*.07+c*.08),o*(1+l*.05));const u=s.recoil,m=u>.55?-(u-.55)*.9:u*.45;r.body.rotation.z=m,r.body.position.x=u>.5?-.05:u*.12,r.root.position.set(ji(s.col),Math.abs(l)*.05+c*.08,zt(s.lane)),r.spin&&(r.spin.rotation.y=t*2.4),r.orb&&(r.orb.position.y=.3+Math.sin(t*6+s.uid)*.03),r.barrel&&(r.barrel.rotation.z=u>.6?.25:-u*.2),r.wiggles.forEach((y,p)=>{y.rotation.z=Math.sin(t*6+s.uid+p)*.18});const d=s.hp/Math.max(1,s.maxHp)<.35;r.crack&&(r.crack.visible=d);const g=s.flash>.2?d?"brace":"hit":u>.2||s.cheer>.4?"fire":"idle",_=s.id==="firewall"||s.id==="titanShield"||s.id==="energyShield"||s.id==="armorTurret"||s.id==="iceWall"||s.id==="shockBarrier";ns(r.face,g,$s(t,s.uid),Math.sin(t*.7+s.uid)*.35,d&&_);for(const y of r.flashMats)y.emissiveIntensity=.38+s.flash*1.5}for(const[s,r]of this.bots)n.has(s)||(this.burst(r.root.position.x,.5,r.root.position.z,"#ffe08a",10),this.dying.push({root:r.root,life:.55,base:r.root.scale.x}),this.bots.delete(s))}syncEnemies(e,t){const n=new Set;for(const s of e.enemies){n.add(s.uid);let r=this.foes.get(s.uid);r||(r=Tg(s.id),this.foes.set(s.uid,r),this.scene.add(r.root));const a=s.slowT>0||s.freezeT>0,o=Math.abs(Math.sin(s.walk));r.root.position.set(yn(s.x),o*(s.id==="boss"?.1:.06),zt(s.lane)),r.root.rotation.y=Math.PI,r.root.rotation.z=Math.sin(s.walk)*(s.id==="boss"?.04:.12),r.body.scale.set(1+o*.06,1-o*.08,1+o*.04),s.id==="boss"&&(r.body.position.y=o*.08),r.legs.forEach((u,m)=>{u.rotation.x=Math.sin(s.walk+m)*.7}),r.claws.forEach((u,m)=>{u.rotation.z=Math.sin(t*7+m)*.45}),r.wiggles.forEach((u,m)=>{u.rotation.z=Math.sin(t*9+s.uid+m)*.35});const l=!!(r.shield&&s.shield>0);r.shield&&(r.shield.visible=l,r.shield.scale.setScalar(l?1:.2));const c=s.hitFlash>.2?"hit":s.id==="spam"&&!l?"shock":"idle";ns(r.face,c,$s(t,s.uid),Math.sin(t+s.uid)*.3,!1);for(const u of r.flashMats)u.emissiveIntensity=.36+s.hitFlash*1.6,u.emissive.set(s.hitFlash>.2?"#ffffff":a?"#9ad8ff":u.emissive)}for(const[s,r]of this.foes)n.has(s)||(this.burst(r.root.position.x,.5,r.root.position.z,"#ff6a78",10),this.dying.push({root:r.root,life:.6,base:r.root.scale.x}),this.foes.delete(s),this.hpNodes.get(s)?.remove(),this.hpNodes.delete(s))}syncDying(e){for(const t of this.dying){t.life-=e;const n=1-Math.max(0,t.life)/.6;t.root.rotation.z+=e*12,t.root.rotation.y+=e*9,t.root.position.y+=e*1.6;const s=t.life>.18?1+n*.35:Math.max(.05,t.life/.18);t.root.scale.setScalar(t.base*s)}this.dying=this.dying.filter(t=>t.life>0?!0:(this.scene.remove(t.root),!1))}syncOrbs(e,t){const n=new Set;for(const s of e.orbs){n.add(s.uid);let r=this.orbs.get(s.uid);r||(r=Cg(),r.userData.orbUid=s.uid,this.orbs.set(s.uid,r),this.scene.add(r));const a=Ys(s.y);r.position.set(yn(s.x),.15+Math.sin(t*4+s.bob)*.08,zt(a));const o=r.getObjectByName("gem");o&&(o.rotation.y=t*2)}for(const[s,r]of this.orbs)n.has(s)||(this.scene.remove(r),this.orbs.delete(s))}syncShots(e){for(;this.shots.length<e.projectiles.length;){const t=new Ft(new cs(.1,8,8),Xe("#9aecff","#7ad8ff",.1,.2).clone());this.shots.push(t),this.scene.add(t)}this.shots.forEach((t,n)=>{const s=e.projectiles[n];if(t.visible=!!s,!s)return;t.position.set(yn(s.x),.45,zt(s.lane)),t.scale.set(s.kind==="plasma"?1.6:1,.7,.7);const r=t.material;r.color.set(s.kind==="frost"?"#e8f4ff":s.crit?"#fff4b0":"#9aecff"),r.emissive.set(s.kind==="frost"?"#c8b0ff":"#7ad8ff")})}syncBolts(e){for(const t of this.bolts)this.scene.remove(t);this.bolts=[];for(const t of e.bolts){const n=t.points.map((a,o)=>{const l=Ys(a.y);return new N(yn(a.x),.55+o%2*.12,zt(l))});if(n.length<2)continue;const s=new Xt().setFromPoints(n),r=new rh(s,new Kc({color:"#e0b0ff",transparent:!0,opacity:Math.min(1,t.life*6)}));this.bolts.push(r),this.scene.add(r)}}syncSparks(e,t){for(const n of e.particles)n.life<n.maxLife-t*1.5||this.burst(yn(n.x),.4,zt(Ys(n.y)),n.color,1);for(let n=0;n<this.sparks.length;n++){if(this.sparkLife[n]<=0){this.sparks[n].visible=!1;continue}this.sparkLife[n]-=t,this.sparks[n].position.y+=t*.8,this.sparks[n].visible=!0}}spawnFusion(e,t){const n=new Pt,s=new Ft(new ps(.18,.42,2.4,12,1,!0),new os({color:"#ffe08a",transparent:!0,opacity:.55,side:pn}));s.position.y=1.2;const r=new Ft(new vr(.4,.04,8,24),new os({color:"#7af7ff",transparent:!0,opacity:.9}));r.rotation.x=Math.PI/2,r.position.y=.1,n.add(s,r),n.position.set(e,0,t),this.scene.add(n),this.fusionFx.push({group:n,life:.7}),this.burst(e,.6,t,"#ffe08a",10)}syncFusion(e){for(const t of this.fusionFx)t.life-=e,t.group.children[1].scale.setScalar(1+(.7-t.life)*3),t.group.children[0].scale.y=Math.max(.1,t.life/.7);this.fusionFx=this.fusionFx.filter(t=>t.life>0?!0:(this.scene.remove(t.group),!1))}burst(e,t,n,s,r=6){let a=0;for(let o=0;o<this.sparks.length&&a<r;o++){if(this.sparkLife[o]>0)continue;const l=this.sparks[o];l.position.set(e+(Math.random()-.5)*.3,t,n+(Math.random()-.5)*.3),l.material.color.set(s),l.material.emissive.set(s),this.sparkLife[o]=.35+Math.random()*.25,l.visible=!0,a++}}syncLabels(e){const t=this.project(oc(),1.8,0);if(this.coreLabel.style.transform=`translate(${t.x}px, ${t.y}px)`,this.coreLabel.textContent=e.coreLabel,this.coreLabel.dataset.tip=e.coreTip,e.hover&&e.hoverLabel){const s=this.project(ji(e.hover.col),1.1,zt(e.hover.lane));this.hoverLabel.style.display="block",this.hoverLabel.style.transform=`translate(${s.x}px, ${s.y}px)`,this.hoverLabel.textContent=e.hoverLabel}else this.hoverLabel.style.display="none";const n=new Set;for(const s of e.enemies){n.add(s.uid);let r=this.hpNodes.get(s.uid);r||(r=document.createElement("div"),r.className="hpbar",r.innerHTML="<i></i>",this.labels.append(r),this.hpNodes.set(s.uid,r));const a=this.project(yn(s.x),s.id==="boss"?2.1:1.05,zt(s.lane));r.style.transform=`translate(${a.x}px, ${a.y}px)`;const o=r.querySelector("i");o.style.width=`${Math.max(0,s.hp/s.maxHp*100)}%`}for(const[s,r]of this.hpNodes)n.has(s)||(r.remove(),this.hpNodes.delete(s));for(;this.floaterNodes.length<e.floaters.length;){const s=document.createElement("div");s.className="floater",this.labels.append(s),this.floaterNodes.push({el:s,life:1})}this.floaterNodes.forEach((s,r)=>{const a=e.floaters[r];if(!a){s.el.style.display="none";return}const o=this.project(yn(a.x),1.2+(.9-a.life)*.4,zt(Ys(a.y)));s.el.style.display="block",s.el.style.color=a.color,s.el.style.fontSize=`${Math.round(16*a.scale)}px`,s.el.textContent=a.text,s.el.style.transform=`translate(${o.x}px, ${o.y}px)`})}frameCamera(e){const n=this.width/Math.max(1,this.height)<1,s=!n&&this.height<520,r=n?64:s?42:40;this.camera.fov!==r&&(this.camera.fov=r,this.camera.updateProjectionMatrix());const a=e*.012,o=n?15.2:s?8:8.2,l=n?16.4:s?9.3:9.1;this.camera.position.set($n*.46+this.pan.x+this.sway.x*.35+(Math.random()-.5)*a,o+this.sway.y*.2+(Math.random()-.5)*a,l+this.pan.z);const c=n?.34:s?.4:.46;this.camera.lookAt($n*c+this.pan.x*.25,.2,this.pan.z*.2)}project(e,t,n){const s=new N(e,t,n).project(this.camera);return{x:(s.x*.5+.5)*this.width,y:(-s.y*.5+.5)*this.height}}}function cc(i,e,t){return Math.max(e,Math.min(t,i))}function Ys(i){let e=0,t=1/0;for(let n=0;n<5;n++){const s=Math.abs(Ii(n)-i);s<t&&(t=s,e=n)}return e}const vu="bytebots-cyber-fusion-v1",uc={crystals:0,discovered:[],upgrades:{damage:0,coreHp:0,startEnergy:0,energySpeed:0,crit:0},lastChestAt:Date.now(),starterChestClaimed:!1,lang:"ru",muted:!1,bestWave:0,endlessUnlocked:!1,noAds:!1,permX2:!1,autoCollect:!1,adSkip:0,speedX2Unlocked:!1,runs:0,tutorialCompleted:!1};function Dg(){try{const i=localStorage.getItem(vu);if(!i)return Qa();const e=JSON.parse(i);return Su(e)}catch{return Qa()}}function xu(i){localStorage.setItem(vu,JSON.stringify(i))}function Qa(){return{...uc,upgrades:{...uc.upgrades},discovered:[],lastChestAt:Date.now()}}function Su(i){const e=Qa(),t={...e.upgrades,...i.upgrades??{}};Object.keys(t).forEach(s=>{t[s]=Math.max(0,Math.floor(Number(t[s])||0))});const n=i.lang==="en"||i.lang==="tr"||i.lang==="ru"?i.lang:"ru";return{...e,...i,upgrades:t,lang:n,discovered:Array.isArray(i.discovered)?i.discovered:[],crystals:Math.max(0,Math.floor(Number(i.crystals)||0)),lastChestAt:Number(i.lastChestAt)||Date.now(),starterChestClaimed:!!i.starterChestClaimed,muted:!!i.muted,bestWave:Math.max(0,Math.floor(Number(i.bestWave)||0)),endlessUnlocked:!!i.endlessUnlocked,noAds:!!i.noAds,permX2:!!i.permX2,autoCollect:!!i.autoCollect,adSkip:Math.max(0,Math.floor(Number(i.adSkip)||0)),speedX2Unlocked:!!i.speedX2Unlocked,runs:Math.max(0,Math.floor(Number(i.runs)||0)),tutorialCompleted:!!i.tutorialCompleted}}const Ig=480*60*1e3,Ug=2e4;function Eo(i,e=Date.now()){const t=i.starterChestClaimed?0:40,n=Math.min(Ig,Math.max(0,e-i.lastChestAt)),s=Math.floor(n/Ug);return t+s}const dc={noAds:"no_ads",starterPack:"starter_pack",permX2:"perm_x2",autoCollect:"auto_collect",adSkip:"ad_skip",crystalsSmall:"crystals_small",crystalsLarge:"crystals_large"};class Ng{constructor(){se(this,"mode","local");se(this,"langHint");se(this,"sdk",null);se(this,"player",null);se(this,"payments",null);se(this,"leaderboards",null);se(this,"pauseHandlers",[]);se(this,"adUi",null);se(this,"gameplay",!1)}setAdUi(e){this.adUi=e}onPlatformPause(e){this.pauseHandlers.push(e)}async init(){if(!window.YaGames){this.mode="local";return}try{this.sdk=await window.YaGames.init(),this.mode="yandex";const e=this.sdk.environment?.i18n?.lang;e==="ru"||e==="en"||e==="tr"?this.langHint=e:e?.startsWith("tr")?this.langHint="tr":e?.startsWith("en")?this.langHint="en":this.langHint="ru",this.sdk.on?.("game_api_pause",()=>this.emitPause(!0)),this.sdk.on?.("game_api_resume",()=>this.emitPause(!1));try{this.player=await this.sdk.getPlayer({scopes:!1})}catch{this.player=null}try{this.payments=await this.sdk.getPayments?.({signed:!1})??null}catch{this.payments=null}try{this.leaderboards=await this.sdk.getLeaderboards?.()??null}catch{this.leaderboards=null}try{await this.sdk.adv.showBannerAdv?.()}catch{}}catch{this.mode="local",this.sdk=null}}ready(){this.sdk?.features?.LoadingAPI?.ready()}gameplayStart(){this.gameplay||(this.gameplay=!0,this.sdk?.features?.GameplayAPI?.start())}gameplayStop(){this.gameplay&&(this.gameplay=!1,this.sdk?.features?.GameplayAPI?.stop())}async loadSave(){const e=Dg();if(!this.player)return e;try{const t=await this.player.getData(["save"]);if(t.save&&typeof t.save=="object")return Su(t.save)}catch{}return e}async persist(e){if(xu(e),!!this.player)try{await this.player.setData({save:e},!0)}catch{}}async showRewarded(){return this.mode==="local"||!this.sdk?this.adUi?this.adUi.showRewardedMock():!1:new Promise(e=>{let t=!1;this.gameplayStop(),this.sdk.adv.showRewardedVideo({callbacks:{onRewarded:()=>{t=!0},onClose:()=>{this.gameplayStart(),e(t)},onError:()=>{this.gameplayStart(),e(!1)}}})})}async showInterstitial(){this.mode==="local"||!this.sdk||await new Promise(e=>{this.gameplayStop(),this.sdk.adv.showFullscreenAdv({callbacks:{onClose:()=>{this.gameplayStart(),e()},onError:()=>{this.gameplayStart(),e()}}})})}async purchase(e){if(this.mode==="local"||!this.payments)return!0;try{const t=await this.payments.purchase({id:dc[e]});return t.purchaseToken&&this.payments.consumePurchase&&e!=="noAds"&&e!=="permX2"&&e!=="autoCollect"&&await this.payments.consumePurchase(t.purchaseToken),!0}catch{return!1}}async restorePurchases(){if(!this.payments)return[];try{const e=await this.payments.getPurchases(),t=[];for(const[n,s]of Object.entries(dc))e.some(r=>r.productID===s)&&t.push(n);return t}catch{return[]}}async submitScore(e){if(this.leaderboards)try{await this.leaderboards.setScore("bytebots",Math.max(0,Math.floor(e)))}catch{}}emitPause(e){for(const t of this.pauseHandlers)t(e)}}const nt=new Ng,Vt=new Fu;let he,ee,Kn,Fn,Qe=!0,ia=0,hc=performance.now(),jt=null,Ks="",Mu=!1,Qn=!1,ja=!1,sa=!1,Jt=null;const Fg=document.querySelector("#app");async function Og(){await nt.init(),he=await nt.loadSave(),nt.mode==="yandex"&&nt.langHint&&he.runs===0?he.lang=nt.langHint:localStorage.getItem("bytebots-lang-set")||(he.lang="ru"),Mc(he.lang),Vt.setMuted(he.muted);const i=await nt.restorePurchases();for(const e of i)Eu(e,!1);ee=new $u(he,Vt,{onHud:()=>{Qe=!0},onDiscover:e=>e_(e),onWaveClear:(e,t)=>{he.crystals+=t,Lt(),Qe=!0},onVictory:e=>{he.bestWave=Math.max(he.bestWave,10),he.endlessUnlocked=!0,nt.submitScore(he.bestWave*1e3+he.crystals),Lt(),Qe=!0},onDefeat:()=>{he.bestWave=Math.max(he.bestWave,Math.max(0,ee.wave-1)),nt.submitScore(he.bestWave*1e3+he.crystals),Lt(),Qe=!0},onPerk:()=>{Qe=!0}}),Bg(),kg(),nt.setAdUi({showRewardedMock:Jg,showShopMock:()=>mr("shop")}),nt.onPlatformPause(e=>eo(e)),nt.ready(),requestAnimationFrame(yu)}function Bg(){Fg.innerHTML=`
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
      </div>
    </div>
  `,Kn=document.querySelector("#game"),Fn=new Lg(Kn,document.querySelector("#labels")),to(),hi(),Ru(document.body),pr(!0)}function kg(){window.addEventListener("resize",()=>{to(),pr()}),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>{to(),pr()},80)});const i=()=>Vt.unlock();window.addEventListener("pointerdown",i,{once:!0}),Kn.addEventListener("pointermove",e=>{const t=Kn.getBoundingClientRect();Fn.setPointer((e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5);const n=Fn.pick(e.clientX,e.clientY);if(ee.setHoverTile(n.tile),n.orb!=null&&ee.collectOrbUid(n.orb),Jt&&Jt.id===e.pointerId){const s=e.clientX-Jt.x,r=e.clientY-Jt.y;Math.hypot(s,r)>12&&(Jt.moved=!0),Jt.moved&&!ee.selected&&!ee.dragId&&(Jt.panning=!0,Fn.nudgePan(e.movementX||s,e.movementY||r),Jt.x=e.clientX,Jt.y=e.clientY)}e.pointerType!=="touch"&&n.unit!=null&&!ee.selected?wu(e.clientX,e.clientY,n.unit):n.tile||Ao()}),Kn.addEventListener("pointerdown",e=>{Kn.setPointerCapture(e.pointerId),Jt={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,panning:!1};const t=Fn.pick(e.clientX,e.clientY);ee.setHoverTile(t.tile),t.orb!=null&&ee.collectOrbUid(t.orb)}),Kn.addEventListener("pointerup",e=>zg(e)),Kn.addEventListener("pointercancel",()=>{Jt=null,ee.pointerUp()}),document.addEventListener("visibilitychange",()=>{const e=document.hidden;Vt.setHidden(e||!document.hasFocus()),e&&eo(!0)}),window.addEventListener("blur",()=>{Vt.setHidden(!0),eo(!0)}),window.addEventListener("focus",()=>{document.hidden||Vt.setHidden(!1)}),window.addEventListener("pointerup",()=>{ee.dragId&&(ee.pointerUp(),Qe=!0)})}function zg(i){const e=Fn.pick(i.clientX,i.clientY);ee.setHoverTile(e.tile);const t=Jt;if(Jt=null,t?.panning){ee.pointerUp(),Qe=!0;return}e.orb!=null?ee.collectOrbUid(e.orb):ee.selected||ee.dragId?(e.tile&&ee.tapHovered(),ee.pointerUp()):e.unit!=null?wu(i.clientX,i.clientY,e.unit):Ao(),Qe=!0}function eo(i){ee.screen==="play"&&(ee.paused=i||ee.paused,i&&nt.gameplayStop(),Qe=!0)}function to(){const i=document.querySelector("#stage"),e=To(),t=Math.min(e?1.5:1.75,window.devicePixelRatio||1),n=i.getBoundingClientRect();Fn.resize(Math.max(1,n.width),Math.max(1,n.height),t),Fn.resetPan()}function To(){const i=window.matchMedia("(pointer: coarse)").matches,e=/Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry/i.test(navigator.userAgent);return i||e}function Hg(){return window.innerHeight>window.innerWidth}function us(){return To()&&Hg()&&!Mu}function pr(i=!1){const e=us(),t=document.querySelector("#rotate");if(t){if(e){sa=!0,t.classList.remove("hidden","leaving"),t.innerHTML=`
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
        <h2>${$("rotateTitle")}</h2>
        <p>${$("rotateHint")}</p>
        <button class="textbtn vertical-play" id="playVertical">${$("playVertical")}</button>
      </div>
    `,t.querySelector("#playVertical")?.addEventListener("click",()=>{Vt.unlock(),Mu=!0,pr(),ee.screen==="menu"?vi(!1):Qn&&ee.screen==="play"&&(ee.paused=!1,Qn=!1,nt.gameplayStart()),Qe=!0}),ee.screen==="play"&&!ee.paused&&(ee.paused=!0,Qn=!0,nt.gameplayStop()),Qe=!0;return}if(sa?(t.classList.add("leaving"),window.setTimeout(()=>{us()||t.classList.add("hidden")},360),sa=!1):i||t.classList.add("hidden"),!!To()){if(ee.screen==="menu"&&!ja&&!jt){ja=!0,vi(!1);return}Qn&&ee.screen==="play"&&!jt&&(ee.paused=!1,Qn=!1,nt.gameplayStart(),Qe=!0)}}}function yu(i){const e=Math.min(.05,(i-hc)/1e3);hc=i,ee.syncSave(he),ee.update(e),Fn.render(ee,e),Gg(),requestAnimationFrame(yu)}function Gg(){const i=document.querySelector("#menu"),e=document.querySelector("#hud"),t=document.querySelector("#overlay"),n=document.querySelector("#toast"),s=ee.screen==="play"||ee.screen==="perk"||ee.screen==="victory"||ee.screen==="defeat";i.classList.toggle("hidden",s||jt!==null),e.classList.toggle("hidden",!s),Qe&&s&&bu(),!us()&&(ee.screen==="perk"||ee.screen==="victory"||ee.screen==="defeat"||ee.paused&&!Qn||jt)?(t.classList.remove("hidden"),(Qe||t.childElementCount===0)&&fi()):jt||(t.classList.add("hidden"),t.innerHTML="");const a=!t.classList.contains("hidden");ee.messageT>0&&!a?(n.classList.remove("hidden"),n.textContent=ee.message):n.classList.add("hidden"),t_(),!he.tutorialCompleted&&!ee.tutorial&&ee.wave>=2&&ee.screen!=="menu"&&(he.tutorialCompleted=!0,Lt());const o=document.querySelector("#energyVal");o&&(o.textContent=String(Math.floor(ee.energy))),Qe=!1}function hi(){const i=document.querySelector("#menu"),e=Eo(he);i.innerHTML=`
    <div class="panel">
      <h1>${$("title")}: ${$("subtitle")}</h1>
      <p>${$("tagline")}</p>
      <p>${nt.mode==="yandex"?$("sdkMode"):$("mockMode")} · ${$("crystals")}: ${he.crystals}</p>
      <div class="row">
        <button class="menubtn primary" data-act="play">${$("play")}</button>
        <button class="menubtn" data-act="endless" ${he.endlessUnlocked?"":"disabled"}>${he.endlessUnlocked?$("endless"):$("endlessLocked")}</button>
        <button class="menubtn" data-act="almanac">${$("almanac")}</button>
        <button class="menubtn" data-act="upgrades">${$("upgrades")}</button>
        <button class="menubtn" data-act="shop">${$("shop")}</button>
        <button class="menubtn" data-act="chest">${$("chest")}${e>0?` (${e})`:""}</button>
        <button class="menubtn" data-act="settings">${$("settings")}</button>
      </div>
    </div>
  `,i.querySelectorAll("button").forEach(t=>{t.addEventListener("click",()=>Vg(t.getAttribute("data-act")||""))})}function Vg(i){Vt.unlock(),Vt.click(),i==="play"?vi(!1):i==="endless"&&he.endlessUnlocked?vi(!0):mr(i)}function vi(i,e=!1){jt=null,ja=!0,he.runs+=1,Lt();const t=!i&&(e||!he.tutorialCompleted);ee.startRun(i,t),us()?(ee.paused=!0,Qn=!0):nt.gameplayStart(),Qe=!0,bu()}function bu(){const i=document.querySelector("#hud"),e=ee.endless?Math.max(10,ee.wave):10,t=Math.min(100,ee.wave/e*100);i.innerHTML=`
    <div class="topbar">
      <div class="logo"><b>ByteBots</b><span>CYBER FUSION</span></div>
      <div class="stat" data-tip="${$("tipEnergy")}">⚡ <span id="energyVal">${Math.floor(ee.energy)}</span><small>${$("energy")}</small></div>
      <div class="stat" data-tip="${$("tipCrystals")}">💎 <span>${he.crystals}</span></div>
      <div class="wavebox" data-tip="${$("tipWave")}">
        <div class="label"><span>${$("wave")}</span><span>${ee.wave}/${ee.endless?"∞":"10"}</span></div>
        <div class="bar"><i style="width:${t}%"></i></div>
      </div>
      <button class="iconbtn" data-act="speed" data-tip="${$("tipSpeed")}">${ee.speed>1?"×2":"×1"}</button>
      <button class="iconbtn" data-act="mute" data-tip="${$("tipMute")}">${he.muted?"🔇":"🔊"}</button>
      <button class="iconbtn" data-act="help" data-tip="${$("tipHelp")}">?</button>
      <button class="iconbtn" data-act="pause" data-tip="${$("tipPause")}">❚❚</button>
    </div>
    <div class="cards" id="cards"></div>
    <div class="bottombar">
      <button class="textbtn" data-act="almanac" data-tip="${$("tipAlmanac")}" ${ee.almanacUnlocked()?"":"disabled"}>${$("almanac")}</button>
      <button class="textbtn" data-act="upgrades" data-tip="${$("tipUpgrades")}">${$("upgrades")}</button>
      <button class="textbtn" data-act="shop" data-tip="${$("tipShop")}">${$("shop")}</button>
      <button class="textbtn" data-act="chest" data-tip="${$("tipChest")}">${$("chest")}</button>
      <div class="hint">${$("tutorial")}</div>
    </div>
  `;const n=i.querySelector("#cards");for(const r of mc){const a=Ct[r],o=!ee.unitUnlocked(r),l=document.createElement("button");l.className=`card${ee.selected===r?" active":""}${o?" locked":""}${ee.guideStep===1&&r==="energy"?" pulse":""}${ee.guideStep===2&&r==="pulse"?" pulse":""}${ee.guideStep===4&&r==="pulse"?" pulse":""}`,l.disabled=o||ee.energy<a.cost&&ee.selected!==r,l.dataset.tip=Au(r);const c=o?`<em class="lock">${$(r==="firewall"?"lockWave2":"lockWave3")}</em>`:"";l.innerHTML=`<canvas width="64" height="64"></canvas><div class="meta"><b>${di(r)}</b><span>⚡ ${a.cost}</span>${c}</div>`;const u=l.querySelector("canvas");yc(u,r),l.addEventListener("pointerdown",m=>{m.preventDefault(),ee.selected===r?ee.select(r):ee.beginDrag(r),Qe=!0}),n.appendChild(l)}const s=document.createElement("button");s.className=`card recycle${ee.selected==="recycle"?" active":""}`,s.dataset.tip=$("tipRecycle"),s.innerHTML=`<div class="meta"><b>${$("recycle")}</b><span>♻</span></div>`,s.title=$("recycleHint"),s.addEventListener("pointerdown",r=>{r.preventDefault(),ee.select("recycle"),Qe=!0}),n.appendChild(s),i.querySelectorAll("[data-act]").forEach(r=>{r.addEventListener("click",()=>Wg(r.getAttribute("data-act")||""))}),Ru(i)}function Wg(i){Vt.click(),i==="mute"?(he.muted=!he.muted,Vt.setMuted(he.muted),Lt(),Qe=!0):i==="help"?mr("help"):i==="pause"?(ee.paused=!ee.paused,ee.paused?nt.gameplayStop():nt.gameplayStart(),Qe=!0):i==="speed"?Xg():mr(i)}async function Xg(){if(ee.speed>1){ee.speed=1,Qe=!0;return}if(he.permX2||he.speedX2Unlocked||nt.mode==="local"){he.speedX2Unlocked=!0,ee.speed=2,Lt(),Qe=!0;return}await yr()&&(he.speedX2Unlocked=!0,ee.speed=2,Lt()),Qe=!0}function fi(){const i=document.querySelector("#overlay");if(jt){i.innerHTML=qg(jt),Yg(i);return}if(ee.paused&&ee.screen==="play"){i.innerHTML=`<div class="panel"><h2>${$("pause")}</h2><div class="row"><button class="menubtn primary" data-act="resume">${$("resume")}</button><button class="menubtn" data-act="menu">${$("toMenu")}</button></div></div>`,i.querySelector("[data-act=resume]")?.addEventListener("click",()=>{ee.paused=!1,nt.gameplayStart(),Qe=!0}),i.querySelector("[data-act=menu]")?.addEventListener("click",fc);return}if(ee.screen==="perk"){i.innerHTML=`
      <div class="perkbar">
        <h2>${$("perkTitle")}</h2>
        <p>${$("perkHint")}</p>
        <div class="perks">
          ${ee.perkOffer.map(e=>`<button class="perk" data-perk="${e}" data-tip="${$(`perkDesc.${e}`)}"><b>${$(`perk.${e}`)}</b><span>${$(`perkDesc.${e}`)}</span></button>`).join("")}
        </div>
        <div class="row" style="margin-top:12px">
          <button class="menubtn" data-act="reroll">${$("reroll")}</button>
          <button class="menubtn" data-act="takeall">${nt.mode==="local"?$("takeAll"):$("takeAllAd")}</button>
        </div>
      </div>
    `,i.querySelectorAll("[data-perk]").forEach(e=>{e.addEventListener("click",()=>{ee.takePerks([e.getAttribute("data-perk")]),Qe=!0})}),i.querySelector("[data-act=reroll]")?.addEventListener("click",()=>void Kg()),i.querySelector("[data-act=takeall]")?.addEventListener("click",()=>void Zg());return}if(ee.screen==="victory"||ee.screen==="defeat"){const e=ee.screen==="victory";i.innerHTML=`
      <div class="panel">
        <h2>${$(e?"victory":"defeat")}</h2>
        <p>${$(e?"victoryText":"defeatText")}</p>
        <p>${$("crystalsGain")}: ${ee.crystalsEarned}</p>
        <div class="row">
          ${e?`<button class="menubtn primary" data-act="endless">${$("continueEndless")}</button>`:""}
          <button class="menubtn" data-act="retry">${$("retry")}</button>
          <button class="menubtn" data-act="menu">${$("toMenu")}</button>
        </div>
      </div>
    `,i.querySelector("[data-act=endless]")?.addEventListener("click",()=>vi(!0)),i.querySelector("[data-act=retry]")?.addEventListener("click",()=>vi(ee.endless)),i.querySelector("[data-act=menu]")?.addEventListener("click",fc)}}function qg(i){if(i==="almanac")return`<div class="modal"><h2>${$("almanacTitle")}</h2><p>${$("almanacHint")}</p><div class="grid2">${gc.map($g).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${$("close")}</button></div></div>`;if(i==="upgrades"){const e=["damage","coreHp","startEnergy","energySpeed","crit"];return`<div class="modal"><h2>${$("upgradesTitle")}</h2><p>${$("upgradesHint")}</p><div class="grid2">${e.map(t=>{const n=he.upgrades[t],s=xc[t],r=Sc(t,n);return`<div class="entry"><b>${Wu(t)}</b><small>Lv ${n}/${s}</small><div class="row"><button class="menubtn" data-up="${t}" ${n>=s||he.crystals<r?"disabled":""}>${n>=s?$("maxed"):`${$("buy")} · ${r}💎`}</button></div></div>`}).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${$("close")}</button></div></div>`}if(i==="shop")return`<div class="modal"><h2>${$("shopTitle")}</h2><p>${$("shopHint")}</p><div class="grid2">${zu.map(e=>{const t=e.id==="noAds"&&he.noAds||e.id==="permX2"&&he.permX2||e.id==="autoCollect"&&he.autoCollect;return`<div class="entry"><b>${Xu(e.id)}</b><small>${$(`shopDesc.${e.id}`)}</small><div class="row"><button class="menubtn" data-shop="${e.id}" ${t?"disabled":""}>${t?$("owned"):`${e.yans} Yan`}</button></div></div>`}).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${$("close")}</button></div></div>`;if(i==="chest"){const e=Eo(he);return`<div class="modal"><h2>${$("chestTitle")}</h2><p>${$("chestHint")}</p><p>${e>0?`${$("chestReady")}: ${e}💎`:$("chestEmpty")}</p>${he.starterChestClaimed?"":`<p>${$("starterChest")}</p>`}<div class="row"><button class="menubtn primary" data-act="claim" ${e<=0?"disabled":""}>${$("claim")}</button><button class="menubtn" data-act="claim2" ${e<=0?"disabled":""}>${$("claimX2")}</button><button class="menubtn" data-close>${$("close")}</button></div></div>`}return i==="help"?`<div class="modal help"><h2>${$("helpTitle")}</h2><p>${$("helpBody")}</p><p>${$("helpControls")}</p><div class="help-grid"><div>⚡ ${$("energy")}</div><div>${$("coreHud")}</div><div>${$("fusionReady")}</div><div>${$("recycle")}</div></div><div class="row modal-actions"><button class="menubtn primary" data-act="replay">${$("replayTutorial")}</button><button class="menubtn" data-close>${$("close")}</button></div></div>`:`<div class="modal"><h2>${$("settings")}</h2><div class="row">
    <button class="menubtn" data-lang="ru">RU</button>
    <button class="menubtn" data-lang="en">EN</button>
    <button class="menubtn" data-lang="tr">TR</button>
    <button class="menubtn" data-act="mute">${he.muted?$("muted"):$("unmuted")}</button>
    <button class="menubtn" data-act="replay">${$("replayTutorial")}</button>
    <button class="menubtn" data-close>${$("close")}</button>
  </div></div>`}function $g(i){const e=he.discovered.includes(i),t=Ct[i],n=t.parents?`${di(t.parents[0])} + ${di(t.parents[1])}`:"";return e?`<div class="entry"><b>${di(i)}</b><small>${$("recipe")}: ${n}</small><small>${$("hp")} ${t.hp} · ${$("dmg")} ${t.damage}</small><div class="recipe-icons"><canvas data-unit="${t.parents?.[0]??""}" width="40" height="40"></canvas><span>+</span><canvas data-unit="${t.parents?.[1]??""}" width="40" height="40"></canvas><span>→</span><canvas data-unit="${i}" width="40" height="40"></canvas></div></div>`:`<div class="entry locked"><b>???</b><small>${$("locked")}</small></div>`}function Yg(i){i.querySelectorAll("canvas[data-unit]").forEach(e=>{const t=e.dataset.unit;t&&yc(e,t)}),i.querySelector("[data-close]")?.addEventListener("click",()=>{jt=null,ee.screen==="play"&&(ee.paused=!1,nt.gameplayStart()),Qe=!0,ee.screen==="menu"&&hi()}),i.querySelectorAll("[data-lang]").forEach(e=>{e.addEventListener("click",()=>{he.lang=e.getAttribute("data-lang"),localStorage.setItem("bytebots-lang-set","1"),Mc(he.lang),Lt(),Qe=!0,hi(),fi()})}),i.querySelector("[data-act=replay]")?.addEventListener("click",()=>{jt=null,vi(!1,!0)}),i.querySelector("[data-act=mute]")?.addEventListener("click",()=>{he.muted=!he.muted,Vt.setMuted(he.muted),Lt(),fi()}),i.querySelectorAll("[data-up]").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-up"),n=Sc(t,he.upgrades[t]);he.upgrades[t]>=xc[t]||he.crystals<n||(he.crystals-=n,he.upgrades[t]+=1,Lt(),Vt.click(),fi(),hi())})}),i.querySelectorAll("[data-shop]").forEach(e=>{e.addEventListener("click",()=>void Qg(e.getAttribute("data-shop")))}),i.querySelector("[data-act=claim]")?.addEventListener("click",()=>Tu(1)),i.querySelector("[data-act=claim2]")?.addEventListener("click",()=>void jg())}function mr(i){jt=i,ee.screen==="play"&&(ee.paused=!0,nt.gameplayStop()),Qe=!0,document.querySelector("#overlay").classList.remove("hidden"),fi()}function fc(){ee.screen="menu",ee.paused=!1,Qn=!1,jt=null,nt.gameplayStop(),Qe=!0,hi(),he.noAds||nt.showInterstitial()}async function Kg(){await yr()&&ee.rerollPerks(),Qe=!0}async function Zg(){nt.mode!=="local"&&!await yr()||(ee.takePerks([...ee.perkOffer]),Qe=!0)}async function yr(){return he.adSkip>0?(he.adSkip-=1,Lt(),!0):nt.showRewarded()}function Jg(){return new Promise(i=>{const e=document.querySelector("#overlay");e.classList.remove("hidden");let t=1.5;e.innerHTML=`<div class="modal adbox"><h2>${$("adTitle")}</h2><p>${$("adWait")} <b id="adLeft">1.5</b>s</p><button class="menubtn" data-skip ${he.adSkip>0?"":"disabled"}>${$("adSkip")}</button></div>`;const n=e.querySelector("#adLeft"),s=window.setInterval(()=>{t-=.1,n.textContent=Math.max(0,t).toFixed(1),t<=0&&(window.clearInterval(s),i(!0),Qe=!0)},100);e.querySelector("[data-skip]")?.addEventListener("click",()=>{he.adSkip<=0||(he.adSkip-=1,Lt(),window.clearInterval(s),i(!0),Qe=!0)})})}async function Qg(i){await nt.purchase(i)&&(Eu(i,!0),Lt(),Vt.pickup(),fi(),hi())}function Eu(i,e){i==="noAds"&&(he.noAds=!0),i==="permX2"&&(he.permX2=!0,he.speedX2Unlocked=!0),i==="autoCollect"&&(he.autoCollect=!0),e&&(i==="starterPack"&&(he.crystals+=80,he.adSkip+=1),i==="adSkip"&&(he.adSkip+=3),i==="crystalsSmall"&&(he.crystals+=120),i==="crystalsLarge"&&(he.crystals+=450))}function Tu(i){const e=Eo(he);e<=0||(he.crystals+=e*i,he.starterChestClaimed=!0,he.lastChestAt=Date.now(),Lt(),Vt.pickup(),fi(),hi())}async function jg(){await yr()&&Tu(2)}function e_(i){he.discovered.includes(i)||(he.discovered.push(i),Lt())}function Lt(){xu(he),nt.persist(he)}function Au(i){const e=Ct[i],t=e.parents?$("roleHybrid"):$(`role${i[0].toUpperCase()}${i.slice(1)}`);return`${di(i)}. ${t} HP ${e.hp}. ${$("dmg")} ${e.damage}. ${$("fusionHint")}`}function wu(i,e,t){const n=ee.units.find(s=>s.uid===t);n&&no(Au(n.id),i,e)}function no(i,e,t){const n=document.querySelector("#tooltip");if(!n)return;n.textContent=i,n.classList.remove("hidden");const s=document.querySelector("#stage").getBoundingClientRect();n.style.left=`${Math.min(s.width-240,Math.max(8,e-s.left+12))}px`,n.style.top=`${Math.min(s.height-80,Math.max(8,t-s.top+12))}px`}function Ao(){document.querySelector("#tooltip")?.classList.add("hidden")}function Ru(i){i.querySelectorAll("[data-tip]").forEach(e=>{e.addEventListener("pointerenter",t=>{t.pointerType!=="touch"&&no(e.dataset.tip||"",t.clientX,t.clientY)}),e.addEventListener("pointerleave",()=>Ao()),e.addEventListener("pointerdown",t=>{t.pointerType==="touch"&&(window.clearTimeout(ia),ia=window.setTimeout(()=>no(e.dataset.tip||"",t.clientX,t.clientY),420))}),e.addEventListener("pointerup",()=>window.clearTimeout(ia))})}function t_(){const i=document.querySelector("#guide"),e=document.querySelector("#tip");if(!i||!e)return;const t=ee.guideStep===1?"guide1":ee.guideStep===2?"guide2":ee.guideStep===3?"guide3":ee.guideStep===4?"guide4":"",n=ee.screen==="play"&&t&&!jt&&!us()?`${he.lang}:${t}`:"";n&&n!==Ks?(Ks=n,i.classList.remove("hidden"),i.innerHTML=`<p>${$(t)}</p><button class="menubtn" id="skipGuide">${$("skipTutorial")}</button>`,i.querySelector("#skipGuide")?.addEventListener("click",()=>{ee.skipTutorial(),he.tutorialCompleted=!0,Lt(),Ks="",Qe=!0})):n||(Ks="",i.classList.add("hidden")),ee.tip&&ee.screen==="play"&&!t?(e.classList.remove("hidden"),e.textContent=ee.tip):e.classList.add("hidden")}Og();
