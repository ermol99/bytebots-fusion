var Nh=Object.defineProperty;var Fh=(i,e,t)=>e in i?Nh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ee=(i,e,t)=>Fh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();class Oh{constructor(){ee(this,"ctx",null);ee(this,"master",null);ee(this,"muted",!1);ee(this,"hiddenMute",!1)}unlock(){const e=this.ensure();e.state==="suspended"&&e.resume()}setMuted(e){this.muted=e,this.applyGain()}setHidden(e){this.hiddenMute=e,this.applyGain(),e?this.ctx?.suspend().catch(()=>{}):this.muted||this.ctx?.resume().catch(()=>{})}click(){this.tone(620,.05,"square",.04)}shoot(){this.tone(880,.06,"sawtooth",.035,420)}freeze(){this.tone(520,.12,"sine",.04,180)}zap(){this.noise(.08,.05),this.tone(1400,.07,"square",.03,400)}fusion(){this.tone(392,.08,"triangle",.05),this.tone(523,.1,"triangle",.05,void 0,.07),this.tone(784,.16,"triangle",.05,void 0,.14)}pickup(){this.tone(980,.08,"sine",.05,1400)}explosion(){this.noise(.18,.08),this.tone(140,.16,"sawtooth",.05,50)}waveClear(){this.tone(523,.1,"triangle",.05),this.tone(659,.12,"triangle",.05,void 0,.1),this.tone(784,.18,"triangle",.05,void 0,.2)}bossAlarm(){this.tone(220,.18,"square",.05),this.tone(180,.22,"square",.05,void 0,.2)}place(){this.tone(340,.07,"triangle",.04,220)}ensure(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.applyGain()}return this.ctx}applyGain(){this.master&&(this.master.gain.value=this.muted||this.hiddenMute?0:.9)}tone(e,t,n,s,r,a=0){if(this.muted||this.hiddenMute)return;const o=this.ensure(),l=o.currentTime+a,c=o.createOscillator(),u=o.createGain();c.type=n,c.frequency.setValueAtTime(e,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(40,r),l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+.01),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.02)}noise(e,t){if(this.muted||this.hiddenMute)return;const n=this.ensure(),s=n.createBuffer(1,Math.floor(n.sampleRate*e),n.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=Math.random()*2-1;const a=n.createBufferSource(),o=n.createGain(),l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=900,a.buffer=s,o.gain.value=t,a.connect(l),l.connect(o),o.connect(this.master),a.start()}}const Rr=5,la=1e3,Cl=150,Bh=3.2,kh=.45,Ei=["energy","crystal","pulse","sniper","boxer","saw","firewall","cryo","tesla","dj"],ou={energy:1,pulse:1,crystal:2,firewall:2,boxer:2,cryo:3,tesla:3,saw:3,sniper:4,dj:4},zh={damage:0,fireRate:0,range:0,projectile:"none",slow:0,slowTime:0,chain:0,splash:!1,freeze:0,genInterval:0,genAmount:0,blocks:!1,contactZap:!1,contactSlow:!1,melee:!1,aoe:!1,pierce:!1,reflect:0,auraSpeed:0,auraDamage:0,knockback:0,crystal:!1};function wn(i,e){return{id:i,...zh,...e}}const lt={energy:wn("energy",{cost:50,hp:180,genInterval:6.4,genAmount:25,color:"#ffd23a",accent:"#fff3a8",role:"eco"}),crystal:wn("crystal",{cost:75,hp:200,genInterval:7.6,genAmount:10,crystal:!0,color:"#7dffb2",accent:"#e8fff4",role:"eco"}),pulse:wn("pulse",{cost:100,hp:220,damage:22,fireRate:.72,range:980,projectile:"plasma",color:"#2ee6ff",accent:"#d4fbff",role:"ranged"}),sniper:wn("sniper",{cost:150,hp:200,damage:46,fireRate:1.45,range:1400,projectile:"laser",pierce:!0,color:"#b6ff4a",accent:"#f4ffd0",role:"ranged"}),boxer:wn("boxer",{cost:100,hp:340,damage:34,fireRate:.48,range:175,melee:!0,knockback:34,color:"#ff6a3a",accent:"#ffd0b0",role:"melee"}),saw:wn("saw",{cost:125,hp:300,damage:16,fireRate:.38,range:150,melee:!0,aoe:!0,color:"#ff4f8a",accent:"#ffd0e4",role:"melee"}),firewall:wn("firewall",{cost:75,hp:720,blocks:!0,reflect:10,color:"#ff9a3c",accent:"#ffe0b0",role:"tank"}),cryo:wn("cryo",{cost:125,hp:240,damage:14,fireRate:1.15,range:980,projectile:"frost",slow:.45,slowTime:2.2,splash:!0,color:"#7af0d8",accent:"#e8fff8",role:"control"}),tesla:wn("tesla",{cost:150,hp:230,damage:30,fireRate:1.35,range:280,chain:3,color:"#e056ff",accent:"#ffd0ff",role:"control"}),dj:wn("dj",{cost:125,hp:230,damage:8,fireRate:2.6,range:190,aoe:!0,auraSpeed:.35,auraDamage:.2,color:"#ff5ad6",accent:"#ffe08a",role:"support"})},Hh={"energy+energy":"superReactor","pulse+pulse":"doublePlasma","firewall+firewall":"titanShield","cryo+cryo":"absoluteZero","tesla+tesla":"thunderSpire","energy+pulse":"combatGenerator","energy+firewall":"energyShield","cryo+energy":"cryoReactor","energy+tesla":"teslaGenerator","firewall+pulse":"armorTurret","cryo+pulse":"cryoBlaster","pulse+tesla":"plasmaArc","cryo+firewall":"iceWall","firewall+tesla":"shockBarrier","cryo+tesla":"stormPrism"},lu=[],cu={};for(let i=0;i<Ei.length;i++)for(let e=i;e<Ei.length;e++){const t=Ei[i],n=Ei[e],s=uu(t,n),r=Hh[s]??`hyb_${s.replace("+","_")}`;lu.push(r),cu[s]=r,lt[r]=Gh(r,t,n)}function Gh(i,e,t){const n=lt[e],s=lt[t],r=e===t,a=Math.round((n.damage+s.damage)*(r?1.2:.92)+(n.damage||s.damage?6:0)),o=n.fireRate||99,l=s.fireRate||99,c=a>0||n.chain||s.chain||n.melee||s.melee?Math.max(.28,Math.min(o,l)*(r?.78:.9)):0;return{id:i,cost:n.cost+s.cost,hp:Math.round((n.hp+s.hp)*(r?.78:.64)),damage:a,fireRate:c,range:Math.max(n.range,s.range,n.melee||s.melee?180:0),projectile:n.pierce||s.pierce?"laser":n.projectile!=="none"?n.projectile:s.projectile,slow:Math.max(n.slow,s.slow),slowTime:Math.max(n.slowTime,s.slowTime),chain:n.chain+s.chain+(r&&n.chain?2:0),splash:n.splash||s.splash||n.aoe||s.aoe,freeze:Math.max(n.freeze,s.freeze,r&&n.slow?.45:0),genInterval:n.genInterval&&s.genInterval?Math.min(n.genInterval,s.genInterval)*.72:n.genInterval||s.genInterval?(n.genInterval||s.genInterval)*1.05:0,genAmount:Math.max(n.genAmount,s.genAmount)+(r&&n.genAmount?15:n.genAmount&&s.genAmount?8:0),blocks:n.blocks||s.blocks,contactZap:n.contactZap||s.contactZap||n.chain>0||s.chain>0,contactSlow:n.contactSlow||s.contactSlow||n.slow>0||s.slow>0,color:Vh(n.color,s.color),accent:n.accent,parents:[e,t],role:"hybrid",melee:n.melee||s.melee,aoe:n.aoe||s.aoe||n.splash||s.splash,pierce:n.pierce||s.pierce,reflect:Math.max(n.reflect,s.reflect)+(n.blocks||s.blocks?4:0),auraSpeed:Math.max(n.auraSpeed,s.auraSpeed)*(r&&n.auraSpeed?1.28:n.auraSpeed||s.auraSpeed?1.1:0),auraDamage:Math.max(n.auraDamage,s.auraDamage)*(r&&n.auraDamage?1.25:n.auraDamage||s.auraDamage?1.08:0),knockback:Math.max(n.knockback,s.knockback),crystal:n.crystal||s.crystal}}function Vh(i,e){const t=Pl(i),n=Pl(e);return`#${t.map((s,r)=>Math.round((s+n[r])/2).toString(16).padStart(2,"0")).join("")}`}function Pl(i){return[1,3,5].map(e=>parseInt(i.slice(e,e+2),16))}function uu(i,e){return[i,e].sort().join("+")}function ui(i){return Ei.includes(i)}function bi(i,e){return!ui(i)||!ui(e)?null:cu[uu(i,e)]??null}const gi={bug:{id:"bug",hp:70,shield:0,speed:34,damage:18,reward:4,scale:1},spam:{id:"spam",hp:95,shield:80,speed:26,damage:22,reward:7,scale:1.05},miner:{id:"miner",hp:320,shield:0,speed:16,damage:34,reward:12,scale:1.18},boss:{id:"boss",hp:2100,shield:0,speed:12,damage:70,reward:40,scale:1.85},minibug:{id:"minibug",hp:36,shield:0,speed:42,damage:10,reward:2,scale:.72},sprinter:{id:"sprinter",hp:42,shield:0,speed:64,damage:14,reward:5,scale:.92},hacker:{id:"hacker",hp:110,shield:0,speed:28,damage:16,reward:8,scale:1},swarm:{id:"swarm",hp:150,shield:0,speed:22,damage:20,reward:9,scale:1.12}},Wh=["turretDamage","cryoSplash","energyDrop","fusionCooldown","chainPlus","droneRecharge","coreHeal","critChance"],hu={damage:10,coreHp:10,startEnergy:8,energySpeed:8,crit:8};function du(i,e){return{damage:18,coreHp:16,startEnergy:14,energySpeed:16,crit:20}[i]+e*12}const Xh=[{id:"noAds",yans:49,crystals:0},{id:"starterPack",yans:29,crystals:80},{id:"permX2",yans:39,crystals:0},{id:"autoCollect",yans:25,crystals:0},{id:"adSkip",yans:15,crystals:0},{id:"crystalsSmall",yans:19,crystals:120},{id:"crystalsLarge",yans:59,crystals:450}],Ll={ru:{coreHud:"Ядро сервера: HP",help:"Справка",helpTitle:"Как играть",helpBody:"Энергия → поставь ботов → слей их в гибридов → защити Ядро. Вирусы идут справа налево. Если они пройдут Дронов-Антивирусов, Ядро получит урон.",helpControls:"Выбери карточку, затем клетку. Два базовых бота на одной клетке сливаются. Утиль снимает юнита. Наведи курсор, чтобы увидеть подсказку.",replayTutorial:"Пройти обучение снова",skipTutorial:"Пропустить обучение",lockedWave:"Откроется позже",lockWave2:"Волна 2",lockWave3:"Волна 3",lockWave4:"Волна 4",guide1:"Поставь Энерго-Дрона на подсвеченную клетку — он производит ⚡ энергию",guide2:"Появился вирус! Выбери Пульс-Турель и поставь на ту же дорожку",guide3:"Собери сферу ⚡ (наведи или кликни), чтобы копить энергию",guide4:"Секрет игры — Гибриды! Поставь вторую Пульс-Турель прямо поверх первой, чтобы создать Двойную Плазму!",tipEnergy:"⚡ Энергия — нужна для постройки и слияния ботов. Добывается Энерго-Дронами и из падающих сфер.",tipCore:"Защищай Ядро слева — если вирусы пробьются за Дронов-Антивирусов, игра окончена.",tipCrystals:"Кристаллы копятся за волны и тратятся на постоянные апгрейды базы.",tipSpeed:"Ускоряет бой. В локальном режиме ×2 доступен сразу.",tipPause:"Ставит бой на паузу.",tipMute:"Включает или выключает звук.",tipHelp:"Открывает краткую справку и паузу. Можно заново пройти обучение.",tipAlmanac:"Альманах показывает открытые рецепты гибридов и их характеристики.",tipUpgrades:"Постоянные улучшения базы за кристаллы.",tipShop:"Магазин Янов: наборы, автосбор и кристаллы.",tipChest:"Офлайн-сундук копит кристаллы, пока тебя нет.",tipRecycle:"Утиль снимает бота с клетки и возвращает часть энергии.",tipWave:"Номер текущей волны. Всего 10 волн, затем можно уйти в бесконечный режим.",tipSpam:"Спам-Бот держит щит POP-UP. Сначала сбей щит, потом бей самого бота.",tipDrone:"Дрон-Антивирус промчался по дорожке и смёл вирусов. Второй раз эта дорожка уже без дрона.",tipFusionReady:"Хватает энергии на слияние: поставь совместимого бота поверх другого.",tipPerk:"После волны выбери одно усиление. Оно действует до конца забега.",fusionHint:"Слияние: поставь совместимого базового бота на клетку с другим базовым ботом.",roleEnergy:"Производит сферы энергии. Сам не стреляет.",rolePulse:"Быстро стреляет плазмой по своей дорожке.",roleFirewall:"Прочный щит. Останавливает вирусов на клетке.",roleCryo:"Морозный выстрел бьёт и замедляет дорожку.",roleTesla:"Цепная молния бьёт цель и перескакивает на соседей.",roleHybrid:"Гибрид сильнее базовых ботов и сочетает их роли.",rotateTitle:"Поверни телефон горизонтально",rotateHint:"Так поле боя видно целиком, и игра начнётся сама.",playVertical:"Играть вертикально",playLaunch:"ИГРАТЬ",launchHint:"Коснись экрана — сразу на весь экран и в бой.",launchTap:"Коснись в любом месте",iosHomeTip:"Для идеального полноэкрана на iPhone: Поделиться → На экран «Домой»",tipFullscreen:"Полный экран"},en:{coreHud:"Server Core: HP",help:"Help",helpTitle:"How to play",helpBody:"Energy → place bots → fuse them into hybrids → protect the Core. Viruses march right to left. If they pass the Antivirus Drones, the Core takes damage.",helpControls:"Pick a card, then a tile. Two base bots on one tile fuse. Recycle removes a unit. Hover for a tip.",replayTutorial:"Replay tutorial",skipTutorial:"Skip tutorial",lockedWave:"Unlocks later",lockWave2:"Wave 2",lockWave3:"Wave 3",lockWave4:"Wave 4",guide1:"Place an Energy Drone on the highlighted tile — it produces ⚡ energy",guide2:"A virus appeared! Select Pulse Turret and place it on the same lane",guide3:"Collect the ⚡ orb (hover or click) to build energy",guide4:"The secret is Hybrids! Place a second Pulse Turret on the first one to make Double Plasma!",tipEnergy:"⚡ Energy builds and fuses bots. Energy Drones and falling orbs provide it.",tipCore:"Protect the Core on the left. If viruses get past the Antivirus Drones, the run ends.",tipCrystals:"Crystals come from waves and buy permanent base upgrades.",tipSpeed:"Speeds up combat. ×2 is free in local mode.",tipPause:"Pauses the battle.",tipMute:"Toggles sound.",tipHelp:"Opens a short help sheet and pauses. You can replay the tutorial.",tipAlmanac:"The Almanac shows unlocked hybrid recipes and stats.",tipUpgrades:"Permanent base upgrades bought with crystals.",tipShop:"Yan shop: packs, auto-collect, and crystals.",tipChest:"The offline chest stores crystals while you are away.",tipRecycle:"Recycle removes a bot and refunds part of its energy.",tipWave:"Current wave. There are 10 waves, then endless mode.",tipSpam:"Spam Bot holds a POP-UP shield. Break the shield first.",tipDrone:"An Antivirus Drone swept the lane. That lane has no drone left.",tipFusionReady:"You can fuse: place a compatible bot on top of another.",tipPerk:"After a wave, pick one upgrade. It lasts for the rest of the run.",fusionHint:"Fusion: place a compatible base bot on a tile that already has a base bot.",roleEnergy:"Produces energy orbs. Does not shoot.",rolePulse:"Fast plasma shots down its lane.",roleFirewall:"Tough shield that stops viruses on its tile.",roleCryo:"Frost shots damage and slow the lane.",roleTesla:"Chain lightning hits a target and jumps to neighbors.",roleHybrid:"A hybrid is stronger and combines both parent roles.",rotateTitle:"Turn your phone sideways",rotateHint:"The battlefield fits better, and the match starts by itself.",playVertical:"Play vertically",playLaunch:"PLAY",launchHint:"Tap anywhere for fullscreen and battle.",launchTap:"Tap anywhere",iosHomeTip:"For true fullscreen on iPhone: Share → Add to Home Screen",tipFullscreen:"Fullscreen"},tr:{coreHud:"Sunucu Çekirdeği: HP",help:"Yardım",helpTitle:"Nasıl oynanır",helpBody:"Enerji → bot yerleştir → hibrit birleştir → Çekirdeği koru. Virüsler sağdan sola yürür. Antivirüs Dronlarını geçerlerse Çekirdek hasar alır.",helpControls:"Kartı seç, sonra kareye koy. Aynı karedeki iki temel bot birleşir. Geri dönüşüm birimi kaldırır. İpucu için üzerine gel.",replayTutorial:"Eğitimi yeniden oyna",skipTutorial:"Eğitimi geç",lockedWave:"Sonra açılır",lockWave2:"Dalga 2",lockWave3:"Dalga 3",lockWave4:"Dalga 4",guide1:"Enerji Dronunu parlayan kareye koy — ⚡ enerji üretir",guide2:"Bir virüs belirdi! Nabız Taretini seç ve aynı hatta koy",guide3:"Enerji biriktirmek için ⚡ küreyi topla (üzerine gel veya tıkla)",guide4:"Oyunun sırrı Hibritler! İkinci Nabız Taretini birincinin üstüne koy ve Çifte Plazma yap!",tipEnergy:"⚡ Enerji bot kurmak ve birleştirmek içindir. Enerji Dronları ve düşen küreler sağlar.",tipCore:"Soldaki Çekirdeği koru. Virüsler Antivirüs Dronlarını geçerse oyun biter.",tipCrystals:"Kristaller dalgalardan gelir ve kalıcı geliştirmelerde harcanır.",tipSpeed:"Savaşı hızlandırır. Yerel modda ×2 hemen açıktır.",tipPause:"Savaşı duraklatır.",tipMute:"Sesi açar veya kapatır.",tipHelp:"Kısa yardımı açar ve duraklatır. Eğitimi yeniden oynatabilirsin.",tipAlmanac:"Almanak açılmış hibrit tariflerini ve özelliklerini gösterir.",tipUpgrades:"Kristallerle alınan kalıcı üs geliştirmeleri.",tipShop:"Yan mağazası: paketler, otomatik toplama ve kristaller.",tipChest:"Çevrimdışı sandık sen yokken kristal biriktirir.",tipRecycle:"Geri dönüşüm botu kaldırır ve enerjinin bir kısmını iade eder.",tipWave:"Geçerli dalga. 10 dalga vardır, sonra sonsuz mod açılır.",tipSpam:"Spam Bot POP-UP kalkanı taşır. Önce kalkanı kır.",tipDrone:"Antivirüs Dronu hattı süpürdü. Bu hatta dron kalmadı.",tipFusionReady:"Birleştirme hazır: uyumlu botu diğerinin üstüne koy.",tipPerk:"Dalgadan sonra bir güçlendirme seç. Koşu boyunca sürer.",fusionHint:"Füzyon: uyumlu temel botu, üzerinde temel bot olan kareye koy.",roleEnergy:"Enerji küresi üretir. Ateş etmez.",rolePulse:"Hattına hızlı plazma atar.",roleFirewall:"Karesindeki virüsleri durduran sağlam kalkan.",roleCryo:"Buz atışı hasar verir ve yavaşlatır.",roleTesla:"Zincir yıldırım hedefe vurur ve komşulara sıçrar.",roleHybrid:"Hibrit daha güçlüdür ve iki rolü birleştirir.",rotateTitle:"Telefonu yatay çevir",rotateHint:"Savaş alanı böyle daha iyi görünür ve oyun kendiliğinden başlar.",playVertical:"Dikey oyna",playLaunch:"OYNA",launchHint:"Tam ekran ve savaş için herhangi bir yere dokun.",launchTap:"Herhangi bir yere dokun",iosHomeTip:"iPhone’da tam ekran için: Paylaş → Ana Ekrana Ekle",tipFullscreen:"Tam ekran"}},qh={"unit.crystal":"Кристалл-Майнер","unit.sniper":"Лазер-Снайпер","unit.boxer":"Кибер-Боксёр","unit.saw":"Пила-Блейд","unit.dj":"Буст-Диджей","unit.hyb_crystal_crystal":"Кристальный Карьер","unit.hyb_sniper_sniper":"Рельсотрон","unit.hyb_boxer_boxer":"Чемпион Ринга","unit.hyb_saw_saw":"Двойная Пила","unit.hyb_dj_dj":"Бас-Бустер","unit.hyb_crystal_energy":"Шахтёрский Реактор","unit.hyb_crystal_pulse":"Кристалл-Турель","unit.hyb_crystal_sniper":"Призменный Снайпер","unit.hyb_boxer_crystal":"Рудный Боец","unit.hyb_crystal_saw":"Кристальная Пила","unit.hyb_crystal_firewall":"Кристалл-Бастион","unit.hyb_crystal_cryo":"Морозный Карьер","unit.hyb_crystal_tesla":"Искровой Майнер","unit.hyb_crystal_dj":"Кристалл-Бит","unit.hyb_energy_sniper":"Солнечный Прицел","unit.hyb_pulse_sniper":"Плазма-Рейл","unit.hyb_boxer_sniper":"Снайпер-Хук","unit.hyb_saw_sniper":"Режущий Луч","unit.hyb_firewall_sniper":"Осадный Снайпер","unit.hyb_cryo_sniper":"Крио-Рейл","unit.hyb_sniper_tesla":"Дуговой Снайпер","unit.hyb_dj_sniper":"Лазер-Сет","unit.hyb_boxer_energy":"Боевой Спарринг","unit.hyb_boxer_pulse":"Ракетный Хук","unit.hyb_boxer_saw":"Пила-Хук","unit.hyb_boxer_firewall":"Бронированный Боец","unit.hyb_boxer_cryo":"Ледяной Апперкот","unit.hyb_boxer_tesla":"Шок-Боксёр","unit.hyb_boxer_dj":"Ринг-Диджей","unit.hyb_energy_saw":"Заводская Пила","unit.hyb_pulse_saw":"Плазма-Пила","unit.hyb_firewall_saw":"Бронепила","unit.hyb_cryo_saw":"Морозная Пила","unit.hyb_saw_tesla":"Электропила","unit.hyb_dj_saw":"Диджей-Пила","unit.hyb_dj_energy":"Солнечный Диджей","unit.hyb_dj_pulse":"Бит-Турель","unit.hyb_dj_firewall":"Бас-Стена","unit.hyb_cryo_dj":"Фрост-Микс","unit.hyb_dj_tesla":"Электро-Сет","enemy.sprinter":"Спринт-Глитч","enemy.hacker":"Хакер-Дрон","enemy.swarm":"Рой-Куб",roleEco:"Экономика",roleRanged:"Дальний бой",roleMelee:"Ближний бой",roleTank:"Танк",roleControl:"Контроль",roleSupport:"Поддержка",lockWave4:"Волна 4",fuseWith:"Можно слить с:",fuseConfirm:"Слить",fusePreview:"Превью слияния",bonusGen:"Даёт {n}⚡",bonusCrystal:"Бонус ⚡ за убийства рядом",bonusShot:"Урон {n}",bonusPierce:"Пробивает всю линию, щиты и броню",bonusMelee:"Ближний удар с отбросом",bonusSaw:"Пила режет всех рядом",bonusShield:"Держит линию и отражает урон",bonusFrost:"Морозный взрыв сильно замедляет",bonusTesla:"Молния прыгает по целям",bonusAura:"Аура ускоряет и усиливает соседей"},fu={"unit.crystal":"Crystal Miner","unit.sniper":"Laser Sniper","unit.boxer":"Cyber Boxer","unit.saw":"Saw Blade","unit.dj":"Boost DJ","unit.hyb_crystal_crystal":"Crystal Quarry","unit.hyb_sniper_sniper":"Railgun","unit.hyb_boxer_boxer":"Ring Champ","unit.hyb_saw_saw":"Twin Saw","unit.hyb_dj_dj":"Bass Booster","unit.hyb_crystal_energy":"Mine Reactor","unit.hyb_crystal_pulse":"Crystal Turret","unit.hyb_crystal_sniper":"Prism Sniper","unit.hyb_boxer_crystal":"Ore Brawler","unit.hyb_crystal_saw":"Crystal Saw","unit.hyb_crystal_firewall":"Crystal Bastion","unit.hyb_crystal_cryo":"Frost Quarry","unit.hyb_crystal_tesla":"Spark Miner","unit.hyb_crystal_dj":"Crystal Beat","unit.hyb_energy_sniper":"Solar Sight","unit.hyb_pulse_sniper":"Plasma Rail","unit.hyb_boxer_sniper":"Sniper Hook","unit.hyb_saw_sniper":"Cutting Beam","unit.hyb_firewall_sniper":"Siege Sniper","unit.hyb_cryo_sniper":"Cryo Rail","unit.hyb_sniper_tesla":"Arc Sniper","unit.hyb_dj_sniper":"Laser Set","unit.hyb_boxer_energy":"Combat Sparring","unit.hyb_boxer_pulse":"Rocket Hook","unit.hyb_boxer_saw":"Saw Hook","unit.hyb_boxer_firewall":"Armored Brawler","unit.hyb_boxer_cryo":"Ice Uppercut","unit.hyb_boxer_tesla":"Shock Boxer","unit.hyb_boxer_dj":"Ring DJ","unit.hyb_energy_saw":"Factory Saw","unit.hyb_pulse_saw":"Plasma Saw","unit.hyb_firewall_saw":"Armor Saw","unit.hyb_cryo_saw":"Frost Saw","unit.hyb_saw_tesla":"Electro Saw","unit.hyb_dj_saw":"DJ Saw","unit.hyb_dj_energy":"Solar DJ","unit.hyb_dj_pulse":"Beat Turret","unit.hyb_dj_firewall":"Bass Wall","unit.hyb_cryo_dj":"Frost Mix","unit.hyb_dj_tesla":"Electro Set","enemy.sprinter":"Sprint Glitch","enemy.hacker":"Hacker Drone","enemy.swarm":"Swarm Cube",roleEco:"Economy",roleRanged:"Ranged",roleMelee:"Melee",roleTank:"Tank",roleControl:"Control",roleSupport:"Support",lockWave4:"Wave 4",fuseWith:"Can fuse with:",fuseConfirm:"Fuse",fusePreview:"Fusion preview",bonusGen:"Gives {n}⚡",bonusCrystal:"Bonus ⚡ when nearby enemies fall",bonusShot:"Damage {n}",bonusPierce:"Pierces the whole lane, shields and armor",bonusMelee:"Close punch with knockback",bonusSaw:"Saw shreds nearby enemies",bonusShield:"Holds the lane and reflects damage",bonusFrost:"Frost burst heavily slows",bonusTesla:"Lightning jumps between targets",bonusAura:"Aura speeds up and boosts neighbors"},Xa={"unit.crystal":"Kristal Madenci","unit.sniper":"Lazer Keskin Nişancı","unit.boxer":"Siber Boksör","unit.saw":"Testere Bıçak","unit.dj":"Destek DJ","enemy.sprinter":"Sprint Glitch","enemy.hacker":"Hacker Dron","enemy.swarm":"Sürü Küp",roleEco:"Ekonomi",roleRanged:"Menzil",roleMelee:"Yakın",roleTank:"Tank",roleControl:"Kontrol",roleSupport:"Destek",lockWave4:"Dalga 4",fuseWith:"Birleşebilir:",fuseConfirm:"Birleştir",fusePreview:"Birleşme önizleme",bonusGen:"{n}⚡ verir",bonusCrystal:"Yakındaki ölümlerde bonus ⚡",bonusShot:"Hasar {n}",bonusPierce:"Tüm hattı, kalkanı ve zırhı deler",bonusMelee:"Geri iten yakın yumruk",bonusSaw:"Testere yakındakileri keser",bonusShield:"Hattı tutar ve hasarı yansıtır",bonusFrost:"Don patlaması çok yavaşlatır",bonusTesla:"Şimşek hedefler arasında zıplar",bonusAura:"Aura komşuları hızlandırır ve güçlendirir"};for(const[i,e]of Object.entries(fu))i.startsWith("unit.hyb_")&&!Xa[i]&&(Xa[i]=e);const Dl={ru:qh,en:fu,tr:Xa},$h={title:"Байт-Боты",subtitle:"Гибриды",tagline:"Собери линию, слей гибрид, удержи Серверное Ядро.",play:"В бой",endless:"Бесконечный режим",endlessLocked:"Откроется после волны 10",continueEndless:"Продолжить бесконечно",almanac:"Альманах",upgrades:"Апгрейды",shop:"Магазин",chest:"Сундук",settings:"Настройки",language:"Язык",mute:"Звук",muted:"Без звука",unmuted:"Звук вкл.",close:"Закрыть",back:"Назад",wave:"ВОЛНА",energy:"Энергия",crystals:"Кристаллы",core:"СЕРВЕРНОЕ ЯДРО",recycle:"Утиль",recycleHint:"Снять юнита и вернуть часть энергии",fusionReady:"ГИБРИД",fusionBusy:"Слияние на перезарядке",occupied:"Клетка занята",needEnergy:"Не хватает энергии",hybridBurst:"ГИБРИД!",perkTitle:"Выбери усиление",perkHint:"Одна карта на этот забег",reroll:"Реролл за рекламу",takeAll:"Взять все 3",takeAllAd:"Все 3 за рекламу",victory:"Ядро удержано!",victoryText:"10 волн отражены. Можно уйти в бесконечный режим.",defeat:"Ядро пало",defeatText:"Вирусы прорвали оборону. Кристаллы сохранены.",toMenu:"В меню",retry:"Ещё раз",pause:"Пауза",resume:"Продолжить",speed:"Скорость",unlockX2:"×2 за рекламу",almanacTitle:"Альманах Гибридов",almanacHint:"Слей пару базовых ботов на одной клетке, чтобы открыть рецепт.",locked:"Не открыт",recipe:"Рецепт",hp:"HP",dmg:"Урон",upgradesTitle:"Апгрейды базы",upgradesHint:"Кристаллы с волн и боссов усиливают следующий забег.",buy:"Купить",maxed:"Макс.",chestTitle:"Офлайн-сундук",chestHint:"Кристаллы копятся до 8 часов. Забери и удвой за рекламу.",claim:"Забрать",claimX2:"×2 за рекламу",chestEmpty:"Сундук ещё пуст",chestReady:"Можно забрать",shopTitle:"Магазин Янов",shopHint:"В браузере покупки тестовые. На Яндекс Играх откроется настоящий каталог.",owned:"Куплено",watchAd:"Смотреть рекламу",adTitle:"Реклама",adWait:"Награда через",adSkip:"Пропустить",adDone:"Награда получена",adFail:"Реклама не засчитана",boss:"БОСС-ТРОЯН",antivirus:"Антивирус",droneLaunch:"АНТИВИРУС!",waveClear:"Волна зачищена",endlessWave:"Бесконечная волна",crystalsGain:"Кристаллы",starterChest:"Стартовый сундук готов",mockMode:"Локальный режим",sdkMode:"Яндекс Игры",tutorial:"Выбери бота и поставь на клетку. Два базовых бота на одной клетке сливаются в гибрид.","unit.energy":"Энерго-Дрон","unit.pulse":"Пульс-Турель","unit.firewall":"Фаервол-Щит","unit.cryo":"Крио-Охладитель","unit.tesla":"Тесла-Катушка","unit.superReactor":"Супер-Реактор","unit.doublePlasma":"Двойная Плазма","unit.titanShield":"Титан-Щит","unit.absoluteZero":"Абсолютный Ноль","unit.thunderSpire":"Громовой Шпиль","unit.combatGenerator":"Боевой Генератор","unit.energyShield":"Энерго-Щит","unit.cryoReactor":"Крио-Реактор","unit.teslaGenerator":"Тесла-Генератор","unit.armorTurret":"Броне-Турель","unit.cryoBlaster":"Крио-Бластер","unit.plasmaArc":"Плазма-Дуга","unit.iceWall":"Ледяная Стена","unit.shockBarrier":"Шок-Барьер","unit.stormPrism":"Шторм-Призма","unitDesc.energy":"Периодически создаёт светящиеся сферы энергии.","unitDesc.pulse":"Быстро стреляет плазмой вдоль своей линии.","unitDesc.firewall":"Прочный голографический барьер. Держит врагов.","unitDesc.cryo":"Морозные импульсы бьют и замедляют линию.","unitDesc.tesla":"Цепная молния прыгает на соседних врагов и линии.","enemy.bug":"Баг-Жук","enemy.spam":"Спам-Бот","enemy.miner":"Майнер-Краб","enemy.boss":"Босс-Троян","enemy.minibug":"Мини-баг","perk.turretDamage":"+25% урон турелей","perkDesc.turretDamage":"Все стрелки бьют сильнее до конца забега.","perk.cryoSplash":"Крио-сплэш","perkDesc.cryoSplash":"Лёд задевает соседние линии и наносит урон.","perk.energyDrop":"+150 энергии","perkDesc.energyDrop":"Мгновенный бонус к запасу энергии.","perk.fusionCooldown":"Быстрое слияние","perkDesc.fusionCooldown":"Перезарядка слияния короче на 40%.","perk.chainPlus":"Молния +2 цели","perkDesc.chainPlus":"Цепная молния прыгает ещё на двух врагов.","perk.droneRecharge":"Перезарядка дрона","perkDesc.droneRecharge":"Возвращает один потраченный Антивирус-Дрон.","perk.coreHeal":"Ремонт ядра","perkDesc.coreHeal":"Серверное Ядро восстанавливает 20% HP.","perk.critChance":"+20% крит","perkDesc.critChance":"Шанс двойного урона у всех атак.","up.damage":"Урон базы","up.coreHp":"HP ядра","up.startEnergy":"Стартовая энергия","up.energySpeed":"Скорость энергии","up.crit":"Шанс крита","shop.noAds":"Без рекламы","shop.starterPack":"Стартовый набор","shop.permX2":"Постоянный ×2","shop.autoCollect":"Автосбор энергии","shop.adSkip":"Билеты пропуска","shop.crystalsSmall":"Горсть кристаллов","shop.crystalsLarge":"Сундук кристаллов","shopDesc.noAds":"Отключает межстраничную рекламу.","shopDesc.starterPack":"80 кристаллов и 1 билет пропуска.","shopDesc.permX2":"Скорость ×2 без повторной рекламы.","shopDesc.autoCollect":"Сферы энергии собираются сами.","shopDesc.adSkip":"3 пропуска rewarded-рекламы.","shopDesc.crystalsSmall":"120 кристаллов на апгрейды.","shopDesc.crystalsLarge":"450 кристаллов на апгрейды."},Yh={title:"ByteBots",subtitle:"Cyber Fusion",tagline:"Hold the lanes, fuse a hybrid, keep the Server Core online.",play:"Deploy",endless:"Endless Mode",endlessLocked:"Unlocks after wave 10",continueEndless:"Continue endless",almanac:"Almanac",upgrades:"Upgrades",shop:"Shop",chest:"Chest",settings:"Settings",language:"Language",mute:"Sound",muted:"Muted",unmuted:"Sound on",close:"Close",back:"Back",wave:"WAVE",energy:"Energy",crystals:"Crystals",core:"SERVER CORE",recycle:"Recycle",recycleHint:"Remove a unit and refund part of its energy",fusionReady:"HYBRID",fusionBusy:"Fusion cooling down",occupied:"Tile occupied",needEnergy:"Not enough energy",hybridBurst:"HYBRID!",perkTitle:"Choose an upgrade",perkHint:"One card for this run",reroll:"Reroll with ad",takeAll:"Take all 3",takeAllAd:"Take all 3 with ad",victory:"Core secured!",victoryText:"All 10 waves are down. Endless mode is open.",defeat:"Core breached",defeatText:"The viruses broke through. Crystals are saved.",toMenu:"Menu",retry:"Retry",pause:"Pause",resume:"Resume",speed:"Speed",unlockX2:"Unlock ×2 with ad",almanacTitle:"Hybrid Almanac",almanacHint:"Fuse two base bots on one tile to unlock a recipe.",locked:"Locked",recipe:"Recipe",hp:"HP",dmg:"DMG",upgradesTitle:"Base Upgrades",upgradesHint:"Crystals from waves and bosses strengthen the next run.",buy:"Buy",maxed:"Max",chestTitle:"Offline Chest",chestHint:"Crystals accrue for up to 8 hours. Claim, or double with an ad.",claim:"Claim",claimX2:"×2 with ad",chestEmpty:"Chest is still empty",chestReady:"Ready to claim",shopTitle:"Yan Shop",shopHint:"Browser purchases are simulated. On Yandex Games the real catalog opens.",owned:"Owned",watchAd:"Watch ad",adTitle:"Advertisement",adWait:"Reward in",adDone:"Reward granted",adFail:"Ad was not completed",adSkip:"Skip",boss:"TROJAN BOSS",antivirus:"Antivirus",droneLaunch:"ANTIVIRUS!",waveClear:"Wave cleared",endlessWave:"Endless wave",crystalsGain:"Crystals",starterChest:"Starter chest ready",mockMode:"Local mode",sdkMode:"Yandex Games",tutorial:"Pick a bot and place it on a tile. Two base bots on one tile fuse into a hybrid.","unit.energy":"Energy Drone","unit.pulse":"Pulse Turret","unit.firewall":"Firewall Shield","unit.cryo":"Cryo Cooler","unit.tesla":"Tesla Coil","unit.superReactor":"Super Reactor","unit.doublePlasma":"Double Plasma","unit.titanShield":"Titan Shield","unit.absoluteZero":"Absolute Zero","unit.thunderSpire":"Thunder Spire","unit.combatGenerator":"Combat Generator","unit.energyShield":"Energy Shield","unit.cryoReactor":"Cryo Reactor","unit.teslaGenerator":"Tesla Generator","unit.armorTurret":"Armor Turret","unit.cryoBlaster":"Cryo Blaster","unit.plasmaArc":"Plasma Arc","unit.iceWall":"Ice Wall","unit.shockBarrier":"Shock Barrier","unit.stormPrism":"Storm Prism","unitDesc.energy":"Periodically drops glowing energy orbs.","unitDesc.pulse":"Fast plasma shots down its lane.","unitDesc.firewall":"High-HP holographic barrier that blocks enemies.","unitDesc.cryo":"Frost pulses damage and slow the lane.","unitDesc.tesla":"Chain lightning arcs to nearby foes and lanes.","enemy.bug":"Bug Beetle","enemy.spam":"Spam Bot","enemy.miner":"Miner Crab","enemy.boss":"Trojan Boss","enemy.minibug":"Mini Bug","perk.turretDamage":"+25% turret damage","perkDesc.turretDamage":"All shooters hit harder for the rest of the run.","perk.cryoSplash":"Cryo splash","perkDesc.cryoSplash":"Frost spills into adjacent lanes and deals damage.","perk.energyDrop":"+150 energy","perkDesc.energyDrop":"Instant energy bonus.","perk.fusionCooldown":"Faster fusion","perkDesc.fusionCooldown":"Fusion cooldown is 40% shorter.","perk.chainPlus":"Lightning +2 targets","perkDesc.chainPlus":"Chain lightning jumps to two extra enemies.","perk.droneRecharge":"Drone recharge","perkDesc.droneRecharge":"Restores one spent Antivirus Drone.","perk.coreHeal":"Core repair","perkDesc.coreHeal":"Server Core restores 20% HP.","perk.critChance":"+20% crit","perkDesc.critChance":"Chance for every attack to deal double damage.","up.damage":"Base damage","up.coreHp":"Core HP","up.startEnergy":"Starting energy","up.energySpeed":"Energy speed","up.crit":"Crit chance","shop.noAds":"No ads","shop.starterPack":"Starter pack","shop.permX2":"Permanent ×2","shop.autoCollect":"Auto-collect energy","shop.adSkip":"Ad-skip tickets","shop.crystalsSmall":"Crystal pouch","shop.crystalsLarge":"Crystal chest","shopDesc.noAds":"Turns off interstitial ads.","shopDesc.starterPack":"80 crystals and 1 skip ticket.","shopDesc.permX2":"×2 speed without another ad.","shopDesc.autoCollect":"Energy orbs collect themselves.","shopDesc.adSkip":"3 rewarded-ad skips.","shopDesc.crystalsSmall":"120 crystals for upgrades.","shopDesc.crystalsLarge":"450 crystals for upgrades."},Kh={title:"ByteBotlar",subtitle:"Siber Füzyon",tagline:"Hatları tut, hibrit birleştir, Sunucu Çekirdeğini koru.",play:"Savaşa gir",endless:"Sonsuz Mod",endlessLocked:"10. dalgadan sonra açılır",continueEndless:"Sonsuza devam",almanac:"Almanak",upgrades:"Geliştirmeler",shop:"Mağaza",chest:"Sandık",settings:"Ayarlar",language:"Dil",mute:"Ses",muted:"Sessiz",unmuted:"Ses açık",close:"Kapat",back:"Geri",wave:"DALGA",energy:"Enerji",crystals:"Kristaller",core:"SUNUCU ÇEKİRDEĞİ",recycle:"Geri dönüşüm",recycleHint:"Birimi kaldır ve enerjinin bir kısmını geri al",fusionReady:"HİBRİT",fusionBusy:"Füzyon soğuyor",occupied:"Kare dolu",needEnergy:"Yeterli enerji yok",hybridBurst:"HİBRİT!",perkTitle:"Bir güçlendirme seç",perkHint:"Bu koşu için bir kart",reroll:"Reklamla yenile",takeAll:"Üçünü de al",takeAllAd:"Üçünü reklamla al",victory:"Çekirdek korundu!",victoryText:"10 dalga püskürtüldü. Sonsuz mod açık.",defeat:"Çekirdek düştü",defeatText:"Virüsler savunmayı yardı. Kristaller saklandı.",toMenu:"Menü",retry:"Tekrar",pause:"Duraklat",resume:"Devam",speed:"Hız",unlockX2:"Reklamla ×2",almanacTitle:"Hibrit Almanak",almanacHint:"Tarifi açmak için iki temel botu aynı karede birleştir.",locked:"Kilitli",recipe:"Tarif",hp:"HP",dmg:"Hasar",upgradesTitle:"Üs geliştirmeleri",upgradesHint:"Dalga ve boss kristalleri sonraki koşuyu güçlendirir.",buy:"Al",maxed:"Maks.",chestTitle:"Çevrimdışı sandık",chestHint:"Kristaller en fazla 8 saat birikir. Al veya reklamla ikiye katla.",claim:"Al",claimX2:"Reklamla ×2",chestEmpty:"Sandık henüz boş",chestReady:"Alınabilir",shopTitle:"Yan Mağazası",shopHint:"Tarayıcıda satın almalar denemedir. Yandex Games'te gerçek katalog açılır.",owned:"Alındı",watchAd:"Reklam izle",adTitle:"Reklam",adWait:"Ödül",adDone:"Ödül verildi",adFail:"Reklam tamamlanmadı",adSkip:"Geç",boss:"TRUVA PATRON",antivirus:"Antivirüs",droneLaunch:"ANTİVİRÜS!",waveClear:"Dalga temizlendi",endlessWave:"Sonsuz dalga",crystalsGain:"Kristaller",starterChest:"Başlangıç sandığı hazır",mockMode:"Yerel mod",sdkMode:"Yandex Games",tutorial:"Bir bot seç ve kareye koy. Aynı karedeki iki temel bot hibrite dönüşür.","unit.energy":"Enerji Dronu","unit.pulse":"Nabız Tareti","unit.firewall":"Güvenlik Duvarı","unit.cryo":"Kriyo Soğutucu","unit.tesla":"Tesla Bobini","unit.superReactor":"Süper Reaktör","unit.doublePlasma":"Çifte Plazma","unit.titanShield":"Titan Kalkan","unit.absoluteZero":"Mutlak Sıfır","unit.thunderSpire":"Gök Gürültüsü","unit.combatGenerator":"Savaş Jeneratörü","unit.energyShield":"Enerji Kalkanı","unit.cryoReactor":"Kriyo Reaktör","unit.teslaGenerator":"Tesla Jeneratör","unit.armorTurret":"Zırhlı Taret","unit.cryoBlaster":"Kriyo Blaster","unit.plasmaArc":"Plazma Yayı","unit.iceWall":"Buz Duvarı","unit.shockBarrier":"Şok Bariyeri","unit.stormPrism":"Fırtına Prizması","unitDesc.energy":"Düzenli olarak parlayan enerji küreleri üretir.","unitDesc.pulse":"Hattı boyunca hızlı plazma atar.","unitDesc.firewall":"Düşmanları tutan yüksek HP holografik bariyer.","unitDesc.cryo":"Buz darbeleri hasar verir ve yavaşlatır.","unitDesc.tesla":"Zincir yıldırım yakındaki düşmanlara ve hatlara sıçrar.","enemy.bug":"Böcek Bug","enemy.spam":"Spam Bot","enemy.miner":"Madenci Yengeç","enemy.boss":"Truva Patron","enemy.minibug":"Mini böcek","perk.turretDamage":"+%25 taret hasarı","perkDesc.turretDamage":"Tüm atıcılar koşu boyunca daha sert vurur.","perk.cryoSplash":"Kriyo sıçrama","perkDesc.cryoSplash":"Buz komşu hatlara taşar ve hasar verir.","perk.energyDrop":"+150 enerji","perkDesc.energyDrop":"Anında enerji bonusu.","perk.fusionCooldown":"Hızlı füzyon","perkDesc.fusionCooldown":"Füzyon beklemesi %40 kısalır.","perk.chainPlus":"Yıldırım +2 hedef","perkDesc.chainPlus":"Zincir yıldırım iki ekstra düşmana sıçrar.","perk.droneRecharge":"Dron yenileme","perkDesc.droneRecharge":"Harcanmış bir Antivirüs Dronunu geri getirir.","perk.coreHeal":"Çekirdek onarımı","perkDesc.coreHeal":"Sunucu Çekirdeği %20 HP yeniler.","perk.critChance":"+%20 kritik","perkDesc.critChance":"Her saldırının çift hasar şansı.","up.damage":"Üs hasarı","up.coreHp":"Çekirdek HP","up.startEnergy":"Başlangıç enerjisi","up.energySpeed":"Enerji hızı","up.crit":"Kritik şansı","shop.noAds":"Reklamsız","shop.starterPack":"Başlangıç paketi","shop.permX2":"Kalıcı ×2","shop.autoCollect":"Otomatik enerji","shop.adSkip":"Reklam geçiş bileti","shop.crystalsSmall":"Kristal kesesi","shop.crystalsLarge":"Kristal sandığı","shopDesc.noAds":"Geçiş reklamlarını kapatır.","shopDesc.starterPack":"80 kristal ve 1 geçiş bileti.","shopDesc.permX2":"Tekrar reklam olmadan ×2 hız.","shopDesc.autoCollect":"Enerji küreleri kendiliğinden toplanır.","shopDesc.adSkip":"3 ödüllü reklam geçişi.","shopDesc.crystalsSmall":"Geliştirmeler için 120 kristal.","shopDesc.crystalsLarge":"Geliştirmeler için 450 kristal."},Il={ru:$h,en:Yh,tr:Kh};let Cr="ru";function pu(i){Cr=i,document.documentElement.lang=i}function H(i){return Il[Cr][i]??Ll[Cr][i]??Dl[Cr][i]??Il.ru[i]??Ll.ru[i]??Dl.ru[i]??i}function Kt(i){return H(`unit.${i}`)}function Zh(i){return H(`up.${i}`)}function Jh(i){return H(`shop.${i}`)}const _t={x:214,y:198,w:1028,h:430},Vo=_t.w/9,Wo=_t.h/5;function _n(i,e){return{x:_t.x+(e+.5)*Vo,y:_t.y+(i+.5)*Wo}}function Si(i){return _t.y+(i+.5)*Wo}function Ul(i,e){if(i<_t.x||e<_t.y||i>_t.x+_t.w||e>_t.y+_t.h)return null;const t=Math.min(8,Math.max(0,Math.floor((i-_t.x)/Vo)));return{lane:Math.min(4,Math.max(0,Math.floor((e-_t.y)/Wo))),col:t}}const Qh=86,Pr=176,ps=_t.x+_t.w+36,Nl=_t.x-8;class jh{constructor(e,t,n){ee(this,"screen","menu");ee(this,"energy",Cl);ee(this,"coreHp",la);ee(this,"coreMax",la);ee(this,"wave",1);ee(this,"endless",!1);ee(this,"time",0);ee(this,"waveTime",0);ee(this,"spawnIndex",0);ee(this,"spawns",[]);ee(this,"units",[]);ee(this,"enemies",[]);ee(this,"projectiles",[]);ee(this,"orbs",[]);ee(this,"particles",[]);ee(this,"floaters",[]);ee(this,"bolts",[]);ee(this,"drones",[]);ee(this,"selected",null);ee(this,"hover",null);ee(this,"hoverLabel","");ee(this,"hoverOk",!1);ee(this,"shake",0);ee(this,"fusionCd",0);ee(this,"passiveCd",3.5);ee(this,"speed",1);ee(this,"paused",!1);ee(this,"crystalsEarned",0);ee(this,"perkOffer",[]);ee(this,"perks",Fl());ee(this,"pointer",{x:0,y:0,down:!1});ee(this,"dragId",null);ee(this,"message","");ee(this,"messageT",0);ee(this,"tutorial",!1);ee(this,"guideStep",0);ee(this,"guideHold",!1);ee(this,"guideTile",null);ee(this,"tip","");ee(this,"tipT",0);ee(this,"coreLabel","");ee(this,"coreTip","");ee(this,"cardHover",null);ee(this,"pendingFuse",null);ee(this,"inspectUid",null);ee(this,"previewFirst",!1);ee(this,"tipsSeen",new Set);ee(this,"guideCollected",!1);ee(this,"uid",1);ee(this,"save");ee(this,"audio");ee(this,"events");ee(this,"bossSpawned",!1);this.save=e,this.audio=t,this.events=n,this.resetDrones()}syncSave(e){this.save=e}startRun(e,t=!1){this.endless=e,this.tutorial=t&&!e,this.guideStep=this.tutorial?1:0,this.guideHold=this.tutorial,this.guideTile=this.tutorial?{lane:2,col:1}:null,this.tipsSeen.clear(),this.guideCollected=!1,this.tip="",this.screen="play",this.energy=Cl+this.save.upgrades.startEnergy*25,this.coreMax=la+this.save.upgrades.coreHp*100,this.coreHp=this.coreMax,this.wave=e?11:1,this.time=0,this.units=[],this.enemies=[],this.projectiles=[],this.orbs=[],this.particles=[],this.floaters=[],this.bolts=[],this.selected=null,this.fusionCd=0,this.passiveCd=2.4,this.crystalsEarned=0,this.perks=Fl(),this.paused=!1,this.speed=1,this.resetDrones(),this.beginWave(),this.events.onHud()}update(e){const t=Math.min(.05,e)*(this.screen==="play"&&!this.paused?this.speed:1);this.time+=e,this.shake=Math.max(0,this.shake-e*18),this.messageT=Math.max(0,this.messageT-e),this.tickFx(e),this.tipT=Math.max(0,this.tipT-e),this.tipT<=0&&(this.tip=""),this.refreshGuide(),!(this.screen!=="play"||this.paused)&&(this.fusionCd=Math.max(0,this.fusionCd-t),this.guideHold||(this.waveTime+=t),this.guideHold||this.spawnDue(),this.passive(t),this.updateUnits(t),this.guideHold?this.freezeEnemies(t):this.updateEnemies(t),this.updateProjectiles(t),this.updateDrones(t),this.updateOrbs(t),this.checkWaveEnd(),this.updateHover())}select(e){this.selected=this.selected===e?null:e,this.inspectUid=null,this.pendingFuse=null,this.audio.click(),this.events.onHud()}inspect(e){this.inspectUid=e,e!=null&&(this.selected=null),this.pendingFuse=null,this.events.onHud()}pointerMove(e,t){this.pointer.x=e,this.pointer.y=t,this.hover=Ul(e,t),this.updateHover()}setHoverTile(e){this.hover=e,this.updateHover()}pointerDown(e,t){if(this.pointer.x=e,this.pointer.y=t,this.pointer.down=!0,this.screen!=="play"||this.paused||this.tryCollect(e,t))return;const n=this.hover??Ul(e,t);n&&this.applyTile(n.lane,n.col)}tapHovered(){if(this.screen!=="play"||this.paused||!this.hover)return;const e=this.units.find(t=>t.lane===this.hover.lane&&t.col===this.hover.col);if(this.previewFirst&&this.selected&&this.selected!=="recycle"&&e&&bi(e.id,this.selected)&&!(this.pendingFuse&&this.pendingFuse.lane===this.hover.lane&&this.pendingFuse.col===this.hover.col)){this.pendingFuse={lane:this.hover.lane,col:this.hover.col},this.events.onHud();return}this.pendingFuse=null,this.applyTile(this.hover.lane,this.hover.col)}confirmFuse(){this.pendingFuse&&(this.hover=this.pendingFuse,this.pendingFuse=null,this.applyTile(this.hover.lane,this.hover.col))}collectOrbUid(e){const t=this.orbs.find(n=>n.uid===e);t&&(this.collectOrb(t),this.orbs=this.orbs.filter(n=>n.life>0))}skipTutorial(){this.tutorial=!1,this.guideStep=0,this.guideHold=!1,this.guideTile=null,this.events.onHud()}unitUnlocked(e){return ui(e)?this.wave>=ou[e]:!0}fusionFocus(){return this.selected&&ui(this.selected)?this.selected:this.cardHover}compatibleUnits(){const e=this.fusionFocus();return e?this.units.filter(t=>bi(t.id,e)):[]}fusionRecipes(e){if(!ui(e))return[];const t=[];for(const s of["energy","crystal","pulse","sniper","boxer","saw","firewall","cryo","tesla","dj"]){if(!this.unitUnlocked(s))continue;const r=bi(e,s);r&&t.push({partner:s,hybrid:r})}const n=new Set(this.units.filter(s=>ui(s.id)).map(s=>s.id));return t.sort((s,r)=>Number(n.has(r.partner))-Number(n.has(s.partner))),t.slice(0,4)}almanacUnlocked(){return!this.tutorial||this.wave>=3}pointerUp(){this.dragId&&this.hover&&this.screen==="play"&&!this.paused&&(this.selected=this.dragId,this.applyTile(this.hover.lane,this.hover.col)),this.dragId=null,this.pointer.down=!1}beginDrag(e){this.dragId=e,this.selected=e,this.events.onHud()}applyPerk(e){if(e==="turretDamage"&&(this.perks.turretDamage+=.25),e==="cryoSplash"&&(this.perks.cryoSplash=!0),e==="energyDrop"&&(this.energy+=150),e==="fusionCooldown"&&(this.perks.fusionMul*=.6),e==="chainPlus"&&(this.perks.chainPlus+=2),e==="droneRecharge"){const t=this.drones.find(n=>!n.ready&&!n.active);t&&(t.ready=!0)}e==="coreHeal"&&(this.coreHp=Math.min(this.coreMax,this.coreHp+this.coreMax*.2)),e==="critChance"&&(this.perks.critBonus+=.2),this.audio.click()}takePerks(e){for(const t of e)this.applyPerk(t);this.screen="play",this.wave+=1,this.beginWave(),this.events.onHud()}rerollPerks(){this.perkOffer=Ol(),this.events.onPerk(this.perkOffer)}beginWave(){if(this.waveTime=0,this.spawnIndex=0,this.bossSpawned=!1,this.spawns=ed(this.wave,this.tutorial),this.tutorial&&this.wave===2){this.energy+=100,this.guideStep=4,this.guideHold=!0;const e=this.units.find(t=>t.id==="pulse");this.guideTile=e?{lane:e.lane,col:e.col}:{lane:2,col:2},this.showTip(H("tipFusionReady"))}this.spawns.some(e=>e.id==="boss")&&this.audio.bossAlarm(),this.toast(this.endless||this.wave>10?`${H("endlessWave")} ${this.wave}`:`${H("wave")} ${this.wave}`)}spawnDue(){for(;this.spawnIndex<this.spawns.length&&this.spawns[this.spawnIndex].t<=this.waveTime;){const e=this.spawns[this.spawnIndex++];this.spawnEnemy(e.id,e.lane)}}spawnEnemy(e,t,n=ps+Math.random()*18){const s=gi[e],a=Bl(this.wave).hp*(1+Math.max(0,this.wave-1)*.08+(this.wave>10?(this.wave-10)*.08:0)),o=Math.round(s.hp*a),l={uid:this.uid++,id:e,lane:t,x:n,hp:o,maxHp:o,shield:s.shield,maxShield:s.shield,slow:0,slowT:0,freezeT:0,hitFlash:0,walk:Math.random()*6,spawnCd:e==="boss"?4.5:e==="hacker"?.8:0,chewing:!1,dead:!1,holdX:e==="hacker"?_t.x+_t.w*.52:0};this.enemies.push(l),e==="boss"&&(this.bossSpawned=!0),e==="spam"&&this.showTipOnce("spam",H("tipSpam"))}passive(e){const t=1+this.save.upgrades.energySpeed*.08;this.passiveCd-=e*t,this.passiveCd<=0&&(this.passiveCd=5.2,this.spawnOrb(_t.x+80+Math.random()*(_t.w-120),_t.y-8,25))}updateUnits(e){for(const t of this.units){const n=lt[t.id];if(t.recoil=Math.max(0,t.recoil-e*6),t.flash=Math.max(0,t.flash-e*3),t.cheer=Math.max(0,t.cheer-e*2.4),n.genInterval>0&&(t.genCd-=e*(1+this.save.upgrades.energySpeed*.08),t.genCd<=0)){t.genCd=n.genInterval;const r=_n(t.lane,t.col);this.spawnOrb(r.x+10,r.y-18,n.genAmount),t.cheer=1}if(n.damage<=0&&n.chain<=0&&!n.melee&&!n.auraSpeed||(t.fireCd-=e,t.fireCd>0))continue;this.tryFire(t)&&(t.fireCd=(n.fireRate||1)/this.auraMul(t).speed)}}auraMul(e){let t=1,n=1;for(const s of this.units){if(s.uid===e.uid||Math.abs(s.lane-e.lane)>1||Math.abs(s.col-e.col)>1)continue;const r=lt[s.id];t+=r.auraSpeed,n+=r.auraDamage}return{speed:t,damage:n}}tryFire(e){const t=lt[e.id],n=_n(e.lane,e.col),s=this.auraMul(e).damage;if(t.melee||t.auraSpeed>0&&t.damage>0&&t.projectile==="none"&&t.chain<=0){const o=this.enemies.filter(l=>!l.dead&&Math.abs(l.lane-e.lane)<=(t.aoe?1:0)&&l.x>=n.x-8&&l.x-n.x<=t.range).sort((l,c)=>l.x-c.x);if(!o.length)return!1;for(const l of t.aoe?o:o.slice(0,1)){const c=this.rollDamage(t.damage*s);this.hurt(l,c.amount,c.crit,t.pierce),t.knockback&&(l.x=Math.min(ps,l.x+t.knockback)),t.slow>0&&(l.slow=Math.max(l.slow,t.slow),l.slowT=Math.max(l.slowT,t.slowTime))}return e.recoil=1,e.flash=.5,this.ring(n.x,n.y,t.accent),this.burst(n.x+18,n.y,t.color,t.aoe?10:6),this.audio.shoot(),!0}if(t.pierce){const o=this.enemies.filter(l=>!l.dead&&l.lane===e.lane&&l.x>n.x);if(!o.length)return!1;for(const l of o){const c=this.rollDamage(t.damage*s);this.hurt(l,c.amount,c.crit,!0)}return this.bolts.push({points:[{x:n.x,y:n.y},{x:ps,y:n.y}],life:.16}),e.recoil=1,this.audio.shoot(),!0}if(t.chain>0&&t.projectile==="none"){const o=this.nearestEnemy(n.x,e.lane,t.range);return o?(this.chainLightning(e,o,t.damage,t.chain+this.perks.chainPlus,t.slow,t.slowTime),e.recoil=1,e.flash=.6,this.audio.zap(),!0):!1}const r=this.firstEnemyInLane(e.lane,n.x);if(!r||r.x-n.x>t.range)return!1;const a=this.rollDamage(t.damage*s);return this.projectiles.push({x:n.x+16,y:n.y-4,vx:t.projectile==="frost"?340:460,lane:e.lane,kind:t.projectile==="frost"?"frost":"plasma",life:2.2,damage:a.amount,slow:t.slow,slowTime:t.slowTime,freeze:t.freeze,splash:t.splash||t.projectile==="frost"&&this.perks.cryoSplash,crit:a.crit}),t.chain>0&&this.chainLightning(e,r,t.damage*.55,t.chain+this.perks.chainPlus,t.slow,t.slowTime),e.recoil=1,t.projectile==="frost"?this.audio.freeze():this.audio.shoot(),!0}freezeEnemies(e){for(const t of this.enemies)t.hitFlash=Math.max(0,t.hitFlash-e*4),t.walk+=e*4}updateEnemies(e){for(const t of this.enemies){if(t.dead)continue;if(t.hitFlash=Math.max(0,t.hitFlash-e*4),t.slowT=Math.max(0,t.slowT-e),t.freezeT=Math.max(0,t.freezeT-e),t.slowT<=0&&(t.slow=0),t.walk+=e*8,t.id==="boss"&&(t.spawnCd-=e,t.spawnCd<=0)){t.spawnCd=5.2;const r=Math.max(0,Math.min(4,t.lane+(Math.random()<.5?-1:1)));this.spawnEnemy("minibug",r),this.burst(t.x,Si(t.lane),"#c060ff",10)}if(t.freezeT>0)continue;if(t.id==="hacker"&&t.x<=t.holdX){if(t.x=t.holdX,t.spawnCd-=e,t.spawnCd<=0){t.spawnCd=1.7;const r=this.units.find(a=>a.lane===t.lane);r&&(r.hp-=gi.hacker.damage,r.flash=.6,this.projectiles.push({x:t.x,y:Si(t.lane),vx:-280,lane:t.lane,kind:"glitch",life:1.4,damage:gi.hacker.damage,slow:0,slowTime:0,freeze:0,splash:!1,crit:!1,hostile:!0}),r.hp<=0&&this.removeUnit(r))}continue}const n=this.blockerAhead(t);if(n){t.chewing=!0;const r=lt[n.id];n.hp-=gi[t.id].damage*e*.55,n.flash=.4,r.contactSlow&&(t.slow=Math.max(t.slow,r.slow),t.slowT=Math.max(t.slowT,r.slowTime)),(r.contactZap||r.reflect>0)&&n.fireCd<=0&&(this.hurt(t,this.rollDamage(Math.max(r.damage,r.reflect)).amount,!1),n.fireCd=r.fireRate||.8,this.audio.zap()),n.hp<=0&&this.removeUnit(n);continue}t.chewing=!1;const s=gi[t.id].speed*Bl(this.wave).speed*(1-t.slow);t.x-=s*e,t.x<=Nl&&this.breach(t)}this.enemies=this.enemies.filter(t=>!t.dead)}breach(e){const t=this.drones[e.lane];if(t.ready&&!t.active){t.ready=!1,t.active=!0,t.x=Pr,this.toast(H("droneLaunch")),this.showTipOnce("drone",H("tipDrone")),this.audio.explosion();return}t.active||(e.x=Nl,e.chewing=!0,this.coreHp-=gi[e.id].damage*.35,this.shake=Math.max(this.shake,e.id==="boss"?10:4),this.coreHp<=0&&(this.coreHp=0,this.finish(!1)))}updateProjectiles(e){for(const t of this.projectiles){if(t.x+=t.vx*e,t.life-=e,t.hostile)continue;const n=this.enemies.find(s=>!s.dead&&s.lane===t.lane&&Math.abs(s.x-t.x)<16&&s.x>_t.x-20);if(n){if(this.hurt(n,t.damage,t.crit),t.slow>0&&(n.slow=Math.max(n.slow,t.slow),n.slowT=Math.max(n.slowT,t.slowTime)),t.freeze>0&&(n.freezeT=Math.max(n.freezeT,t.freeze)),t.splash){for(const s of this.enemies)s.dead||s.uid===n.uid||Math.abs(s.lane-n.lane)<=1&&Math.abs(s.x-n.x)<70&&(this.hurt(s,t.damage*.55,!1),t.slow>0&&(s.slow=Math.max(s.slow,t.slow*.8),s.slowT=Math.max(s.slowT,t.slowTime)));this.burst(n.x,Si(n.lane),"#cfe8ff",8)}t.life=0}}this.projectiles=this.projectiles.filter(t=>t.life>0&&t.x<ps+40&&t.x>_t.x-80)}updateDrones(e){for(const t of this.drones)if(t.active){t.x+=520*e;for(const n of this.enemies)!n.dead&&n.lane===t.lane&&n.x<=t.x+10&&this.kill(n,!1);t.x>ps+20&&(t.active=!1,t.x=Pr)}}updateOrbs(e){for(const t of this.orbs)t.life-=e,t.vy!==0&&(t.y+=t.vy*e,t.y>=t.bob&&(t.y=t.bob,t.vy=0)),(this.save.autoCollect||t.life<=0)&&this.collectOrb(t);this.orbs=this.orbs.filter(t=>t.life>0)}checkWaveEnd(){if(this.spawnIndex<this.spawns.length||this.enemies.length>0||this.drones.some(t=>t.active))return;const e=8+this.wave*2+(this.bossSpawned?18:0);if(this.crystalsEarned+=e,this.audio.waveClear(),this.events.onWaveClear(this.wave,e),!this.endless&&this.wave>=10){this.finish(!0);return}if(this.tutorial&&this.wave===1){this.wave+=1,this.beginWave(),this.events.onHud();return}this.tutorial&&this.wave>=2&&this.finishTutorial(),this.screen="perk",this.showTipOnce("perk",H("tipPerk")),this.perkOffer=Ol(),this.events.onPerk(this.perkOffer)}finish(e){this.screen=e?"victory":"defeat",e?this.events.onVictory(this.crystalsEarned):this.events.onDefeat(this.crystalsEarned)}applyTile(e,t){if(!this.selected)return!1;const n=this.units.find(c=>c.lane===e&&c.col===t);if(this.selected==="recycle"){if(!n)return!1;const c=Math.round(n.invested*kh);return this.energy+=c,this.removeUnit(n),this.float(_n(e,t).x,_n(e,t).y-20,`+${c}⚡`,"#ffe08a",1),this.audio.place(),this.events.onHud(),!0}const s=lt[this.selected];if(!this.unitUnlocked(this.selected))return this.toast(H("lockedWave")),!1;if(this.energy<s.cost)return this.toast(H("needEnergy")),!1;if(!n)return this.energy-=s.cost,this.placeUnit(this.selected,e,t,s.cost),this.audio.place(),this.events.onHud(),!0;const r=bi(n.id,this.selected);if(!r)return this.toast(H("occupied")),!1;if(this.fusionCd>0)return this.toast(H("fusionBusy")),!1;this.energy-=s.cost;const a=n.invested+s.cost;this.removeUnit(n);const o=this.placeUnit(r,e,t,a);o.flash=1,this.fusionCd=Bh*this.perks.fusionMul;const l=_n(e,t);return this.burst(l.x,l.y,"#ffe08a",22),this.ring(l.x,l.y,"#7af7ff"),this.float(l.x,l.y-28,H("hybridBurst"),"#ffe08a",1.35),this.float(l.x,l.y-48,Kt(r),"#9af6ff",1),this.audio.fusion(),this.events.onDiscover(r),this.events.onHud(),!0}placeUnit(e,t,n,s){const r=lt[e],a={uid:this.uid++,id:e,lane:t,col:n,hp:r.hp,maxHp:r.hp,fireCd:.2,genCd:r.genInterval>0?1.2:0,recoil:0,flash:.5,cheer:0,invested:s};return this.units.push(a),a}removeUnit(e){this.units=this.units.filter(n=>n.uid!==e.uid);const t=_n(e.lane,e.col);this.burst(t.x,t.y,"#8aa0c8",8)}updateHover(){if(this.hoverLabel="",this.hoverOk=!1,!this.hover||!this.selected||this.screen!=="play")return;const e=this.units.find(n=>n.lane===this.hover.lane&&n.col===this.hover.col);if(this.selected==="recycle"){this.hoverOk=!!e,this.hoverLabel=e?H("recycle"):"";return}if(!e){this.hoverOk=this.energy>=lt[this.selected].cost;return}const t=bi(e.id,this.selected);t?(this.hoverOk=this.fusionCd<=0&&this.energy>=lt[this.selected].cost,this.hoverLabel=`${H("fusionReady")} → ${Kt(t)}`):this.hoverLabel=H("occupied")}tryCollect(e,t){const n=this.orbs.find(s=>Math.hypot(s.x-e,s.y-t)<22);return n?(this.collectOrb(n),this.orbs=this.orbs.filter(s=>s.life>0),!0):!1}collectOrb(e){e.life<=0||(this.energy+=e.value,this.guideCollected=!0,e.life=0,this.float(e.x,e.y-10,`+${e.value}`,"#ffe08a",1),this.audio.pickup(),this.events.onHud())}spawnOrb(e,t,n){this.orbs.push({uid:this.uid++,x:e,y:t-40,vy:50,value:n,life:8,bob:t})}chainLightning(e,t,n,s,r,a){const o=_n(e.lane,e.col),l=[{x:o.x,y:o.y-10}],c=new Set;let u=t,f=Math.max(1,s);for(;u&&f>0;){c.add(u.uid),l.push({x:u.x,y:Si(u.lane)});const h=this.rollDamage(n);this.hurt(u,h.amount,h.crit),r>0&&(u.slow=Math.max(u.slow,r),u.slowT=Math.max(u.slowT,a)),f-=1,u=this.nextChain(u,c)}this.bolts.push({points:l,life:.18})}nextChain(e,t){let n=null,s=150;for(const r of this.enemies){if(r.dead||t.has(r.uid)||Math.abs(r.lane-e.lane)>1)continue;const a=Math.hypot(r.x-e.x,(r.lane-e.lane)*70);a<s&&(s=a,n=r)}return n}hurt(e,t,n,s=!1){if(e.dead)return;let r=t;if(e.shield>0&&!s){const a=Math.min(e.shield,r);e.shield-=a,r-=a}else e.shield>0&&s&&(e.shield=Math.max(0,e.shield-t*.45));e.hp-=r,e.hitFlash=.7,this.float(e.x,Si(e.lane)-24,`${n?"★":""}${Math.round(t)}`,n?"#ffe08a":"#ffffff",n?1.2:1),e.id==="boss"&&(this.shake=Math.max(this.shake,3)),e.hp<=0&&this.kill(e,!0)}kill(e,t){if(!e.dead){e.dead=!0,this.burst(e.x,Si(e.lane),e.id==="boss"?"#d080ff":"#ff6a78",e.id==="boss"?28:12),t&&(this.energy+=gi[e.id].reward,this.events.onHud()),e.id==="boss"&&(this.shake=12,this.audio.explosion()),e.id==="swarm"&&(this.spawnEnemy("minibug",e.lane,e.x+12),this.spawnEnemy("minibug",e.lane,e.x-10));for(const n of this.units){if(!lt[n.id].crystal)continue;const s=_n(n.lane,n.col);Math.abs(n.lane-e.lane)<=1&&Math.abs(s.x-e.x)<220&&(this.spawnOrb(s.x+8,s.y-16,12),n.cheer=1)}}}rollDamage(e){const t=1+this.save.upgrades.damage*.08,n=1+this.perks.turretDamage,s=.05+this.save.upgrades.crit*.03+this.perks.critBonus,r=Math.random()<s;return{amount:e*t*n*(r?2:1),crit:r}}firstEnemyInLane(e,t){let n=null;for(const s of this.enemies)s.dead||s.lane!==e||s.x<t||(!n||s.x<n.x)&&(n=s);return n}nearestEnemy(e,t,n){let s=null,r=n;for(const a of this.enemies){if(a.dead||Math.abs(a.lane-t)>1)continue;const o=Math.hypot(a.x-e,(a.lane-t)*80);o<r&&(r=o,s=a)}return s}blockerAhead(e){let t=null,n=-1/0;for(const s of this.units){if(s.lane!==e.lane||!lt[s.id].blocks)continue;const r=_n(s.lane,s.col).x;e.x<=r+22&&e.x>=r-8&&r>n&&(t=s,n=r)}return t}tickFx(e){for(const t of this.particles)t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=30*e;this.particles=this.particles.filter(t=>t.life>0);for(const t of this.floaters)t.life-=e,t.y+=t.vy*e;this.floaters=this.floaters.filter(t=>t.life>0);for(const t of this.bolts)t.life-=e;this.bolts=this.bolts.filter(t=>t.life>0)}burst(e,t,n,s){for(let r=0;r<s;r++){const a=Math.random()*Math.PI*2,o=40+Math.random()*120;this.particles.push({x:e,y:t,vx:Math.cos(a)*o,vy:Math.sin(a)*o-20,life:.35+Math.random()*.35,maxLife:.7,size:2+Math.random()*3,color:n,kind:Math.random()<.3?"shard":"spark"})}}ring(e,t,n){this.particles.push({x:e,y:t,vx:0,vy:0,life:.45,maxLife:.45,size:18,color:n,kind:"ring"})}float(e,t,n,s,r){this.floaters.push({x:e,y:t,text:n,color:s,life:.9,vy:-28,scale:r})}refreshGuide(){this.coreLabel=`${H("coreHud")}: ${Math.max(0,Math.round(this.coreHp/Math.max(1,this.coreMax)*100))}%`,this.coreTip=H("tipCore"),!(!this.tutorial||this.screen!=="play")&&(this.guideStep===1&&this.units.some(e=>e.id==="energy")?(this.guideStep=2,this.guideHold=!0,this.guideTile={lane:2,col:2},this.enemies.some(e=>e.lane===2)||this.spawnEnemy("bug",2),this.events.onHud()):this.guideStep===2&&this.units.some(e=>e.id==="pulse"&&e.lane===2)?(this.guideStep=3,this.guideTile=null,this.orbs.length===0&&this.spawnOrb(_n(2,1).x,_n(2,1).y-10,25),this.events.onHud()):this.guideStep===3&&this.guideCollected?(this.guideStep=0,this.guideHold=!1,this.events.onHud()):this.guideStep===4&&this.units.some(e=>e.id==="doublePlasma")&&(this.guideStep=0,this.guideHold=!1,this.guideTile=null,this.events.onHud()))}finishTutorial(){this.tutorial=!1,this.guideStep=0,this.guideHold=!1,this.guideTile=null}showTipOnce(e,t){this.tipsSeen.has(e)||(this.tipsSeen.add(e),this.showTip(t))}showTip(e){this.tip=e,this.tipT=4.2,this.events.onHud()}toast(e){this.message=e,this.messageT=1.6,this.events.onHud()}resetDrones(){this.drones=Array.from({length:Rr},(e,t)=>({lane:t,ready:!0,active:!1,x:Pr}))}get boss(){return this.enemies.find(e=>e.id==="boss"&&!e.dead)??null}}function Fl(){return{turretDamage:0,cryoSplash:!1,fusionMul:1,chainPlus:0,critBonus:0}}function Ol(){const i=[...Wh],e=[];for(;e.length<3&&i.length;){const t=Math.floor(Math.random()*i.length);e.push(i.splice(t,1)[0])}return e}function Bl(i){return i<=1?{hp:.55,speed:.48}:i===2?{hp:.72,speed:.64}:i===3?{hp:.86,speed:.8}:i===4?{hp:.94,speed:.9}:{hp:1,speed:1}}function ed(i,e=!1){if(i===1){const r=[{t:8,lane:1,id:"bug"},{t:13,lane:2,id:"bug"},{t:18,lane:3,id:"bug"}];return e||r.unshift({t:2.2,lane:2,id:"bug"}),r}if(i===2)return[{t:2,lane:2,id:"bug"},{t:6,lane:1,id:"bug"},{t:10,lane:3,id:"bug"},{t:14,lane:0,id:"spam"},{t:18,lane:4,id:"bug"}];const t=[],n=5+i*2,s=18+Math.min(10,i);for(let r=0;r<n;r++){const a=1.2+r/n*s,o=(r*2+i)%Rr;let l="bug";i>=2&&r%4===3&&(l="spam"),i>=4&&r%5===0&&(l="miner"),i>=3&&r%4===1&&(l="sprinter"),i>=4&&r%5===2&&(l="hacker"),i>=5&&r%6===4&&(l="swarm"),i>=6&&r%3===0&&(l="spam"),i>=7&&r%3===0&&(l="spam"),t.push({t:a,lane:o,id:l})}return i>=4&&(t.push({t:3.2,lane:(i+1)%Rr,id:"sprinter"}),t.push({t:3.6,lane:(i+1)%Rr,id:"spam"})),(i===5||i===10||i>10&&i%5===0)&&(t.push({t:s*.55,lane:2,id:"boss"}),t.push({t:s*.55+1.5,lane:1,id:"bug"}),t.push({t:s*.55+1.5,lane:3,id:"bug"})),t.sort((r,a)=>r.t-a.t),t}function mu(i,e){const t=i.getContext("2d");if(!t)return;const n=Math.min(2,window.devicePixelRatio||1);i.width=64*n,i.height=64*n,t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,64,64);const s=lt[e];t.translate(32,36),t.fillStyle="rgba(0,0,0,0.28)",t.beginPath(),t.ellipse(0,18,16,5,0,0,Math.PI*2),t.fill(),t.fillStyle=s.color,t.beginPath(),t.ellipse(0,2,16,15,0,0,Math.PI*2),t.fill(),t.fillStyle=s.accent,t.beginPath(),t.ellipse(0,-2,12,10,0,0,Math.PI*2),t.fill(),kl(t,-6,-3),kl(t,6,-3),t.strokeStyle="#1a1020",t.lineWidth=1.6,t.beginPath(),t.arc(0,2,6,.2,Math.PI-.2),t.stroke();const r=s.parents??(td(e)?[e,e]:[]),a=o=>r.includes(o)||e===o;if((a("energy")||e==="superReactor"||e==="combatGenerator"||e==="energyShield"||e==="cryoReactor"||e==="teslaGenerator")&&(t.strokeStyle="#ff4fd8",t.lineWidth=2,t.beginPath(),t.arc(0,-2,14,Math.PI,0),t.stroke()),(a("pulse")||e==="doublePlasma"||e==="combatGenerator"||e==="armorTurret"||e==="cryoBlaster"||e==="plasmaArc")&&(t.fillStyle="#1a1428",t.fillRect(10,-2,12,4)),(a("firewall")||e==="titanShield"||e==="energyShield"||e==="armorTurret"||e==="iceWall"||e==="shockBarrier")&&(t.strokeStyle="#fff3d0",t.lineWidth=2,t.strokeRect(-10,-2,20,12)),(a("cryo")||e==="absoluteZero"||e==="cryoReactor"||e==="cryoBlaster"||e==="iceWall"||e==="stormPrism")&&(t.fillStyle="#e8ffff",t.beginPath(),t.moveTo(-8,-12),t.lineTo(-4,-20),t.lineTo(-1,-12),t.moveTo(2,-12),t.lineTo(6,-20),t.lineTo(9,-12),t.fill()),a("tesla")||e==="thunderSpire"||e==="teslaGenerator"||e==="plasmaArc"||e==="shockBarrier"||e==="stormPrism"){t.fillStyle="#ff7af0";for(let o=0;o<3;o++)t.beginPath(),t.moveTo(-8+o*6,-12),t.lineTo(-5+o*6,-20),t.lineTo(-2+o*6,-12),t.fill()}a("crystal")&&(t.fillStyle="#e8fff4",t.beginPath(),t.moveTo(0,-22),t.lineTo(6,-14),t.lineTo(0,-8),t.lineTo(-6,-14),t.fill()),a("sniper")&&(t.strokeStyle="#d8ff7a",t.lineWidth=2,t.beginPath(),t.arc(8,-4,5,0,Math.PI*2),t.stroke(),t.fillStyle="#1a1428",t.fillRect(12,-2,14,3)),a("boxer")&&(t.fillStyle="#ff3b2a",t.beginPath(),t.arc(-14,4,5,0,Math.PI*2),t.arc(14,4,5,0,Math.PI*2),t.fill()),a("saw")&&(t.strokeStyle="#ffd0e4",t.lineWidth=2,t.beginPath(),t.arc(12,2,7,0,Math.PI*2),t.stroke()),a("dj")&&(t.fillStyle="#2a1030",t.fillRect(-10,-8,20,5),t.fillStyle="#ffe08a",t.fillRect(-16,2,5,8),t.fillRect(11,2,5,8)),s.parents&&(t.strokeStyle="#ffd15a",t.lineWidth=1.5,t.beginPath(),t.arc(0,0,22,0,Math.PI*2),t.stroke())}function td(i){return i==="energy"||i==="crystal"||i==="pulse"||i==="sniper"||i==="boxer"||i==="saw"||i==="firewall"||i==="cryo"||i==="tesla"||i==="dj"}function kl(i,e,t){i.fillStyle="#fffdf8",i.beginPath(),i.ellipse(e,t,4.2,4.6,0,0,Math.PI*2),i.fill(),i.fillStyle="#1a1020",i.beginPath(),i.arc(e,t+.4,2,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(e-1.1,t-1.1,1,0,Math.PI*2),i.fill()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xo="188",nd=0,zl=1,id=2,Lr=1,gu=2,Rs=3,Ci=0,$t=1,tn=2,is=0,Ls=1,un=2,Hl=3,Gl=4,sd=5,ns=100,rd=101,ad=102,od=103,ld=104,cd=200,ud=201,hd=202,dd=203,_u=204,vu=205,fd=206,pd=207,md=208,gd=209,_d=210,vd=211,xd=212,yd=213,Md=214,qa=0,$a=1,Ya=2,Ds=3,Ka=4,Za=5,Ja=6,Qa=7,qo=0,Sd=1,bd=2,Zn=0,xu=1,yu=2,Mu=3,$o=4,Su=5,bu=6,Eu=7,Tu=300,hi=301,Pi=302,Dr=303,Ir=304,ja=1e3,$n=1001,eo=1002,Mt=1003,ca=1004,Vl=1005,Zt=1006,Ed=1007,rs=1008,nn=1009,wu=1010,Au=1011,Is=1012,Yo=1013,Fn=1014,fn=1015,On=1016,Ko=1017,Zo=1018,as=1020,Ru=35902,Cu=35899,Pu=1021,Lu=1022,In=1023,Qn=1026,Wn=1027,Jo=1028,Qo=1029,Li=1030,jo=1031,el=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,kr=37490,uo=37491,ho=37808,fo=37809,po=37810,mo=37811,go=37812,_o=37813,vo=37814,xo=37815,yo=37816,Mo=37817,So=37818,bo=37819,Eo=37820,To=37821,wo=36492,Ao=36494,Ro=36495,Co=36283,Po=36284,zr=36285,Lo=36286,Td=3200,Hr=0,wd=1,li="",Lt="srgb",Gr="srgb-linear",Vr="linear",at="srgb",ua=7680,Ad=519,Rd=512,Cd=513,Pd=514,Du=515,Ld=516,Dd=517,Iu=518,Uu=519,Nu=35044,Wl="300 es",En=2e3,Us=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){const i=Wr("canvas");return i.style.display="block",i}const Xl={};function Xr(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Fu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){const e=i.join(" ");e in Xl||(Xl[e]=!0,Be(...i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Fd={[qa]:qa,[Ya]:Ja,[Ka]:Ka,[Ds]:Za,[$a]:$a,[Ja]:Ya,[Qa]:Qa,[Za]:Ds};class Ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=Math.PI/180,Do=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function da(i,e,t){return(1-t)*i+t*e}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ea(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ou(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ea(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ea(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const pl=class pl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pl.prototype.isVector2=!0;let Ie=pl;class us{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],g=r[a+1],_=r[a+2],S=r[a+3];if(f!==S||l!==h||c!==g||u!==_){let m=l*h+c*g+u*_+f*S;m<0&&(h=-h,g=-g,_=-_,S=-S,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,l=l*p+h*o,c=c*p+g*o,u=u*p+_*o,f=f*p+S*o}else{l=l*p+h*o,c=c*p+g*o,u=u*p+_*o,f=f*p+S*o;const y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*g-c*h,e[t+1]=l*_+u*h+c*f-o*g,e[t+2]=c*_+u*g+o*h-l*f,e[t+3]=u*_-o*f-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*g*_,this._y=c*g*f-h*u*_,this._z=c*u*_+h*g*f,this._w=c*u*f-h*g*_;break;case"YXZ":this._x=h*u*f+c*g*_,this._y=c*g*f-h*u*_,this._z=c*u*_-h*g*f,this._w=c*u*f+h*g*_;break;case"ZXY":this._x=h*u*f-c*g*_,this._y=c*g*f+h*u*_,this._z=c*u*_+h*g*f,this._w=c*u*f-h*g*_;break;case"ZYX":this._x=h*u*f-c*g*_,this._y=c*g*f+h*u*_,this._z=c*u*_-h*g*f,this._w=c*u*f+h*g*_;break;case"YZX":this._x=h*u*f+c*g*_,this._y=c*g*f+h*u*_,this._z=c*u*_-h*g*f,this._w=c*u*f-h*g*_;break;case"XZY":this._x=h*u*f-c*g*_,this._y=c*g*f-h*u*_,this._z=c*u*_+h*g*f,this._w=c*u*f+h*g*_;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){const g=2*Math.sqrt(1+n-o-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){const g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ml=class ml{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fa.copy(this).projectOnVector(e),this.sub(fa)}reflect(e){return this.sub(fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ml.prototype.isVector3=!0;let N=ml;const fa=new N,ql=new us,gl=class gl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],g=n[5],_=n[8],S=s[0],m=s[3],p=s[6],y=s[1],E=s[4],b=s[7],A=s[2],T=s[5],d=s[8];return r[0]=a*S+o*y+l*A,r[3]=a*m+o*E+l*T,r[6]=a*p+o*b+l*d,r[1]=c*S+u*y+f*A,r[4]=c*m+u*E+f*T,r[7]=c*p+u*b+f*d,r[2]=h*S+g*y+_*A,r[5]=h*m+g*E+_*T,r[8]=h*p+g*b+_*d,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,g=c*r-a*l,_=t*f+n*h+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=f*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=g*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pa.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pa.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gl.prototype.isMatrix3=!0;let ze=gl;const pa=new ze,$l=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:$l,fromXYZ:Yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:$l,fromXYZ:Yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}const je=Bd();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class kd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Wr("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zd=0;class tl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ma(s[a].image)):r.push(ma(s[a]))}else r=ma(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let Hd=0;const ga=new N;class Vt extends Ui{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=$n,s=$n,r=Zt,a=rs,o=In,l=nn,c=Vt.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ni(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Tu;Vt.DEFAULT_ANISOTROPY=1;const _l=class _l{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Qe(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],g=l[5],_=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,b=(g+1)/2,A=(p+1)/2,T=(u+h)/4,d=(f+S)/4,M=(_+m)/4;return E>b&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=d/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-_)*(m-_)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(f-S)/y,this.z=(h-u)/y,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_l.prototype.isVector4=!0;let ht=_l;class Gd extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Gd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ku extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const jr=class jr{constructor(e,t,n,s,r,a,o,l,c,u,f,h,g,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,g,_,S,m)}set(e,t,n,s,r,a,o,l,c,u,f,h,g,_,S,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=g,p[7]=_,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,g=a*f,_=o*u,S=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=g+_*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,g=l*f,_=c*u,S=c*f;t[0]=h+S*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=g*o-_,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,g=l*f,_=c*u,S=c*f;t[0]=h-S*o,t[4]=-a*f,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,g=a*f,_=o*u,S=o*f;t[0]=l*u,t[4]=_*c-g,t[8]=h*c+S,t[1]=l*f,t[5]=S*c+h,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,g=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=S-h*f,t[8]=_*f+g,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*f+_,t[10]=h-S*f}else if(e.order==="XZY"){const h=a*l,g=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+S,t[5]=a*u,t[9]=g*f-_,t[2]=_*f-g,t[6]=o*u,t[10]=S*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ni.crossVectors(n,Qt),ni.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ni.crossVectors(n,Qt)),ni.normalize(),Ws.crossVectors(Qt,ni),s[0]=ni.x,s[4]=Ws.x,s[8]=Qt.x,s[1]=ni.y,s[5]=Ws.y,s[9]=Qt.y,s[2]=ni.z,s[6]=Ws.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],g=n[13],_=n[2],S=n[6],m=n[10],p=n[14],y=n[3],E=n[7],b=n[11],A=n[15],T=s[0],d=s[4],M=s[8],L=s[12],R=s[1],U=s[5],F=s[9],D=s[13],G=s[2],V=s[6],Q=s[10],z=s[14],j=s[3],X=s[7],te=s[11],Se=s[15];return r[0]=a*T+o*R+l*G+c*j,r[4]=a*d+o*U+l*V+c*X,r[8]=a*M+o*F+l*Q+c*te,r[12]=a*L+o*D+l*z+c*Se,r[1]=u*T+f*R+h*G+g*j,r[5]=u*d+f*U+h*V+g*X,r[9]=u*M+f*F+h*Q+g*te,r[13]=u*L+f*D+h*z+g*Se,r[2]=_*T+S*R+m*G+p*j,r[6]=_*d+S*U+m*V+p*X,r[10]=_*M+S*F+m*Q+p*te,r[14]=_*L+S*D+m*z+p*Se,r[3]=y*T+E*R+b*G+A*j,r[7]=y*d+E*U+b*V+A*X,r[11]=y*M+E*F+b*Q+A*te,r[15]=y*L+E*D+b*z+A*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],g=e[14],_=e[3],S=e[7],m=e[11],p=e[15],y=l*g-c*h,E=o*g-c*f,b=o*h-l*f,A=a*g-c*u,T=a*h-l*u,d=a*f-o*u;return t*(S*y-m*E+p*b)-n*(_*y-m*A+p*T)+s*(_*E-S*A+p*d)-r*(_*b-S*T+m*d)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],g=e[11],_=e[12],S=e[13],m=e[14],p=e[15],y=t*o-n*a,E=t*l-s*a,b=t*c-r*a,A=n*l-s*o,T=n*c-r*o,d=s*c-r*l,M=u*S-f*_,L=u*m-h*_,R=u*p-g*_,U=f*m-h*S,F=f*p-g*S,D=h*p-g*m,G=y*D-E*F+b*U+A*R-T*L+d*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/G;return e[0]=(o*D-l*F+c*U)*V,e[1]=(s*F-n*D-r*U)*V,e[2]=(S*d-m*T+p*A)*V,e[3]=(h*T-f*d-g*A)*V,e[4]=(l*R-a*D-c*L)*V,e[5]=(t*D-s*R+r*L)*V,e[6]=(m*b-_*d-p*E)*V,e[7]=(u*d-h*b+g*E)*V,e[8]=(a*F-o*R+c*M)*V,e[9]=(n*R-t*F-r*M)*V,e[10]=(_*T-S*b+p*y)*V,e[11]=(f*b-u*T-g*y)*V,e[12]=(o*L-a*U-l*M)*V,e[13]=(t*U-n*L+s*M)*V,e[14]=(S*E-_*A-m*y)*V,e[15]=(u*A-f*E+h*y)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,g=r*u,_=r*f,S=a*u,m=a*f,p=o*f,y=l*c,E=l*u,b=l*f,A=n.x,T=n.y,d=n.z;return s[0]=(1-(S+p))*A,s[1]=(g+b)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(g-b)*T,s[5]=(1-(h+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(_+E)*d,s[9]=(m-y)*d,s[10]=(1-(h+S))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);const c=1/a,u=1/o,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=En,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s);let _,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===En)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Us)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s);let _,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===En)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Us)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jr.prototype.isMatrix4=!0;let st=jr;const ki=new N,vn=new st,Wd=new N(0,0,0),Xd=new N(1,1,1),ni=new N,Ws=new N,Qt=new N,Kl=new st,Zl=new us;class jn{constructor(e=0,t=0,n=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qd=0;const Jl=new N,zi=new us,Bn=new st,Xs=new N,ms=new N,$d=new N,Yd=new us,Ql=new N(1,0,0),jl=new N(0,1,0),ec=new N(0,0,1),tc={type:"added"},Kd={type:"removed"},Hi={type:"childadded",child:null},_a={type:"childremoved",child:null};let va=!0,xa=!0;class Ft extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new N,t=new jn,n=new us,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ze}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=va,this.matrixWorldAutoUpdate=xa,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(ms,Xs,this.up):Bn.lookAt(Xs,ms,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,$d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),va}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),va=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xa=e}}Ft.DEFAULT_UP=new N(0,1,0);class St extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zd={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Ma(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Od(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ma(a,r,e+1/3),this.g=Ma(a,r,e),this.b=Ma(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return je.workingToColorSpace(Ht.copy(this),e),Math.round(Qe(Ht.r*255,0,255))*65536+Math.round(Qe(Ht.g*255,0,255))*256+Math.round(Qe(Ht.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Lt){je.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(_i),xn.s===0&&(xn.h=_i.h),_i.s===0&&(_i.h=xn.h);const n=da(xn.h,_i.h,t),s=da(xn.s,_i.s,t),r=da(xn.l,_i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Xe;Xe.NAMES=zu;class il{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new il(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hu extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yn=new N,kn=new N,Sa=new N,zn=new N,Gi=new N,Vi=new N,nc=new N,ba=new N,Ea=new N,Ta=new N,wa=new ht,Aa=new ht,Ra=new ht;class Xn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),kn.subVectors(n,t),Sa.subVectors(e,t);const a=yn.dot(yn),o=yn.dot(kn),l=yn.dot(Sa),c=kn.dot(kn),u=kn.dot(Sa),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,g=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wa.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),wa.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,n),Ra.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wa,r.x),a.addScaledVector(Aa,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),kn.subVectors(e,t),yn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),yn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),ba.subVectors(e,n);const l=Gi.dot(ba),c=Vi.dot(ba);if(l<=0&&c<=0)return t.copy(n);Ea.subVectors(e,s);const u=Gi.dot(Ea),f=Vi.dot(Ea);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Gi,a);Ta.subVectors(e,r);const g=Gi.dot(Ta),_=Vi.dot(Ta);if(_>=0&&g<=_)return t.copy(r);const S=g*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Vi,o);const m=u*_-g*f;if(m<=0&&f-u>=0&&g-_>=0)return nc.subVectors(r,s),o=(f-u)/(f-u+(g-_)),t.copy(s).addScaledVector(nc,o);const p=1/(m+S+h);return a=S*p,o=h*p,t.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),$s.subVectors(this.max,gs),Wi.subVectors(e.a,gs),Xi.subVectors(e.b,gs),qi.subVectors(e.c,gs),!Ca(Jd,Wi,Xi,qi,$s)))return!1;ii.subVectors(Xi,Wi),si.subVectors(qi,Xi),vi.subVectors(Wi,qi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-vi.z,vi.y,ii.z,0,-ii.x,si.z,0,-si.x,vi.z,0,-vi.x,-ii.y,ii.x,0,-si.y,si.x,0,-vi.y,vi.x,0];return Ca(t,Wi,Xi,qi,$s)?(Ys.crossVectors(ii,si),t=[Ys.x,Ys.y,Ys.z],Ca(t,Wi,Xi,qi,$s)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,qs=new Fi,Wi=new N,Xi=new N,qi=new N,ii=new N,si=new N,vi=new N,gs=new N,$s=new N,Ys=new N,xi=new N,Jd=[1,0,0,0,1,0,0,0,1];function Ca(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Tt=new N,Ks=new Ie;let Qd=0;class Nn extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?ea(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bu(e,this.array)}}class Gu extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vu extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const jd=new Fi,_s=new N,Pa=new N;class Oi{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Pa)),this.expandByPoint(_s.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ef=0;const cn=new st,La=new Ft,$i=new N,jt=new Fi,vs=new Fi,An=new N,Zs=new N,Js=new N;class Ot extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Vu:Gu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Zs.addVectors(this.boundingBox.min,jt.min),Js.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Zs),this.boundingBox.expandByPoint(Js)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Zs.addVectors(jt.min,vs.min),Js.addVectors(jt.max,vs.max),jt.expandByPoint(Zs),jt.expandByPoint(Js)):(jt.expandByPoint(vs.min),jt.expandByPoint(vs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)An.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(An));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)An.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),An.add($i)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;const u=new N,f=new N,h=new N,g=new Ie,_=new Ie,S=new Ie,m=new N,p=new N;function y(L,R,U){c[L]=c[R]=c[U]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),f.sub(u),h.sub(u),_.sub(g),S.sub(g);const F=1/(_.x*S.y-S.x*_.y);isFinite(F)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(F),p.copy(h).multiplyScalar(_.x).addScaledVector(f,-S.x).multiplyScalar(F),o[L].add(m),o[R].add(m),o[U].add(m),l[L].add(p),l[R].add(p),l[U].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){const U=E[L],F=U.start,D=U.count;for(let G=F,V=Math.min(e.count,F+D);G<V;G+=3)y(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new N,A=new N,T=new N,d=new N;function M(L){T.fromBufferAttribute(s,L),d.copy(T);const R=o[L];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(d.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(d,b).normalize()),A.crossVectors(d,R);const F=A.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,g=e.count;h<g;h+=3){const _=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let g=0,_=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*u;for(let p=0;p<u;p++)h[_++]=c[g++]}return new Nn(h,u,f)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],g=e(h,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,g=f.length;h<g;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ic(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ic(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Xt=new N;class qr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ea(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bu(e,this.data.array)}}const Da=new N,nf=new N,sf=new ze;class ai{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Da.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Da),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||sf.getNormalMatrix(e),s=this.coplanarPoint(Da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rf=0;class ei extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Ls,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wu extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Yi;const xs=new N,Ki=new N,Zi=new N,Ji=new Ie,ys=new Ie,Xu=new st,Qs=new N,Ms=new N,js=new N,sc=new Ie,Ia=new Ie,rc=new Ie;class af extends Ft{constructor(e=new Wu){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tf(t,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new qr(n,3,0,!1)),Yi.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=Yi,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;er(Qs.set(-.5,-.5,0),Zi,a,Ki,s,r),er(Ms.set(.5,-.5,0),Zi,a,Ki,s,r),er(js.set(.5,.5,0),Zi,a,Ki,s,r),sc.set(0,0),Ia.set(1,0),rc.set(1,1);let o=e.ray.intersectTriangle(Qs,Ms,js,!1,xs);if(o===null&&(er(Ms.set(-.5,.5,0),Zi,a,Ki,s,r),Ia.set(0,1),o=e.ray.intersectTriangle(Qs,js,Ms,!1,xs),o===null))return;const l=e.ray.origin.distanceTo(xs);l<e.near||l>e.far||t.push({distance:l,point:xs.clone(),uv:Xn.getInterpolation(xs,Qs,Ms,js,sc,Ia,rc,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function er(i,e,t,n,s,r){Ji.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ys.x=r*Ji.x-s*Ji.y,ys.y=s*Ji.x+r*Ji.y):ys.copy(Ji),i.copy(e),i.x+=ys.x,i.y+=ys.y,i.applyMatrix4(Xu)}const Gn=new N,Ua=new N,tr=new N,nr=new N;class ta{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(tr),o=nr.dot(this.direction),l=-nr.dot(tr),c=nr.lengthSq(),u=Math.abs(1-a*a);let f,h,g,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const S=1/u;f*=S,h*=S,g=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ua).addScaledVector(tr,h),g}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,g=e.z-a.z,_=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,E=n.z-a.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(u);let d,M,L,R,U,F,D,G,V,Q,z,j;if(b>=A&&b>=T?(L=l,F=f,V=_,j=p,l>=0?(d=c,M=u,R=h,U=g,D=S,G=m,Q=y,z=E):(d=u,M=c,R=g,U=h,D=m,G=S,Q=E,z=y)):A>=T?(L=c,F=h,V=S,j=y,c>=0?(d=u,M=l,R=g,U=f,D=m,G=_,Q=E,z=p):(d=l,M=u,R=f,U=g,D=_,G=m,Q=p,z=E)):(L=u,F=g,V=m,j=E,u>=0?(d=l,M=c,R=f,U=h,D=_,G=S,Q=p,z=y):(d=c,M=l,R=h,U=f,D=S,G=_,Q=y,z=p)),L===0)return null;const X=d/L,te=M/L,Se=1/L,Ee=R-X*F,Ke=U-te*F,Z=D-X*V,xe=G-te*V,we=Q-X*j,De=z-te*j,ye=we*xe-De*Z,He=Ee*De-Ke*we,bt=Z*Ke-xe*Ee;if(s){if(ye<0||He<0||bt<0)return null}else if((ye<0||He<0||bt<0)&&(ye>0||He>0||bt>0))return null;const Ue=ye+He+bt;if(Ue===0)return null;const rt=Se*(ye*F+He*V+bt*j);return(Ue>0?rt<0:rt>0)?null:this.at(rt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bn extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ac=new st,yi=new ta,ir=new Oi,oc=new N,sr=new N,rr=new N,ar=new N,lc=new N,cc=new N,uc=new N,or=new Ie,lr=new Ie,cr=new Ie,Na=new ht,ur=new ht,hc=new N,hr=new N;class $e extends Ft{constructor(e=new Ot,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ur.setScalar(0);for(let c=0,u=a.length;c<u;c++){const f=l[c];f!==0&&(Na.fromBufferAttribute(a[c],t),o?ur.addScaledVector(Na,f):ur.addScaledVector(Na.sub(n),f))}n.add(ur)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(ir.containsPoint(yi.origin)===!1&&(yi.intersectSphere(ir,oc)===null||yi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),yi.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const m=h[_],p=a[m.materialIndex],y=Math.max(m.start,g.start),E=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let b=y,A=E;b<A;b+=3){const T=o.getX(b),d=o.getX(b+1),M=o.getX(b+2);s=dr(this,p,e,n,c,u,f,T,d,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let m=_,p=S;m<p;m+=3){const y=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=dr(this,a,e,n,c,u,f,y,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const m=h[_],p=a[m.materialIndex],y=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let b=y,A=E;b<A;b+=3){const T=b,d=b+1,M=b+2;s=dr(this,p,e,n,c,u,f,T,d,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let m=_,p=S;m<p;m+=3){const y=m,E=m+1,b=m+2;s=dr(this,a,e,n,c,u,f,y,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function of(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:i}}function dr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,sr),i.getVertexAttribute("position",l,rr),i.getVertexAttribute("position",c,ar);const u=of(i,e,t,n,sr,rr,ar,hc);if(u){const f=new N;Xn.getBarycoord(hc,sr,rr,ar,f),s&&(i.getVertexAttribute("uv",o,or),i.getVertexAttribute("uv",l,lr),i.getVertexAttribute("uv",c,cr),u.uv=new Ie().addScaledVector(or,f.x).addScaledVector(lr,f.y).addScaledVector(cr,f.z)),r&&(i.getVertexAttribute("uv1",o,or),i.getVertexAttribute("uv1",l,lr),i.getVertexAttribute("uv1",c,cr),u.uv1=new Ie().addScaledVector(or,f.x).addScaledVector(lr,f.y).addScaledVector(cr,f.z)),a&&(i.getVertexAttribute("normal",o,lc),i.getVertexAttribute("normal",l,cc),i.getVertexAttribute("normal",c,uc),u.normal=new N().addScaledVector(lc,f.x).addScaledVector(cc,f.y).addScaledVector(uc,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};Xn.getNormal(sr,rr,ar,h.normal),u.face=h,u.barycoord=f}return u}class qu extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mt,u=Mt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qi=new st,fc=new st,fr=[],pc=new Fi,lf=new st,Ss=new $e,bs=new Oi;class cf extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),pc.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),bs.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),fc.multiplyMatrices(n,Qi),Ss.matrixWorld=fc,Ss.raycast(e,fr);for(let a=0,o=fr.length;a<o;a++){const l=fr[a];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qu(new Float32Array(s*this.count),s,this.count,Jo,fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Mi=new Oi,uf=new Ie(.5,.5),pr=new N;class Ns{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],g=r[7],_=r[8],S=r[9],m=r[10],p=r[11],y=r[12],E=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,g-u,p-_,A-y).normalize(),s[1].setComponents(c+a,g+u,p+_,A+y).normalize(),s[2].setComponents(c+o,g+f,p+S,A+E).normalize(),s[3].setComponents(c-o,g-f,p-S,A-E).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,g-h,p-m,A-b).normalize();else if(s[4].setComponents(c-l,g-h,p-m,A-b).normalize(),t===En)s[5].setComponents(c+l,g+h,p+m,A+b).normalize();else if(t===Us)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=uf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new st;class sl{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new sl().copy(this)}}class Uo extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $r=new N,Yr=new N,gc=new st,Es=new ta,mr=new Oi,Fa=new N,_c=new N;class vc extends Ft{constructor(e=new Ot,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$r.fromBufferAttribute(t,s-1),Yr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$r.distanceTo(Yr);e.setAttribute("lineDistance",new dt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,e.ray.intersectsSphere(mr)===!1)return;gc.copy(s).invert(),Es.copy(e.ray).applyMatrix4(gc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const g=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let S=g,m=_-1;S<m;S+=c){const p=u.getX(S),y=u.getX(S+1),E=gr(this,e,Es,l,p,y,S);E&&t.push(E)}if(this.isLineLoop){const S=u.getX(_-1),m=u.getX(g),p=gr(this,e,Es,l,S,m,_-1);p&&t.push(p)}}else{const g=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=g,m=_-1;S<m;S+=c){const p=gr(this,e,Es,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=gr(this,e,Es,l,_-1,g,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if($r.fromBufferAttribute(o,s),Yr.fromBufferAttribute(o,r),t.distanceSqToSegment($r,Yr,Fa,_c)>n)return;Fa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fa);if(!(c<e.near||c>e.far))return{distance:c,point:_c.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class $u extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new st,No=new ta,_r=new Oi,vr=new N;class hf extends Ft{constructor(e=new Ot,t=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;xc.copy(s).invert(),No.copy(e.ray).applyMatrix4(xc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=h,S=g;_<S;_++){const m=c.getX(_);vr.fromBufferAttribute(f,m),yc(vr,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=h,S=g;_<S;_++)vr.fromBufferAttribute(f,_),yc(vr,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function yc(i,e,t,n,s,r,a){const o=No.distanceSqToPoint(i);if(o<t){const l=new N;No.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yu extends Vt{constructor(e=[],t=hi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ks extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends Vt{constructor(e,t,n=Fn,s,r,a,o=Mt,l=Mt,c,u=Qn,f=1){if(u!==Qn&&u!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ku extends os{constructor(e,t=Fn,n=hi,s,r,a=Mt,o=Mt,l,c=Qn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zu extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function _(S,m,p,y,E,b,A,T,d,M,L){const R=b/d,U=A/M,F=b/2,D=A/2,G=T/2,V=d+1,Q=M+1;let z=0,j=0;const X=new N;for(let te=0;te<Q;te++){const Se=te*U-D;for(let Ee=0;Ee<V;Ee++){const Ke=Ee*R-F;X[S]=Ke*y,X[m]=Se*E,X[p]=G,c.push(X.x,X.y,X.z),X[S]=0,X[m]=0,X[p]=T>0?1:-1,u.push(X.x,X.y,X.z),f.push(Ee/d),f.push(1-te/M),z+=1}}for(let te=0;te<M;te++)for(let Se=0;Se<d;Se++){const Ee=h+Se+V*te,Ke=h+Se+V*(te+1),Z=h+(Se+1)+V*(te+1),xe=h+(Se+1)+V*te;l.push(Ee,Ke,xe),l.push(Ke,Z,xe),j+=6}o.addGroup(g,j,L),g+=j,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class qn extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],g=[];let _=0;const S=[],m=n/2;let p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(g,2));function y(){const b=new N,A=new N;let T=0;const d=(t-e)/n;for(let M=0;M<=r;M++){const L=[],R=M/r,U=R*(t-e)+e;for(let F=0;F<=s;F++){const D=F/s,G=D*l+o,V=Math.sin(G),Q=Math.cos(G);A.x=U*V,A.y=-R*n+m,A.z=U*Q,f.push(A.x,A.y,A.z),b.set(V,d,Q).normalize(),h.push(b.x,b.y,b.z),g.push(D,1-R),L.push(_++)}S.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){const R=S[L][M],U=S[L+1][M],F=S[L+1][M+1],D=S[L][M+1];(e>0||L!==0)&&(u.push(R,U,D),T+=3),(t>0||L!==r-1)&&(u.push(U,F,D),T+=3)}c.addGroup(p,T,0),p+=T}function E(b){const A=_,T=new Ie,d=new N;let M=0;const L=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*R,0),h.push(0,R,0),g.push(.5,.5),_++;const U=_;for(let F=0;F<=s;F++){const G=F/s*l+o,V=Math.cos(G),Q=Math.sin(G);d.x=L*Q,d.y=m*R,d.z=L*V,f.push(d.x,d.y,d.z),h.push(0,R,0),T.x=V*.5+.5,T.y=Q*.5*R+.5,g.push(T.x,T.y),_++}for(let F=0;F<s;F++){const D=A+F,G=U+F;b===!0?u.push(G,G+1,D):u.push(G+1,G,D),M+=3}c.addGroup(p,M,b===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends qn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class al extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const E=new N,b=new N,A=new N;for(let T=0;T<t.length;T+=3)g(t[T+0],E),g(t[T+1],b),g(t[T+2],A),l(E,b,A,y)}function l(y,E,b,A){const T=A+1,d=[];for(let M=0;M<=T;M++){d[M]=[];const L=y.clone().lerp(b,M/T),R=E.clone().lerp(b,M/T),U=T-M;for(let F=0;F<=U;F++)F===0&&M===T?d[M][F]=L:d[M][F]=L.clone().lerp(R,F/U)}for(let M=0;M<T;M++)for(let L=0;L<2*(T-M)-1;L++){const R=Math.floor(L/2);L%2===0?(h(d[M][R+1]),h(d[M+1][R]),h(d[M][R])):(h(d[M][R+1]),h(d[M+1][R+1]),h(d[M+1][R]))}}function c(y){const E=new N;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(y),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){const y=new N;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(b,1-A)}_(),f()}function f(){for(let y=0;y<a.length;y+=6){const E=a[y+0],b=a[y+2],A=a[y+4],T=Math.max(E,b,A),d=Math.min(E,b,A);T>.9&&d<.1&&(E<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function g(y,E){const b=y*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function _(){const y=new N,E=new N,b=new N,A=new N,T=new Ie,d=new Ie,M=new Ie;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),d.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),A.copy(y).add(E).add(b).divideScalar(3);const U=m(A);S(T,R+0,y,U),S(d,R+2,E,U),S(M,R+4,b,U)}}function S(y,E,b,A){A<0&&y.x===1&&(a[E]=y.x-1),b.x===0&&b.z===0&&(a[E]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.vertices,e.indices,e.radius,e.detail)}}class ol extends al{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ol(e.radius,e.detail)}}class zs extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,g=[],_=[],S=[],m=[];for(let p=0;p<u;p++){const y=p*h-a;for(let E=0;E<c;E++){const b=E*f-r;_.push(b,-y,0),S.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const E=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),T=y+1+c*p;g.push(E,b,T),g.push(b,A,T)}this.setIndex(g),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.width,e.height,e.widthSegments,e.heightSegments)}}class ll extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=e;const h=(t-e)/s,g=new N,_=new Ie;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){const p=r+m/n*a;g.x=f*Math.cos(p),g.y=f*Math.sin(p),l.push(g.x,g.y,g.z),c.push(0,0,1),_.x=(g.x/t+1)/2,_.y=(g.y/t+1)/2,u.push(_.x,_.y)}f+=h}for(let S=0;S<s;S++){const m=S*(n+1);for(let p=0;p<n;p++){const y=p+m,E=y,b=y+n+1,A=y+n+2,T=y+1;o.push(E,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ti extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new N,h=new N,g=[],_=[],S=[],m=[];for(let p=0;p<=n;p++){const y=[],E=p/n,b=a+E*o,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A);let d=0;p===0&&a===0?d=.5/t:p===n&&l===Math.PI&&(d=-.5/t);for(let M=0;M<=t;M++){const L=M/t,R=s+L*r;f.x=-T*Math.cos(R),f.y=A,f.z=T*Math.sin(R),_.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),m.push(L+d,1-E),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const E=u[p][y+1],b=u[p][y],A=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&g.push(E,b,T),(p!==n-1||l<Math.PI)&&g.push(b,A,T)}this.setIndex(g),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wi extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new N,g=new N,_=new N;for(let S=0;S<=n;S++){const m=a+S/n*o;for(let p=0;p<=s;p++){const y=p/s*r;g.x=(e+t*Math.cos(m))*Math.cos(y),g.y=(e+t*Math.cos(m))*Math.sin(y),g.z=t*Math.sin(m),c.push(g.x,g.y,g.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),_.subVectors(g,h).normalize(),u.push(_.x,_.y,_.z),f.push(p/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){const p=(s+1)*S+m-1,y=(s+1)*(S-1)+m-1,E=(s+1)*(S-1)+m,b=(s+1)*S+m;l.push(p,y,b),l.push(y,E,b)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ls(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Mc(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=ls(i[t]);for(const s in n)e[s]=n[s]}return e}function Mc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function df(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const ff={clone:ls,merge:qt};var pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Di extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gf extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cs extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _f extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vf extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xf extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class cl extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class yf extends cl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Oa=new st,Sc=new N,bc=new N;class Qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sc),bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xr=new N,yr=new us,Rn=new N;class ju extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xr,yr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,yr,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xr,yr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,yr,Rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ri=new N,Ec=new Ie,Tc=new Ie;class hn extends ju{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,Tc),t.subVectors(Tc,Ec)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Mf extends Qu{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class eh extends cl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class th extends ju{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sf extends Qu{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ba extends cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ji=-90,es=1;class ul extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(ji,es,e,t);s.layers=this.layers,this.add(s);const r=new hn(ji,es,e,t);r.layers=this.layers,this.add(r);const a=new hn(ji,es,e,t);a.layers=this.layers,this.add(a);const o=new hn(ji,es,e,t);o.layers=this.layers,this.add(o);const l=new hn(ji,es,e,t);l.layers=this.layers,this.add(l);const c=new hn(ji,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class bf extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const wc=new st;class Ef{constructor(e,t,n=0,s=1/0){this.ray=new ta(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wc),this}intersectObject(e,t=!0,n=[]){return Fo(e,this,n,t),n.sort(Ac),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fo(e[s],this,n,t);return n.sort(Ac),n}}function Ac(i,e){return i.distance-e.distance}function Fo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Fo(r[a],e,t,!0)}}function Rc(i,e,t,n){const s=Tf(n);switch(t){case Pu:return i*e;case Jo:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case Lu:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case kr:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zr:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tf(i){switch(i){case nn:case wu:return{byteLength:1,components:1};case Is:case Au:case On:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case Fn:case Yo:case fn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wf(i){const e=new WeakMap;function t(l,c){const u=l.array,f=l.usage,h=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){const S=h[g],m=h[_];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++g,h[g]=m)}h.length=g+1;for(let _=0,S=h.length;_<S;_++){const m=h[_];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vp=`#ifdef USE_ANISOTROPY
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform float backgroundBlurriness;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,jm=`#define TOON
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
}`,e0=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,s0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:Pf,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:If,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:Ff,begin_vertex:Of,beginnormal_vertex:Bf,bsdfs:kf,iridescence_fragment:zf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:$f,color_pars_vertex:Yf,color_vertex:Kf,common:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Qf,displacementmap_vertex:jf,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:vp,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:up,fog_fragment:hp,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:xp,lights_toon_pars_fragment:yp,lights_phong_fragment:Mp,lights_phong_pars_fragment:Sp,lights_physical_fragment:bp,lights_physical_pars_fragment:Ep,lights_fragment_begin:Tp,lights_fragment_maps:wp,lights_fragment_end:Ap,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Ip,map_pars_fragment:Up,map_particle_fragment:Np,map_particle_pars_fragment:Fp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Bp,morphinstance_vertex:kp,morphcolor_vertex:zp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Vp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:$p,normal_vertex:Yp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:jp,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:um,shadowmask_pars_fragment:hm,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:_m,tonemapping_fragment:vm,tonemapping_pars_fragment:xm,transmission_fragment:ym,transmission_pars_fragment:Mm,uv_pars_fragment:Sm,uv_pars_vertex:bm,uv_vertex:Em,worldpos_vertex:Tm,background_vert:wm,background_frag:Am,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Pm,cube_frag:Lm,depth_vert:Dm,depth_frag:Im,distance_vert:Um,distance_frag:Nm,equirect_vert:Fm,equirect_frag:Om,linedashed_vert:Bm,linedashed_frag:km,meshbasic_vert:zm,meshbasic_frag:Hm,meshlambert_vert:Gm,meshlambert_frag:Vm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:$m,meshphong_vert:Ym,meshphong_frag:Km,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Qm,meshtoon_frag:jm,points_vert:e0,points_frag:t0,shadow_vert:n0,shadow_frag:i0,sprite_vert:s0,sprite_frag:r0};class hl extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:is});r.uniforms.tEquirect.value=t;const a=new $e(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=Zt),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ih{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ul(1,10,null),this._boxMesh=new $e(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Kr(i,e,t){return new hl(i,{minFilter:rs,generateMipmaps:e,type:On,colorSpace:Gr,depthBuffer:t})}function hs(i,e,t){return new Di({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:$t,blending:is,depthTest:!1,depthWrite:!1})}function Cc(i){return hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pc(i){return hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const a0=256,Lc=256,o0=512;class l0{constructor(e){this._cubeMapGenerator=new ih(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),a0),o=Math.min(2*a,Lc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kr(a,!1,!1),n.texture.minFilter=Zt);const f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c0());const h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===hi||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Io(s),Lc),o0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function c0(){return hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Dn={basic:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:qt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:qt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:qt([ve.points,ve.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:qt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:qt([ve.common,ve.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:qt([ve.sprite,ve.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:qt([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:qt([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Dn.physical={uniforms:qt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Mr={r:0,b:0,g:0},u0=new st,sh=new ze;sh.set(-1,0,0,0,1,0,0,0,1);function h0(i,e,t,n,s,r){const a=new Xe(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null,g=new WeakMap,_=null;function S(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){const d=T.mapping;(d===hi||d===Pi||d===Dr||d===Ir)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(A):T=e.get(T)}return T}function m(A){const T=A.background;let d=g.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(A,d));const M=A.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==M){const L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new l0(i)),d.renderTarget=_.fromTexture(T,M,d.renderTarget),d.texture!==T&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),T.addEventListener("dispose",d.onTextureDispose),d.texture=T),d.version=T.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function p(A){let T=!1;const d=S(A);d===null?E(a,o):d&&d.isColor&&(E(d,1),T=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,T){const d=S(T);d&&d.isCubeTexture?(c===void 0&&(c=new $e(new Yt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:ls(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sh),c.material.toneMapped=je.getTransfer(d.colorSpace)!==at,(u!==d||f!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new $e(new zs(2,2),new Di({name:"BackgroundMaterial",uniforms:ls(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=je.getTransfer(d.colorSpace)!==at,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,T){A.getRGB(Mr,Ju(i)),t.buffers.color.setClear(Mr.r,Mr.g,Mr.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:p,addToRenderList:y,dispose:b}}function d0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(U,F,D,G,V){let Q=!1;const z=f(U,G,D,F);r!==z&&(r=z,c(r.object)),Q=g(U,G,D,V),Q&&_(U,G,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(U,F,D,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function f(U,F,D,G){const V=G.wireframe===!0;let Q=n[F.id];Q===void 0&&(Q={},n[F.id]=Q);const z=U.isInstancedMesh===!0?U.id:0;let j=Q[z];j===void 0&&(j={},Q[z]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let te=X[V];return te===void 0&&(te=h(l()),X[V]=te),te}function h(U){const F=[],D=[],G=[];for(let V=0;V<t;V++)F[V]=0,D[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:G,object:U,attributes:{},index:null}}function g(U,F,D,G){const V=r.attributes,Q=F.attributes;let z=0;const j=D.getAttributes();for(const X in j)if(j[X].location>=0){const Se=V[X];let Ee=Q[X];if(Ee===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),Se===void 0||Se.attribute!==Ee||Ee&&Se.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function _(U,F,D,G){const V={},Q=F.attributes;let z=0;const j=D.getAttributes();for(const X in j)if(j[X].location>=0){let Se=Q[X];Se===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor));const Ee={};Ee.attribute=Se,Se&&Se.data&&(Ee.data=Se.data),V[X]=Ee,z++}r.attributes=V,r.attributesNum=z,r.index=G}function S(){const U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function m(U){p(U,0)}function p(U,F){const D=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),V[U]!==F&&(i.vertexAttribDivisor(U,F),V[U]=F)}function y(){const U=r.newAttributes,F=r.enabledAttributes;for(let D=0,G=F.length;D<G;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function E(U,F,D,G,V,Q,z){z===!0?i.vertexAttribIPointer(U,F,D,V,Q):i.vertexAttribPointer(U,F,D,G,V,Q)}function b(U,F,D,G){S();const V=G.attributes,Q=D.getAttributes(),z=F.defaultAttributeValues;for(const j in Q){const X=Q[j];if(X.location>=0){let te=V[j];if(te===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){const Se=te.normalized,Ee=te.itemSize,Ke=e.get(te);if(Ke===void 0)continue;const Z=Ke.buffer,xe=Ke.type,we=Ke.bytesPerElement,De=xe===i.INT||xe===i.UNSIGNED_INT||te.gpuType===Yo;if(te.isInterleavedBufferAttribute){const ye=te.data,He=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,bt=te.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue,ye.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)m(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ue=0;Ue<X.locationSize;Ue++)E(X.location+Ue,Ee/X.locationSize,xe,Se,He*we,(bt+Ee/X.locationSize*Ue)*we,De)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye,te.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ye=0;ye<X.locationSize;ye++)E(X.location+ye,Ee/X.locationSize,xe,Se,Ee*we,Ee/X.locationSize*ye*we,De)}}else if(z!==void 0){const Se=z[j];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(X.location,Se);break;case 3:i.vertexAttrib3fv(X.location,Se);break;case 4:i.vertexAttrib4fv(X.location,Se);break;default:i.vertexAttrib1fv(X.location,Se)}}}}y()}function A(){L();for(const U in n){const F=n[U];for(const D in F){const G=F[D];for(const V in G){const Q=G[V];for(const z in Q)u(Q[z].object),delete Q[z];delete G[V]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;const F=n[U.id];for(const D in F){const G=F[D];for(const V in G){const Q=G[V];for(const z in Q)u(Q[z].object),delete Q[z];delete G[V]}}delete n[U.id]}function d(U){for(const F in n){const D=n[F];for(const G in D){const V=D[G];if(V[U.id]===void 0)continue;const Q=V[U.id];for(const z in Q)u(Q[z].object),delete Q[z];delete V[U.id]}}}function M(U){for(const F in n){const D=n[F],G=U.isInstancedMesh===!0?U.id:0,V=D[G];if(V!==void 0){for(const Q in V){const z=V[Q];for(const j in z)u(z[j].object),delete z[j];delete V[Q]}delete D[G],Object.keys(D).length===0&&delete n[F]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function f0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==In&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const M=d===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==nn&&d!==fn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:A,samples:T}}function m0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ai,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const g=f.length!==0||h||n!==0||s;return s=h,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,g){const _=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,E=y*4;let b=p.clippingState||null;l.value=b,b=u(_,h,E,g);for(let A=0;A!==E;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,g,_){const S=f!==null?f.length:0;let m=null;if(S!==0){if(m=l.value,_!==!0||m===null){const p=g+S*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=g;E!==S;++E,b+=4)a.copy(f[E]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}const Dc=256,g0=3,_0=20,rh=256,ah=16,v0=3,x0=new N,y0=new Xe;class Fs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=x0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(y0));const m=new ul(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dc,Io(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Pi?this._setSize(e.image.length===0?Dc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Kr(e,!1,!1),n=Math.log2(e)-g0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kr(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=S0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ah);for(let a=0;a<=n;a++){const o=Fs.lodToRoughness(a,n);if(a>n-v0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(rh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function M0(){return hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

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
	`)}function S0(){return hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ah}},`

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
	`)}function b0(){return hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function E0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){const g=h.mapping;if(g===Dr||g===Ir)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const S=new hl(_.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,_=g===Dr||g===Ir,S=g===hi||g===Pi;if(_||S){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Fs(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return _&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Fs(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,g){return g===Dr?h.mapping=hi:g===Ir&&(h.mapping=Pi),h}function l(h){let g=0;const _=6;for(let S=0;S<_;S++)h[S]!==void 0&&g++;return g===_}function c(h){const g=h.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function u(h){const g=h.target;g.removeEventListener("dispose",u);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function T0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(_){const S=_.attributes;for(const m in S)e.update(S[m],i.ARRAY_BUFFER)}function f(_){const S=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const y=S!==null?S.count:m.count-1,E=m.count>=65535?Vu:Gu,b=new E(Math.ceil(y/3)*6,1),A=b.array;if(S!==null){const d=S.array;p=S.version;for(let M=0,L=0;M<y;M+=3){const R=d[M+0],U=d[M+1],F=d[M+2];A[L++]=R,A[L++]=U,A[L++]=U,A[L++]=F,A[L++]=F,A[L++]=R}}else{p=m.version;for(let d=0,M=0;d<y;d+=3){const L=d+0,R=d+1,U=d+2;A[M++]=L,A[M++]=R,A[M++]=R,A[M++]=U,A[M++]=U,A[M++]=L}}b.version=p;const T=r.get(_);T&&e.remove(T),r.set(_,b)}function h(_){const S=r.get(_);if(S){const m=_.index;m!==null&&S.version<m.version&&f(_)}else f(_);return r.get(_)}function g(){for(const _ in s){const S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function A0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,f*a,g),t.update(h,n,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,g);let S=0;for(let m=0;m<g;m++)S+=h[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function R0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,e,t){const n=new WeakMap,s=new ht;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var g=R;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;_===!0&&(b=1),S===!0&&(b=2),m===!0&&(b=3);let A=o.attributes.position.count*b,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const d=new Float32Array(A*T*4*f),M=new ku(d,A,T,f);M.type=fn,M.needsUpdate=!0;const L=b*4;for(let U=0;U<f;U++){const F=p[U],D=y[U],G=E[U],V=A*T*4*U;for(let Q=0;Q<F.count;Q++){const z=Q*L;_===!0&&(s.fromBufferAttribute(F,Q),d[V+z+0]=s.x,d[V+z+1]=s.y,d[V+z+2]=s.z,d[V+z+3]=0),S===!0&&(s.fromBufferAttribute(D,Q),d[V+z+4]=s.x,d[V+z+5]=s.y,d[V+z+6]=s.z,d[V+z+7]=0),m===!0&&(s.fromBufferAttribute(G,Q),d[V+z+8]=s.x,d[V+z+9]=s.y,d[V+z+10]=s.z,d[V+z+11]=G.itemSize===4?s.w:1)}}h={count:f,texture:M,size:new Ie(A,T)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const S=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function P0(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const L0={[xu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[bu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){const a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ot;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));const f=new gf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new $e(u,f),g=new th(-1,1,1,-1,0,1);let _=null,S=null,m=!1,p,y=null,E=[],b=!1,A=performance.now();this.setSize=function(T,d){a.setSize(T,d),o!==null&&o.setSize(T,d),l!==null&&l.setSize(T,d);for(let M=0;M<E.length;M++){const L=E[M];L.setSize&&L.setSize(T,d)}},this.setEffects=function(T){E=T,b=E.length>0&&E[0].isRenderPass===!0;const d=a.width,M=a.height;E.length>0&&o===null&&(o=new Un(d,M,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Un(d,M,{type:On,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new os(d,M),r===!0&&(c.format=Wn,c.type=as)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){const U=E[R];U.setSize&&U.setSize(d,M),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,d){if(m||T.toneMapping===Zn&&E.length===0)return!1;if(y=d,d!==null){const M=d.width,L=d.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return b===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=p,m=!0;const d=performance.now(),M=(d-A)/1e3;A=d;let L=a,R=o;for(let U=0;U<E.length;U++){const F=E[U];F.enabled!==!1&&(F.render(T,R,L,M),F.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(_!==T.outputColorSpace||S!==T.toneMapping){_=T.outputColorSpace,S=T.toneMapping,f.defines={},je.getTransfer(_)===at&&(f.defines.SRGB_TRANSFER="");const U=L0[S];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(y),T.render(h,g),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}const oh=new Vt,lh=new os(1,1),ch=new Ku(1),uh=new ku,hh=new Vd,dh=new Yu,Ic=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function na(i,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function F0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function O0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ct(t,n)}}function B0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Ct(t,n)}}function k0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Ct(t,n)}}function z0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function W0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function ia(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function Y0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ia(lh):r=oh,t.setTexture2D(e||r,s)}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hh,s)}function Z0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ia(ch):r=dh,t.setTextureCube(e||r,s)}function J0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uh,s)}function Q0(i){switch(i){case 5126:return I0;case 35664:return U0;case 35665:return N0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return z0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}function j0(i,e){i.uniform1fv(this.addr,e)}function eg(i,e){const t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function tg(i,e){const t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function ng(i,e){const t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function ig(i,e){const t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sg(i,e){const t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rg(i,e){const t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ag(i,e){i.uniform1iv(this.addr,e)}function og(i,e){i.uniform2iv(this.addr,e)}function lg(i,e){i.uniform3iv(this.addr,e)}function cg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function dg(i,e){i.uniform3uiv(this.addr,e)}function fg(i,e){i.uniform4uiv(this.addr,e)}function pg(i,e,t){const n=this.cache,s=e.length,r=na(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ia(lh):a=oh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function mg(i,e,t){const n=this.cache,s=e.length,r=na(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hh,r[a])}function gg(i,e,t){const n=this.cache,s=e.length,r=na(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ia(ch):a=dh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _g(i,e,t){const n=this.cache,s=e.length,r=na(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uh,r[a])}function vg(i){switch(i){case 5126:return j0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}class xg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q0(t.type)}}class yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function Bc(i,e){i.seq.push(e),i.map[e.id]=e}function Sg(i,e,t){const n=i.name,s=n.length;for(ka.lastIndex=0;;){const r=ka.exec(n),a=ka.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(t,c===void 0?new xg(o,i,e):new yg(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Mg(o),Bc(t,f)),t=f}}}class Br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Sg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function kc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bg=37297;let Eg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zc=new ze;function wg(i){je._getMatrix(zc,je.workingColorSpace,i);const e=`mat3( ${zc.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),o)}else return r}function Ag(i,e){const t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Rg={[xu]:"Linear",[yu]:"Reinhard",[Mu]:"Cineon",[$o]:"ACESFilmic",[bu]:"AgX",[Eu]:"Neutral",[Su]:"Custom"};function Cg(i,e){const t=Rg[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sr=new N;function Pg(){je.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),e=Sr.y.toFixed(4),t=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Dg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ig(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cs(i){return i!==""}function Gc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(i){return i.replace(Ug,Ng)}function Ng(i,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oo(t)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(Fg,Og)}function Og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Bg={[Lr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function kg(i){return Bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zg={[Pi]:"ENVMAP_MODE_REFRACTION"};function Hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gg={[qo]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function Wg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=kg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hg(t),f=Vg(t),h=Lg(t),g=Dg(r),_=s.createProgram();let S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),m.length>0&&(m+=`
`)):(S=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),m=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?We.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=Oo(a),a=Gc(a,t),a=Vc(a,t),o=Oo(o),o=Gc(o,t),o=Vc(o,t),a=Wc(a),o=Wc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+S+a,E=p+m+o,b=kc(s,s.VERTEX_SHADER,y),A=kc(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(A)||"",G=U.trim(),V=F.trim(),Q=D.trim();let z=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,A);else{const X=Hc(s,b,"vertex"),te=Hc(s,A,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+te)}else G!==""?Be("WebGLProgram: Program Info Log:",G):(V===""||Q==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:G,vertexShader:{log:V,prefix:S},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(b),s.deleteShader(A),d=new Br(s,_),M=Ig(s,_)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,bg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=A,this}let Xg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $g(e),t.set(e,n)),n}}class $g{constructor(e){this.id=Xg++,this.code=e,this.usedTimes=0}}function Yg(i){return i===Li||i===kr||i===zr}function Kg(i,e,t,n,s,r){const a=new nl,o=new qg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,L,R,U,F){const D=R.fog,G=U.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=e.get(d.envMap||V,Q),j=h[d.type];let X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&Be("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));const te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=te!==void 0?te.length:0;let Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let Ke,Z,xe,we;if(j){const _e=Dn[j];Ke=_e.vertexShader,Z=_e.fragmentShader}else{Ke=d.vertexShader,Z=d.fragmentShader;const _e=o.getVertexShaderStage(d),Ve=o.getFragmentShaderStage(d);o.update(d,_e,Ve),xe=_e.id,we=Ve.id}const De=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),He=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,Ue=!!d.map,rt=!!d.matcap,ft=!!z,Ze=ft&&z.isPMREMTexture===!0,Dt=!!d.aoMap,vt=!!d.lightMap,rn=!!d.bumpMap&&d.wireframe===!1,pt=!!d.normalMap,pn=!!d.displacementMap,It=!!d.emissiveMap,Jt=!!d.metalnessMap,an=!!d.roughnessMap,on=d.anisotropy>0,I=d.clearcoat>0,ln=d.diffuseRoughness>0,mt=d.dispersion>0,gt=d.retroreflectivity>0,ue=d.iridescence>0,wt=d.sheen>0,Ne=d.transmission>0,ke=on&&!!d.anisotropyMap,w=I&&!!d.clearcoatMap,v=I&&!!d.clearcoatNormalMap,O=I&&!!d.clearcoatRoughnessMap,ne=ln&&!!d.diffuseRoughnessMap,J=ue&&!!d.iridescenceMap,le=ue&&!!d.iridescenceThicknessMap,he=wt&&!!d.sheenColorMap,Y=wt&&!!d.sheenRoughnessMap,K=!!d.specularMap,ce=!!d.specularColorMap,Te=!!d.specularIntensityMap,C=Ne&&!!d.transmissionMap,q=Ne&&!!d.thicknessMap,ie=!!d.gradientMap,oe=!!d.alphaMap,me=d.alphaTest>0,ge=!!d.alphaHash,Fe=!!d.extensions;let se=Zn;d.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(se=i.toneMapping);const Ge=Ze?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pe={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Ke,fragmentShader:Z,defines:d.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:He,instancingColor:He&&U.instanceColor!==null,instancingMorph:He&&U.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ue,matcap:rt,envMap:ft,envMapMode:ft&&z.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ge.length-1:null,envMapSize:Ze?Ge[0].width:null,aoMap:Dt,lightMap:vt,bumpMap:rn,normalMap:pt,displacementMap:pn,emissiveMap:It,normalMapObjectSpace:pt&&d.normalMapType===wd,normalMapTangentSpace:pt&&d.normalMapType===Hr,packedNormalMap:pt&&d.normalMapType===Hr&&Yg(d.normalMap.format),metalnessMap:Jt,roughnessMap:an,anisotropy:on,anisotropyMap:ke,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:ln,diffuseRoughnessMap:ne,dispersion:mt,retroreflection:gt,iridescence:ue,iridescenceMap:J,iridescenceThicknessMap:le,sheen:wt,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ce,specularIntensityMap:Te,transmission:Ne,transmissionMap:C,thicknessMap:q,gradientMap:ie,opaque:d.transparent===!1&&d.blending===Ls&&d.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ge,combine:d.combine,mapUv:Ue&&g(d.map.channel),aoMapUv:Dt&&g(d.aoMap.channel),lightMapUv:vt&&g(d.lightMap.channel),bumpMapUv:rn&&g(d.bumpMap.channel),normalMapUv:pt&&g(d.normalMap.channel),displacementMapUv:pn&&g(d.displacementMap.channel),emissiveMapUv:It&&g(d.emissiveMap.channel),metalnessMapUv:Jt&&g(d.metalnessMap.channel),roughnessMapUv:an&&g(d.roughnessMap.channel),anisotropyMapUv:ke&&g(d.anisotropyMap.channel),clearcoatMapUv:w&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(d.sheenRoughnessMap.channel),specularMapUv:K&&g(d.specularMap.channel),specularColorMapUv:ce&&g(d.specularColorMap.channel),specularIntensityMapUv:Te&&g(d.specularIntensityMap.channel),transmissionMapUv:C&&g(d.transmissionMap.channel),thicknessMapUv:q&&g(d.thicknessMap.channel),alphaMapUv:oe&&g(d.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(pt||on),vertexNormals:!!G.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Ue||oe),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||G.attributes.normal===void 0&&pt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ue&&d.map.isVideoTexture===!0&&je.getTransfer(d.map.colorSpace)===at,decodeVideoTextureEmissive:It&&d.emissiveMap.isVideoTexture===!0&&je.getTransfer(d.emissiveMap.colorSpace)===at,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===tn,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Fe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&d.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function S(d){const M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(const L in d.defines)M.push(L),M.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(m(M,d),p(M,d)),M.push(d.customProgramCacheKey),M.join()}function m(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function p(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){const M=h[d.type];let L;if(M){const R=Dn[M];L=ff.clone(R.uniforms)}else L=d.uniforms;return L}function E(d,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new Wg(i,M,d,s),c.push(L),u.set(M,L)),L}function b(d){if(--d.usedTimes===0){const M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $c(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,_,S,m,p){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:p},i[e]=y):(y.id=h.id,y.object=h,y.geometry=g,y.material=_,y.materialVariant=a(h),y.groupOrder=S,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function l(h,g,_,S,m,p,y){y.reversedDepth===!0&&(m=-m);const E=o(h,g,_,S,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function c(h,g,_,S,m,p){const y=o(h,g,_,S,m,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,g){t.length>1&&t.sort(h||Jg),n.length>1&&n.sort(g||qc),s.length>1&&s.sort(g||qc)}function f(){for(let h=e,g=i.length;h<g;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Qg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $c,i.set(n,[a])):s>=r.length?(a=new $c,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function e_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let t_=0;function n_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function i_(i){const e=new jg,t=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new st,a=new st;function o(c){let u=0,f=0,h=0,g=0,_=0,S=0,m=0,p=0,y=0,E=0,b=0,A=0,T=0,d=0,M=0,L=0;c.sort(n_);for(let U=0,F=c.length;U<F;U++){const D=c[U],G=D.color,V=D.intensity,Q=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Li?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=G.r*V,f+=G.g*V,h+=G.b*V;else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,te=t.get(D);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=z;const Se=X.getViewportCount();for(let Ee=0;Ee<Se;Ee++)n.sunShadowMatrix[S+Ee]=X.getMatrix(Ee),n.sunShadowCascade[S+Ee]=X._cascadeData[Ee];S+=Se,_++}n.sun[g]=j,g++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,te=t.get(D);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=j,m++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(G).multiplyScalar(V),j.distance=Q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[y]=j;const X=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=X.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=z,d++}y++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(G).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=j,E++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const X=D.shadow,te=t.get(D);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=D.shadow.matrix,T++}n.point[p]=j,p++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[b]=j,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==b||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==d||R.numSpotMaps!==M)&&(n.sun.length=g,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,R.sunLength=g,R.directionalLength=m,R.pointLength=p,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=b,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=d,R.numSpotMaps=M,n.version=t_++)}function l(c,u){let f=0,h=0,g=0,_=0,S=0,m=0;const p=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){const b=c[y];if(b.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),f++}else if(b.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(b.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(b.isRectAreaLight){const A=n.rectArea[S];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){const A=n.point[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Yc(i){const e=new i_(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yc(i),e.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,o_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],l_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kc=new st,Ts=new N,za=new N;function c_(i,e,t){let n=new Ns;const s=new Ie,r=new Ie,a=new ht,o=new vf,l=new xf,c={},u=t.maxTextureSize,f={[Ci]:$t,[$t]:Ci,[tn]:tn},h=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const _=new Ot;_.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new $e(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let p=this.type;this.render=function(T,d,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===gu&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=p!==this.type;D&&d.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=T.length;G<V;G++){const Q=T[G],z=Q.shadow;if(z===void 0){Be("WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Rs){if(Q.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Un(s.x,s.y,{format:Li,type:On,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),z.map.texture.name=Q.name+".shadowMap",z.map.depthTexture=new os(s.x,s.y,fn),z.map.depthTexture.name=Q.name+".shadowMapDepth",z.map.depthTexture.format=Qn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mt,z.map.depthTexture.magFilter=Mt}else Q.isPointLight?(z.map=new hl(s.x),z.map.depthTexture=new Ku(s.x,Fn)):(z.map=new Un(s.x,s.y),z.map.depthTexture=new os(s.x,s.y,Fn)),z.map.depthTexture.name=Q.name+".shadowMap",z.map.depthTexture.format=Qn,this.type===Lr?(z.map.depthTexture.compareFunction=X?Iu:Du,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mt,z.map.depthTexture.magFilter=Mt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Q.isPointLight!==!0&&z.updateMatrices(Q,M);const Se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Ee=0;Ee<te;Ee++){const Ke=z.getCamera(Ee);if(Q.isPointLight){const Z=z.camera,xe=z.matrix,we=Q.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),Ts.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(Ts),za.copy(Z.position),za.add(o_[Ee]),Z.up.copy(l_[Ee]),Z.lookAt(za),Z.updateMatrixWorld(),xe.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Kc.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Kc,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(z.map),i.clear());const Z=z.getViewport(Ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=z.getFrustum(Ee),b(d,M,Ke,Q,Se,this.type)}z.isPointLightShadow!==!0&&this.type===Rs&&y(z,M),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,U)};function y(T,d){const M=e.update(S);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(s.x,s.y,{format:Li,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(d,null,M,h,S,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(d,null,M,g,S,null)}function E(T,d,M,L){let R=null;const U=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const F=R.uuid,D=d.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let V=G[D];V===void 0&&(V=R.clone(),G[D]=V,d.addEventListener("dispose",A)),R=V}if(R.visible=d.visible,R.wireframe=d.wireframe,L===Rs?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=M}return R}function b(T,d,M,L,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Rs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const G=e.update(T),V=T.material;if(Array.isArray(V)){const Q=G.groups;for(let z=0,j=Q.length;z<j;z++){const X=Q[z],te=V[X.materialIndex];if(te&&te.visible){const Se=E(T,te,L,U);T.onBeforeShadow(i,T,d,M,G,Se,X),i.renderBufferDirect(M,null,G,Se,T,X),T.onAfterShadow(i,T,d,M,G,Se,X)}}}else if(V.visible){const Q=E(T,V,L,U);T.onBeforeShadow(i,T,d,M,G,Q,null),i.renderBufferDirect(M,null,G,Q,T,null),T.onAfterShadow(i,T,d,M,G,Q,null)}}const D=T.children;for(let G=0,V=D.length;G<V;G++)b(D[G],d,M,L,R,U)}function A(T){T.target.removeEventListener("dispose",A);for(const M in c){const L=c[M],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function u_(i,e){function t(){let C=!1;const q=new ht;let ie=null;const oe=new ht(0,0,0,0);return{setMask:function(me){ie!==me&&!C&&(i.colorMask(me,me,me,me),ie=me)},setLocked:function(me){C=me},setClear:function(me,ge,Fe,se,Ge){Ge===!0&&(me*=se,ge*=se,Fe*=se),q.set(me,ge,Fe,se),oe.equals(q)===!1&&(i.clearColor(me,ge,Fe,se),oe.copy(q))},reset:function(){C=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ie=null,oe=null,me=null;return{setReversed:function(ge){if(q!==ge){const Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),q=ge;const se=me;me=null,this.setClear(se)}},getReversed:function(){return q},setTest:function(ge){ge?ye(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(ge){ie!==ge&&!C&&(i.depthMask(ge),ie=ge)},setFunc:function(ge){if(q&&(ge=Fd[ge]),oe!==ge){switch(ge){case qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ge}},setLocked:function(ge){C=ge},setClear:function(ge){me!==ge&&(me=ge,q&&(ge=1-ge),i.clearDepth(ge))},reset:function(){C=!1,ie=null,oe=null,me=null,q=!1}}}function s(){let C=!1,q=null,ie=null,oe=null,me=null,ge=null,Fe=null,se=null,Ge=null;return{setTest:function(Pe){C||(Pe?ye(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Pe){q!==Pe&&!C&&(i.stencilMask(Pe),q=Pe)},setFunc:function(Pe,_e,Ve){(ie!==Pe||oe!==_e||me!==Ve)&&(i.stencilFunc(Pe,_e,Ve),ie=Pe,oe=_e,me=Ve)},setOp:function(Pe,_e,Ve){(ge!==Pe||Fe!==_e||se!==Ve)&&(i.stencilOp(Pe,_e,Ve),ge=Pe,Fe=_e,se=Ve)},setLocked:function(Pe){C=Pe},setClear:function(Pe){Ge!==Pe&&(i.clearStencil(Pe),Ge=Pe)},reset:function(){C=!1,q=null,ie=null,oe=null,me=null,ge=null,Fe=null,se=null,Ge=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},g=new WeakMap,_=[],S=null,m=!1,p=null,y=null,E=null,b=null,A=null,T=null,d=null,M=new Xe(0,0,0),L=0,R=!1,U=null,F=null,D=null,G=null,V=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let te=null,Se={};const Ee=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),Z=new ht().fromArray(Ee),xe=new ht().fromArray(Ke);function we(C,q,ie,oe){const me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(C,ge),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ie;Fe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}const De={};De[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(Ds),pt(!1),pn(zl),ye(i.CULL_FACE),vt(is);function ye(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function He(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function bt(C,q){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===q&&h[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),h[i.DRAW_FRAMEBUFFER]=q,h[i.READ_FRAMEBUFFER]=q,!0):h[C]===q?!1:(i.bindFramebuffer(C,q),h[C]=q,!0)}function Ue(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function rt(C,q){let ie=_,oe=!1;if(C){ie=g.get(q),ie===void 0&&(ie=[],g.set(q,ie));const me=C.textures;if(ie.length!==me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Fe=me.length;ge<Fe;ge++)ie[ge]=i.COLOR_ATTACHMENT0+ge;ie.length=me.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function ft(C){return S!==C?(i.useProgram(C),S=C,!0):!1}const Ze={[ns]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Ze[od]=i.MIN,Ze[ld]=i.MAX;const Dt={[cd]:i.ZERO,[ud]:i.ONE,[hd]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[vu]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(C,q,ie,oe,me,ge,Fe,se,Ge,Pe){if(C===is){m===!0&&(He(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),C!==sd){if(C!==p||Pe!==R){if((y!==ns||A!==ns)&&(i.blendEquation(i.FUNC_ADD),y=ns,A=ns),Pe)switch(C){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",C);break}E=null,b=null,T=null,d=null,M.set(0,0,0),L=0,p=C,R=Pe}return}me=me||q,ge=ge||ie,Fe=Fe||oe,(q!==y||me!==A)&&(i.blendEquationSeparate(Ze[q],Ze[me]),y=q,A=me),(ie!==E||oe!==b||ge!==T||Fe!==d)&&(i.blendFuncSeparate(Dt[ie],Dt[oe],Dt[ge],Dt[Fe]),E=ie,b=oe,T=ge,d=Fe),(se.equals(M)===!1||Ge!==L)&&(i.blendColor(se.r,se.g,se.b,Ge),M.copy(se),L=Ge),p=C,R=!1}function rn(C,q){C.side===tn?He(i.CULL_FACE):ye(i.CULL_FACE);let ie=C.side===$t;q&&(ie=!ie),pt(ie),C.blending===Ls&&C.transparent===!1?vt(is):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);const oe=C.stencilWrite;o.setTest(oe),oe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Jt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function pn(C){C!==nd?(ye(i.CULL_FACE),C!==F&&(C===zl?i.cullFace(i.BACK):C===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),F=C}function It(C){C!==D&&(z&&i.lineWidth(C),D=C)}function Jt(C,q,ie){C?(ye(i.POLYGON_OFFSET_FILL),(G!==q||V!==ie)&&(G=q,V=ie,a.getReversed()&&(q=-q,ie=-ie),i.polygonOffset(q,ie))):He(i.POLYGON_OFFSET_FILL)}function an(C){C?ye(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function on(C){C===void 0&&(C=i.TEXTURE0+Q-1),te!==C&&(i.activeTexture(C),te=C)}function I(C,q,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+Q-1:ie=te);let oe=Se[ie];oe===void 0&&(oe={type:void 0,texture:void 0},Se[ie]=oe),(oe.type!==C||oe.texture!==q)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(C,q||De[C]),oe.type=C,oe.texture=q)}function ln(){const C=Se[te];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(C){tt("WebGLState:",C)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(C){tt("WebGLState:",C)}}function ue(){try{i.texSubImage2D(...arguments)}catch(C){tt("WebGLState:",C)}}function wt(){try{i.texSubImage3D(...arguments)}catch(C){tt("WebGLState:",C)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(C){tt("WebGLState:",C)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(C){tt("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){tt("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){tt("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){tt("WebGLState:",C)}}function ne(){try{i.texImage3D(...arguments)}catch(C){tt("WebGLState:",C)}}function J(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function le(C,q){f[C]!==q&&(i.pixelStorei(C,q),f[C]=q)}function he(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Y(C){xe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function K(C,q){let ie=c.get(q);ie===void 0&&(ie=new WeakMap,c.set(q,ie));let oe=ie.get(C);oe===void 0&&(oe=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,oe,oe),ie.set(C,oe))}function ce(C,q,ie){const me=c.get(q).get(C);l[me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ie),l[me]=ie)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,Se={},h={},l={},g=new WeakMap,_=[],S=null,m=!1,p=null,y=null,E=null,b=null,A=null,T=null,d=null,M=new Xe(0,0,0),L=0,R=!1,U=null,F=null,D=null,G=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:He,bindFramebuffer:bt,getBoundFramebuffer:Ue,drawBuffers:rt,useProgram:ft,setBlending:vt,setMaterial:rn,setFlipSided:pt,setCullFace:pn,setLineWidth:It,setPolygonOffset:Jt,setScissorTest:an,activeTexture:on,bindTexture:I,unbindTexture:ln,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:O,texImage3D:ne,pixelStorei:le,getParameter:J,updateUBOMapping:K,uniformBlockBinding:ce,texStorage2D:w,texStorage3D:v,texSubImage2D:ue,texSubImage3D:wt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ke,scissor:he,viewport:Y,reset:Te}}function h_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,f=new Set;let h;const g=new WeakMap,_=new Set,S=new FinalizationRegistry(w=>_.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):Wr("canvas")}function y(w,v,O){let ne=1;const J=ke(w);if((J.width>O||J.height>O)&&(ne=O/Math.max(J.width,J.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const le=Math.floor(ne*J.width),he=Math.floor(ne*J.height);h===void 0&&(h=p(le,he));const Y=v?p(le,he):h;return Y.width=le,Y.height=he,Y.getContext("2d").drawImage(w,0,0,le,he),Be("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+he+")."),Y}else return"data"in w&&Be("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function E(w){return w.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,v,O,ne,J,le=!1){if(w!==null){if(i[w]!==void 0)return i[w];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;ne&&(he=e.get("EXT_texture_norm16"),he||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),O===i.SHORT&&he&&(Y=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),O===i.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),O===i.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){const K=le?Vr:je.getTransfer(J);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=K===at?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),O===i.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function d(w,v){let O;return w?v===null||v===Fn||v===as?O=i.DEPTH24_STENCIL8:v===fn?O=i.DEPTH32F_STENCIL8:v===Is&&(O=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===as?O=i.DEPTH_COMPONENT24:v===fn?O=i.DEPTH_COMPONENT32F:v===Is&&(O=i.DEPTH_COMPONENT16),O}function M(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Mt&&w.minFilter!==Zt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){const v=new WeakRef(w);n.get(w).__ref=v,_.add(v),S.register(w,v,v)}function R(w){const v=n.get(w).__ref;v!==void 0&&(_.delete(v),S.unregister(v))}function U(w){D(w.target)}function F(w){G(w.target)}function D(w){w.removeEventListener("dispose",U),R(w),Q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function G(w){w.removeEventListener("dispose",F),R(w),j(w)}function V(){for(const w of _){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}_.clear(),f.clear()}function Q(w){const v=n.get(w);if(v.__webglInit===void 0)return;const O=w.source,ne=g.get(O);if(ne){const J=ne[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&z(w),Object.keys(ne).length===0&&g.delete(O)}n.remove(w)}function z(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const O=w.source,ne=g.get(O);delete ne[v.__cacheKey],a.memory.textures--}function j(w){const v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const O=w.depthTexture;if(O&&O.renderTarget===w&&D(O),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let le=0;le<v.__webglFramebuffer[J].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[J][le]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const ne=w.textures;for(let J=0,le=ne.length;J<le;J++){const he=n.get(ne[J]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ne[J])}n.remove(w)}let X=0;function te(){X=0}function Se(){return X}function Ee(w){X=w}function Ke(){const w=X;return w>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function Z(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function xe(w,v){const O=n.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){const ne=w.image;if(ne===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(O,w,v);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function we(w,v){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){vt(O,w,v);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function De(w,v){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){vt(O,w,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function ye(w,v){const O=n.get(w);if(w.version>0&&O.__version!==w.version){rn(O,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}const He={[ja]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},bt={[Mt]:i.NEAREST,[ca]:i.NEAREST_MIPMAP_NEAREST,[Vl]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Ed]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Ue={[Rd]:i.NEVER,[Uu]:i.ALWAYS,[Cd]:i.LESS,[Du]:i.LEQUAL,[Pd]:i.EQUAL,[Iu]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function rt(w,v){let O=v.magFilter,ne=v.minFilter;if(v.type===fn&&v.format!==Qn&&v.format!==Wn&&e.has("OES_texture_float_linear")===!1&&((O!==Mt||ne!==Mt&&ne!==ca)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Mt,ne=ne!==Mt&&ne!==Zt&&v.mipmaps.length>0?ca:Mt),i.texParameteri(w,i.TEXTURE_WRAP_S,He[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,He[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,He[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,bt[O]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,bt[ne]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Mt||v.minFilter!==Vl&&v.minFilter!==rs||v.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",U),L(v));const ne=v.source;let J=g.get(ne);J===void 0&&(J={},g.set(ne,J));const le=Z(v);if(le!==w.__cacheKey){J[le]===void 0&&(J[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[le].usedTimes++;const he=J[w.__cacheKey];he!==void 0&&(J[w.__cacheKey].usedTimes--,he.usedTimes===0&&z(v)),w.__cacheKey=le,w.__webglTexture=J[le].texture}return O}function Ze(w,v,O){return Math.floor(Math.floor(w/O)/v)}function Dt(w,v,O,ne){const le=w.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,ne,v.data);else{le.sort((Te,C)=>Te.start-C.start);let he=0;for(let Te=1;Te<le.length;Te++){const C=le[he],q=le[Te],ie=C.start+C.count,oe=Ze(q.start,v.width,4),me=Ze(C.start,v.width,4);q.start<=ie+1&&oe===me&&Ze(q.start+q.count-1,v.width,4)===oe?C.count=Math.max(C.count,q.start+q.count-C.start):(++he,le[he]=q)}le.length=he+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Te=0,C=le.length;Te<C;Te++){const q=le[Te],ie=Math.floor(q.start/4),oe=Math.ceil(q.count/4),me=ie%v.width,ge=Math.floor(ie/v.width),Fe=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Fe,se,O,ne,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function vt(w,v,O){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);const J=ft(w,v),le=v.source;t.bindTexture(ne,w.__webglTexture,i.TEXTURE0+O);const he=n.get(le);if(le.version!==he.__version||J===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const se=je.getPrimaries(je.workingColorSpace),Ge=v.colorSpace===li?null:je.getPrimaries(v.colorSpace),Pe=v.colorSpace===li||se===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let K=y(v.image,!1,s.maxTextureSize);K=Ne(v,K);const ce=r.convert(v.format,v.colorSpace),Te=r.convert(v.type);let C=T(v.internalFormat,ce,Te,v.normalized,v.colorSpace,v.isVideoTexture);rt(ne,v);let q;const ie=v.mipmaps,oe=v.isVideoTexture!==!0,me=he.__version===void 0||J===!0,ge=le.dataReady,Fe=M(v,K);if(v.isDepthTexture)C=d(v.format===Wn,v.type),me&&(oe?t.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ce,Te,null));else if(v.isDataTexture)if(ie.length>0){oe&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ie[0].width,ie[0].height);for(let se=0,Ge=ie.length;se<Ge;se++)q=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ce,Te,q.data):t.texImage2D(i.TEXTURE_2D,se,C,q.width,q.height,0,ce,Te,q.data);v.generateMipmaps=!1}else oe?(me&&t.texStorage2D(i.TEXTURE_2D,Fe,C,K.width,K.height),ge&&Dt(v,K,ce,Te)):t.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,ce,Te,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,ie[0].width,ie[0].height,K.depth);for(let se=0,Ge=ie.length;se<Ge;se++)if(q=ie[se],v.format!==In)if(ce!==null)if(oe){if(ge)if(v.layerUpdates.size>0){const Pe=Rc(q.width,q.height,v.format,v.type);for(const _e of v.layerUpdates){const Ve=q.data.subarray(_e*Pe/q.data.BYTES_PER_ELEMENT,(_e+1)*Pe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,_e,q.width,q.height,1,ce,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,K.depth,ce,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,C,q.width,q.height,K.depth,0,q.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,K.depth,ce,Te,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,C,q.width,q.height,K.depth,0,ce,Te,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,C,ie[0].width,ie[0].height);for(let se=0,Ge=ie.length;se<Ge;se++)q=ie[se],v.format!==In?ce!==null?oe?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(i.TEXTURE_2D,se,C,q.width,q.height,0,q.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ce,Te,q.data):t.texImage2D(i.TEXTURE_2D,se,C,q.width,q.height,0,ce,Te,q.data)}else if(v.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,C,K.width,K.height,K.depth),ge)if(v.layerUpdates.size>0){const se=Rc(K.width,K.height,v.format,v.type);for(const Ge of v.layerUpdates){const Pe=K.data.subarray(Ge*se/K.data.BYTES_PER_ELEMENT,(Ge+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,K.width,K.height,1,ce,Te,Pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,Te,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,ce,Te,K.data);else if(v.isData3DTexture)oe?(me&&t.texStorage3D(i.TEXTURE_3D,Fe,C,K.width,K.height,K.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,Te,K.data)):t.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,ce,Te,K.data);else if(v.isFramebufferTexture){if(me)if(oe)t.texStorage2D(i.TEXTURE_2D,Fe,C,K.width,K.height);else{let se=K.width,Ge=K.height;for(let Pe=0;Pe<Fe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,C,se,Ge,0,ce,Te,null),se>>=1,Ge>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==se){se.appendChild(K),f.add(v),se.onpaint=Ve=>{const Et=Ve.changedElements;for(const mn of f)Et.includes(mn.image)&&(mn.needsUpdate=!0)},se.requestPaint();return}let Ge;try{Ge=se.getElementImageDefaultSize(K)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;se.requestPaint();return}const Pe=Math.ceil(Ge.width),_e=Math.ceil(Ge.height);if(Pe===0||_e===0)return;(me||w.__width!==Pe||w.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Pe,w.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Pe,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&me){const se=ke(ie[0]);t.texStorage2D(i.TEXTURE_2D,Fe,C,se.width,se.height)}for(let se=0,Ge=ie.length;se<Ge;se++)q=ie[se],oe?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Te,q):t.texImage2D(i.TEXTURE_2D,se,C,ce,Te,q);v.generateMipmaps=!1}else if(oe){if(me){const se=ke(K);t.texStorage2D(i.TEXTURE_2D,Fe,C,se.width,se.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Te,K)}else t.texImage2D(i.TEXTURE_2D,0,C,ce,Te,K);E(v)&&v.mipmapsAutoUpdate===!0&&b(ne),he.__version=le.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function rn(w,v,O){if(v.image.length!==6)return;const ne=ft(w,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);const le=n.get(J);if(J.version!==le.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);const he=je.getPrimaries(je.workingColorSpace),Y=v.colorSpace===li?null:je.getPrimaries(v.colorSpace),K=v.colorSpace===li||he===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ce=v.isCompressedTexture||v.image[0].isCompressedTexture,Te=v.image[0]&&v.image[0].isDataTexture,C=[];for(let _e=0;_e<6;_e++)!ce&&!Te?C[_e]=y(v.image[_e],!0,s.maxCubemapSize):C[_e]=Te?v.image[_e].image:v.image[_e],C[_e]=Ne(v,C[_e]);const q=C[0],ie=r.convert(v.format,v.colorSpace),oe=r.convert(v.type);let me=T(v.internalFormat,ie,oe,v.normalized,v.colorSpace);const ge=v.isVideoTexture!==!0,Fe=le.__version===void 0||ne===!0,se=J.dataReady;let Ge=M(v,q);rt(i.TEXTURE_CUBE_MAP,v);let Pe;if(v.isDepthTexture){if(me=d(v.format===Wn,v.type),Fe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,q.width,q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,q.width,q.height,0,ie,oe,null)}else if(ce){ge&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,me,q.width,q.height);for(let _e=0;_e<6;_e++){Pe=C[_e].mipmaps;for(let Ve=0;Ve<Pe.length;Ve++){const Et=Pe[Ve];v.format!==In?ie!==null?ge?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Et.width,Et.height,ie,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,me,Et.width,Et.height,0,Et.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Et.width,Et.height,ie,oe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,me,Et.width,Et.height,0,ie,oe,Et.data)}}}else{if(Pe=v.mipmaps,ge&&Fe){Pe.length>0&&Ge++;const _e=ke(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,me,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,C[_e].width,C[_e].height,ie,oe,C[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,C[_e].width,C[_e].height,0,ie,oe,C[_e].data);for(let Ve=0;Ve<Pe.length;Ve++){const mn=Pe[Ve].image[_e].image;ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,mn.width,mn.height,ie,oe,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,me,mn.width,mn.height,0,ie,oe,mn.data)}}else{ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,oe,C[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,ie,oe,C[_e]);for(let Ve=0;Ve<Pe.length;Ve++){const Et=Pe[Ve];ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,ie,oe,Et.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,me,ie,oe,Et.image[_e])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),le.__version=J.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function pt(w,v,O,ne,J,le){const he=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),K=T(O.internalFormat,he,Y,O.normalized,O.colorSpace),ce=n.get(v),Te=n.get(O);if(Te.__renderTarget=v,!ce.__hasExternalTextures){const C=Math.max(1,v.width>>le),q=Math.max(1,v.height>>le);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,le,K,C,q,v.depth,0,he,Y,null):t.texImage2D(J,le,K,C,q,0,he,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,J,Te.__webglTexture,0,gt(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,J,Te.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(w,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const ne=v.depthTexture,J=ne&&ne.isDepthTexture?ne.type:null,le=d(v.stencilBuffer,J),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),le,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,w)}else{const ne=v.textures;for(let J=0;J<ne.length;J++){const le=ne[J],he=r.convert(le.format,le.colorSpace),Y=r.convert(le.type),K=T(le.internalFormat,he,Y,le.normalized,le.colorSpace);ue(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),K,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(w,v,O){const ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(v.depthTexture);J.__renderTarget=v;const le=ne?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),ne?ye(v.depthTexture,0):xe(v.depthTexture,0);const he=J.__webglTexture,Y=gt(v),K=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ce=v.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qn)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,K,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,K,he,0);else if(v.depthTexture.format===Wn)ue(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,K,he,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ce,K,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(w){const v=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const ne=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){const J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",J)};ne.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=ne}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let ne=0;ne<6;ne++)It(v.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],w,0):It(v.__webglFramebuffer,w,0);else if(O){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),pn(v.__webglDepthbuffer[ne],w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pn(v.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function an(w,v,O){const ne=n.get(w);v!==void 0&&pt(ne.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Jt(w)}function on(w){const v=w.texture,O=n.get(w),ne=n.get(v);w.addEventListener("dispose",F),L(w);const J=w.textures,le=w.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,a.memory.textures++),le){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let K=0;K<v.mipmaps.length;K++)O.__webglFramebuffer[Y][K]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(he)for(let Y=0,K=J.length;Y<K;Y++){const ce=n.get(J[Y]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ue(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){const K=J[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);const ce=r.convert(K.format,K.colorSpace),Te=r.convert(K.type),C=T(K.internalFormat,ce,Te,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),q=gt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),rt(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)pt(O.__webglFramebuffer[Y][K],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else pt(O.__webglFramebuffer[Y],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,K=J.length;Y<K;Y++){const ce=J[Y],Te=n.get(ce);let C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Te.__webglTexture),rt(C,ce),pt(O.__webglFramebuffer,w,ce,i.COLOR_ATTACHMENT0+Y,C,0),E(ce)&&b(C)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),rt(Y,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)pt(O.__webglFramebuffer[K],w,v,i.COLOR_ATTACHMENT0,Y,K);else pt(O.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,Y,0);E(v)?b(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Jt(w)}function I(w){const v=w.textures;for(let O=0,ne=v.length;O<ne;O++){const J=v[O];if(E(J)&&J.mipmapsAutoUpdate===!0){const le=A(w),he=n.get(J).__webglTexture;t.bindTexture(le,he),b(le),t.unbindTexture()}}}const ln=[];function mt(w){if(w.samples>0){if(ue(w)===!1){const v=w.textures,O=w.width,ne=w.height;let J=i.COLOR_BUFFER_BIT;const le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(w),Y=v.length>1;if(Y)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const Te=n.get(v[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,O,ne,0,0,O,ne,J,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+ce),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ln.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const Te=n.get(v[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function gt(w){return Math.min(s.maxSamples,w.samples)}function ue(w){const v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(w){const v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Ne(w,v){const O=w.colorSpace,ne=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Gr&&O!==li&&(je.getTransfer(O)===at?(ne!==In||J!==nn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",O)),v}function ke(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=te,this.getTextureUnits=Se,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=De,this.setTextureCube=ye,this.rebindTextures=an,this.setupRenderTarget=on,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ue,this.dispose=V}function d_(i,e){function t(n,s=li){let r;const a=je.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Au)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Pu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===In)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===kr||n===uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo||n===yo||n===Mo||n===So||n===bo||n===Eo||n===To)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Po||n===zr||n===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`;class m_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Di({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g_ extends Ui{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,g=null,_=null;const S=typeof XRWebGLBinding<"u",m=new m_,p={},y=t.getContextAttributes();let E=null,b=null;const A=[],T=[],d=new Ie;let M=null,L=null;const R=new hn;R.viewport=new ht;const U=new hn;U.viewport=new ht;const F=[R,U],D=new bf;let G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=A[Z];return xe===void 0&&(xe=new ya,A[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=A[Z];return xe===void 0&&(xe=new ya,A[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=A[Z];return xe===void 0&&(xe=new ya,A[Z]=xe),xe.getHandSpace()};function Q(Z){const xe=T.indexOf(Z.inputSource);if(xe===-1)return;const we=A[xe];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||a),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){const xe=T[Z];xe!==null&&(T[Z]=null,A[Z].disconnect(xe))}G=null,V=null,m.reset();for(const Z in p)delete p[Z];if(e.setRenderTarget(E),g=null,h=null,f=null,s=null,b=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,De=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Wn:Qn,De=y.stencil?as:Fn);const He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Un(h.textureWidth,h.textureHeight,{format:In,type:nn,depthTexture:new os(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Un(g.framebufferWidth,g.framebufferHeight,{format:In,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let xe=0;xe<Z.removed.length;xe++){const we=Z.removed[xe],De=T.indexOf(we);De>=0&&(T[De]=null,A[De].disconnect(we))}for(let xe=0;xe<Z.added.length;xe++){const we=Z.added[xe];let De=T.indexOf(we);if(De===-1){for(let He=0;He<A.length;He++)if(He>=T.length){T.push(we),De=He;break}else if(T[He]===null){T[He]=we,De=He;break}if(De===-1)break}const ye=A[De];ye&&ye.connect(we)}}function X(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xe=Z.near,we=Z.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),D.near=U.near=R.near=xe,D.far=U.far=R.far=we,(G!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const De=Z.parent,ye=D.cameras;X(D,De);for(let He=0;He<ye.length;He++)X(ye[He],De);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,D,De)};function te(Z,xe,we){we===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Do*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let Se=null;function Ee(Z,xe){if(u=xe.getViewerPose(c||a),_=xe,u!==null){const we=u.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let De=!1;we.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let Ue=0;Ue<we.length;Ue++){const rt=we[Ue];let ft=null;if(g!==null)ft=g.getViewport(rt);else{const Dt=f.getViewSubImage(h,rt);ft=Dt.viewport,Ue===0&&(e.setRenderTargetTextures(b,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(b))}let Ze=F[Ue];Ze===void 0&&(Ze=new hn,Ze.layers.enable(Ue),Ze.viewport=new ht,F[Ue]=Ze),Ze.matrix.fromArray(rt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(rt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ft.x,ft.y,ft.width,ft.height),Ue===0&&(D.matrix.copy(Ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(Ze)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();const Ue=f.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(ye&&ye.includes("camera-access")&&S){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<we.length;Ue++){const rt=we[Ue].camera;if(rt){let ft=p[rt];ft||(ft=new Zu,p[rt]=ft);const Ze=f.getCameraImage(rt);ft.sourceTexture=Ze}}}}for(let we=0;we<A.length;we++){const De=T[we],ye=A[we];De!==null&&ye!==void 0&&ye.update(De,xe,c||a)}Se&&Se(Z,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),_=null}const Ke=new nh;Ke.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){Se=Z},this.dispose=function(){}}}const __=new st,fh=new ze;fh.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ju(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,b=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={};function a(y,E){const b=E.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,E){let b=s[y.id];b===void 0&&(_(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(y,A);const T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){const E=i.createBuffer(),b=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){const E=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,d=b.length;T<d;T++){const M=b[T];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)u(M[L],T,L,A);else u(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,b,A){if(h(y,E,b,A)===!0){const T=y.__offset,d=y.value;if(Array.isArray(d)){let M=0;for(let L=0;L<d.length;L++){const R=d[L],U=S(R,!0);f(R,y.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function h(y,E,b,A){const T=y.value,d=E+"_"+b;if(Array.isArray(T)){A[d]===void 0&&(A[d]=[]);const M=A[d];let L=!1;for(let R=0;R<T.length;R++)g(T[R],M,R)===!0&&(L=!0);return L}return g(T,A,d)}function g(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{const A=E[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){const E=y.uniforms;let b=0;const A=16;for(let d=0,M=E.length;d<M;d++){const L=Array.isArray(E[d])?E[d]:[E[d]];for(let R=0,U=L.length;R<U;R++){const F=L[R],D=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(E[d])||Array.isArray(F.value);let V=b;for(let z=0,j=D.length;z<j;z++){const X=D[z],te=S(X,G),Se=b%A,Ee=Se%te.boundary,Ke=Se+Ee;b+=Ee,Ke!==0&&A-Ke<te.storage&&(b+=A-Ke),z===0&&(V=b),b+=te.storage}const Q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Q((b-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const T=b%A;return T>0&&(b+=A-T),y.__size=b,y.__cache={},this}function S(y,E){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){const E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}const y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function M_(){return Cn===null&&(Cn=new qu(y_,16,16,Li,On),Cn.name="DFG_LUT",Cn.minFilter=Zt,Cn.magFilter=Zt,Cn.wrapS=$n,Cn.wrapT=$n,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class S_{constructor(e={}){const{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=nn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const S=g,m=new Set([el,jo,Qo]),p=new Set([nn,Fn,Is,as,Ko,Zo]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,T=null;const d=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,F=null,D=null,G=null,V=null;this._outputColorSpace=Lt;let Q=0,z=0,j=null,X=-1,te=null;const Se=new ht,Ee=new ht;let Ke=null;const Z=new Xe(0);let xe=0,we=t.width,De=t.height,ye=1,He=null,bt=null;const Ue=new ht(0,0,we,De),rt=new ht(0,0,we,De);let ft=!1;const Ze=new Ns,Dt=new sl;let vt=!1,rn=!1;const pt=new st,pn=new N,It=new ht,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let an=!1;function on(){return j===null?ye:1}let I=n;function ln(x,P){return t.getContext(x,P)}let mt,gt,ue,wt,Ne,ke,w,v,O,ne,J,le,he,Y,K,ce,Te,C,q,ie,oe,me,ge;try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){const P="webgl2";if(I=ln(P,x),I===null)throw ln(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(x){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),tt("WebGLRenderer: "+x.message),x}function Fe(){mt=new T0(I),mt.init(),oe=new d_(I,mt),gt=new p0(I,mt,e,oe),ue=new u_(I,mt),gt.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),D=I.createFramebuffer(),G=I.createFramebuffer(),V=I.createFramebuffer(),wt=new R0(I),Ne=new Zg,ke=new h_(I,mt,ue,Ne,gt,oe,wt),w=new E0(R),v=new wf(I),me=new d0(I,v),O=new w0(I,v,wt,me),ne=new P0(I,O,v,me,wt),C=new C0(I,gt,ke),K=new m0(Ne),J=new Kg(R,w,mt,gt,me,K),le=new v_(R,Ne),he=new Qg,Y=new s_(mt),Te=new h0(R,w,ue,ne,_,l),ce=new c_(R,ne,gt),ge=new x_(I,wt,gt,ue),q=new f0(I,mt,wt),ie=new A0(I,mt,wt),wt.programs=J.programs,R.capabilities=gt,R.extensions=mt,R.properties=Ne,R.renderLists=he,R.shadowMap=ce,R.state=ue,R.info=wt}S!==nn&&(L=new D0(S,t.width,t.height,o,s,r));const se=new g_(R,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const x=mt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=mt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(x){x===void 0||x===ye||(ye=x,this.setSize(we,De,!1))},this.getSize=function(x){return x.set(we,De)},this.setSize=function(x,P,W=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}we=x,De=P,t.width=Math.floor(x*ye),t.height=Math.floor(P*ye),W===!0&&(t.style.width=x+"px",t.style.height=P+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(we*ye,De*ye).floor()},this.setDrawingBufferSize=function(x,P,W){we=x,De=P,ye=W,t.width=Math.floor(x*W),t.height=Math.floor(P*W),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(S===nn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Se)},this.getViewport=function(x){return x.copy(Ue)},this.setViewport=function(x,P,W,B){x.isVector4?Ue.set(x.x,x.y,x.z,x.w):Ue.set(x,P,W,B),ue.viewport(Se.copy(Ue).multiplyScalar(on()).round())},this.getScissor=function(x){return x.copy(rt)},this.setScissor=function(x,P,W,B){x.isVector4?rt.set(x.x,x.y,x.z,x.w):rt.set(x,P,W,B),ue.scissor(Ee.copy(rt).multiplyScalar(on()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(x){ue.setScissorTest(ft=x)},this.setOpaqueSort=function(x){He=x},this.setTransparentSort=function(x){bt=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,W=!0){let B=0;if(x){let k=!1;if(j!==null){const de=j.texture.format;k=m.has(de)}if(k){const de=j.texture.type,Ae=p.has(de),fe=Te.getClearColor(),Me=Te.getClearAlpha(),Le=fe.r,Oe=fe.g,Je=fe.b;Ae?(y[0]=Le,y[1]=Oe,y[2]=Je,y[3]=Me,I.clearBufferuiv(I.COLOR,0,y)):(E[0]=Le,E[1]=Oe,E[2]=Je,E[3]=Me,I.clearBufferiv(I.COLOR,0,E))}else B|=I.COLOR_BUFFER_BIT}P&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),F=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),L!==null&&L.dispose(),Te.dispose(),he.dispose(),Y.dispose(),ke.dispose(),Ne.dispose(),w.dispose(),ne.dispose(),O.dispose(),me.dispose(),ge.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",xl),se.removeEventListener("sessionend",yl),fi.stop()};function Ge(x){x.preventDefault(),Xr("WebGLRenderer: Context Lost."),U=!0}function Pe(){Xr("WebGLRenderer: Context Restored."),U=!1;const x=wt.autoReset,P=ce.enabled,W=ce.autoUpdate,B=ce.needsUpdate,k=ce.type;Fe(),wt.autoReset=x,ce.enabled=P,ce.autoUpdate=W,ce.needsUpdate=B,ce.type=k}function _e(x){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ve(x){const P=x.target;P.removeEventListener("dispose",Ve),Et(P)}function Et(x){mn(x),Ne.remove(x)}function mn(x){const P=Ne.get(x).programs;P!==void 0&&(P.forEach(function(W){J.releaseProgram(W)}),(x.isShaderMaterial||x.isNodeMaterial)&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,W,B,k,de){P===null&&(P=Jt);const Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,fe=Dh(x,P,W,B,k);ue.setMaterial(B,Ae);let Me=W.index,Le=1;if(B.wireframe===!0){if(Me=O.getWireframeAttribute(W),Me===void 0)return;Le=2}const Oe=W.drawRange,Je=W.attributes.position;let Ce=Oe.start*Le,Ye=(Oe.start+Oe.count)*Le;de!==null&&(Ce=Math.max(Ce,de.start*Le),Ye=Math.min(Ye,(de.start+de.count)*Le)),Me!==null?(Ce=Math.max(Ce,0),Ye=Math.min(Ye,Me.count)):Je!=null&&(Ce=Math.max(Ce,0),Ye=Math.min(Ye,Je.count));const xt=Ye-Ce;if(xt<0||xt===1/0)return;me.setup(k,B,fe,W,Me);let ct,ot=q;if(Me!==null&&(ct=v.get(Me),ot=ie,ot.setIndex(ct)),k.isMesh)B.wireframe===!0?(ue.setLineWidth(B.wireframeLinewidth*on()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(k.isLine){let Bt=B.linewidth;Bt===void 0&&(Bt=1),ue.setLineWidth(Bt*on()),k.isLineSegments?ot.setMode(I.LINES):k.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else k.isPoints?ot.setMode(I.POINTS):k.isSprite&&ot.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Bt=k._multiDrawStarts,Re=k._multiDrawCounts,Wt=k._multiDrawCount,nt=Me?v.get(Me).bytesPerElement:1,pi=Ne.get(B).currentProgram.getUniforms();for(let kt=0;kt<Wt;kt++)pi.setValue(I,"_gl_DrawID",kt),ot.render(Bt[kt]/nt,Re[kt])}else if(k.isInstancedMesh)ot.renderInstances(Ce,xt,k.count);else if(W.isInstancedBufferGeometry){const Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Bt);ot.renderInstances(Ce,xt,Re)}else ot.render(Ce,xt)};function vl(x,P,W,B){F!==null&&x.isNodeMaterial&&F.setObject(B,x),vt===!0&&K.setState(x,W,!1),x.transparent===!0&&x.side===tn&&x.forceSinglePass===!1?(x.side=$t,x.needsUpdate=!0,fs(x,P,B),x.side=Ci,x.needsUpdate=!0,fs(x,P,B),x.side=tn):fs(x,P,B)}this.compile=function(x,P,W=null){W===null&&(W=x),F!==null&&F.renderStart(x,P,W),T=Y.get(W),T.init(P),M.push(T),W.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),x!==W&&x.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),rn=this.localClippingEnabled,vt=K.init(this.clippingPlanes,rn),vt===!0&&K.setGlobalState(this.clippingPlanes,P),F!==null&&ce.render(T.state.shadowsArray,W,P);const B=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const de=k.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){const fe=de[Ae];vl(fe,W,P,k),B.add(fe)}else vl(de,W,P,k),B.add(de)}),T=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(x,P,W=null){const B=this.compile(x,P,W);return new Promise(k=>{function de(){if(B.forEach(function(Ae){const Me=Ne.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&B.delete(Ae)}),B.size===0){k(x);return}setTimeout(de,10)}mt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let aa=null;function Ph(x){aa&&aa(x)}function xl(){fi.stop()}function yl(){fi.start()}const fi=new nh;fi.setAnimationLoop(Ph),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(x){aa=x,se.setAnimationLoop(x),x===null?fi.stop():fi.start()},se.addEventListener("sessionstart",xl),se.addEventListener("sessionend",yl),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(x,P);const W=se.enabled===!0&&se.isPresenting===!0,B=L!==null&&(j===null||W)&&L.begin(R,j);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(P),P=se.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,P,j),T=Y.get(x,M.length),T.init(P),T.state.textureUnits=ke.getTextureUnits(),M.push(T),pt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Dt.setFromArrayCamera(P):Ze.setFromProjectionMatrix(pt,En,P.reversedDepth),rn=this.localClippingEnabled,vt=K.init(this.clippingPlanes,rn),A=he.get(x,d.length),A.init(),d.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&oa(Ae,P,-1/0,R.sortObjects)}oa(x,P,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(He,bt),an=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,an&&Te.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),vt===!0&&K.beginShadows();const k=T.state.shadowsArray;if(ce.render(k,x,P),vt===!0&&K.endShadows(),(B&&L.hasRenderPass())===!1){const Ae=A.opaque,fe=A.transmissive;if(T.setupLights(),P.isArrayCamera){const Me=P.cameras;if(fe.length>0)for(let Le=0,Oe=Me.length;Le<Oe;Le++){const Je=Me[Le];Sl(Ae,fe,x,Je)}an&&Te.render(x);for(let Le=0,Oe=Me.length;Le<Oe;Le++){const Je=Me[Le];Ml(A,x,Je,Je.viewport)}}else fe.length>0&&Sl(Ae,fe,x,P),an&&Te.render(x),Ml(A,x,P)}j!==null&&z===0&&(ke.updateMultisampleRenderTarget(j),ke.updateRenderTargetMipmap(j)),B&&L.end(R),x.isScene===!0&&x.onAfterRender(R,x,P),me.resetDefaultState(),X=-1,te=null,M.pop(),M.length>0?(T=M[M.length-1],ke.setTextureUnits(T.state.textureUnits),vt===!0&&K.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,F!==null&&F.renderEnd()};function oa(x,P,W,B){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){const Ae=P.isArrayCamera?Dt:Ze;if(!x.frustumCulled||x.intersectsFrustum(Ae)){B&&It.setFromMatrixPosition(x.matrixWorld).applyMatrix4(pt);const fe=ne.update(x),Me=x.material;Me.visible&&A.push(x,fe,Me,W,It.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){const Ae=P.isArrayCamera?Dt:Ze;if(!x.frustumCulled||x.intersectsFrustum(Ae)){const fe=ne.update(x),Me=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),It.copy(x.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),It.copy(fe.boundingSphere.center)),It.applyMatrix4(x.matrixWorld).applyMatrix4(pt)),Array.isArray(Me)){const Le=fe.groups;for(let Oe=0,Je=Le.length;Oe<Je;Oe++){const Ce=Le[Oe],Ye=Me[Ce.materialIndex];Ye&&Ye.visible&&A.push(x,fe,Ye,W,It.z,Ce,P)}}else Me.visible&&A.push(x,fe,Me,W,It.z,null,P)}}}const de=x.children;for(let Ae=0,fe=de.length;Ae<fe;Ae++)oa(de[Ae],P,W,B)}function Ml(x,P,W,B){const{opaque:k,transmissive:de,transparent:Ae}=x;T.setupLightsView(W),vt===!0&&K.setGlobalState(R.clippingPlanes,W),B&&ue.viewport(Se.copy(B)),k.length>0&&Gs(k,P,W),de.length>0&&Gs(de,P,W),Ae.length>0&&Gs(Ae,P,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Sl(x,P,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){const Ce=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new Un(1,1,{generateMipmaps:!0,type:Ce?On:nn,minFilter:rs,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const de=T.state.transmissionRenderTarget[B.id],Ae=B.viewport||Se;de.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(Z),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),an&&Te.render(W);const Oe=R.toneMapping;R.toneMapping=Zn;const Je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),vt===!0&&K.setGlobalState(R.clippingPlanes,B),Gs(x,W,B),ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ye=0,xt=P.length;Ye<xt;Ye++){const ct=P[Ye],{object:ot,geometry:Bt,material:Re,group:Wt}=ct;if(Re.side===tn&&ot.layers.test(B.layers)){const nt=Re.side;Re.side=$t,Re.needsUpdate=!0,bl(ot,W,B,Bt,Re,Wt),Re.side=nt,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(ke.updateMultisampleRenderTarget(de),ke.updateRenderTargetMipmap(de))}R.setRenderTarget(fe,Me,Le),R.setClearColor(Z,xe),Je!==void 0&&(B.viewport=Je),R.toneMapping=Oe}function Gs(x,P,W){const B=P.isScene===!0?P.overrideMaterial:null;for(let k=0,de=x.length;k<de;k++){const Ae=x[k],{object:fe,geometry:Me,group:Le}=Ae;let Oe=Ae.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),fe.layers.test(W.layers)&&bl(fe,P,W,Me,Oe,Le)}}function bl(x,P,W,B,k,de){F!==null&&k.isNodeMaterial&&F.setObject(x,k),x.onBeforeRender(R,P,W,B,k,de),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(R,P,W,B,x,de),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,R.renderBufferDirect(W,P,B,k,x,de),k.side=Ci,k.needsUpdate=!0,R.renderBufferDirect(W,P,B,k,x,de),k.side=tn):R.renderBufferDirect(W,P,B,k,x,de),x.onAfterRender(R,P,W,B,k,de)}function El(x){let P=0;for(const W of x)W.texture!==null&&P++;return P}function fs(x,P,W){P.isScene!==!0&&(P=Jt);const B=Ne.get(x),k=T.state.lights,de=T.state.shadowsArray,Ae=k.state.version,fe=J.getParameters(x,k.state,de,P,W,T.state.lightProbeGridArray),Me=J.getProgramCacheKey(fe);let Le=B.programs;B.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;const Oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;B.envMap=w.get(x.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Le===void 0&&(x.addEventListener("dispose",Ve),Le=new Map,B.programs=Le,B.programVariants=new Map);let Je=Le.get(Me);if(Je!==void 0){if(B.currentProgram===Je&&B.lightsStateVersion===Ae)return wl(x,fe),Je}else fe.uniforms=J.getUniforms(x),F!==null&&x.isNodeMaterial&&F.build(x,W,fe),x.onBeforeCompile(fe,R),Je=J.acquireProgram(fe,Me),Le.set(Me,Je),B.uniforms=fe.uniforms;const Ce=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ce.clippingPlanes=K.uniform),wl(x,fe),B.needsLights=Uh(x),B.lightsStateVersion=Ae,B.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.sunLights.value=k.state.sun,Ce.sunLightShadows.value=k.state.sunShadow,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.sunShadowMatrix.value=k.state.sunShadowMatrix,Ce.sunShadowCascade.value=k.state.sunShadowCascade,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=El(T.state.lightProbeGridArray),B.currentProgram=Je,B.uniformsList=null,Je}function Lh(x,P,W,B,k){const de=Ne.get(x),Ae=de.currentProgram.id+","+B+","+k;let fe=de.programVariants.get(Ae);return fe===void 0?(fe=fs(x,P,W),de.programVariants.set(Ae,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=B,de.toneMapping=k),fe}function Tl(x){if(x.uniformsList===null){const P=x.currentProgram.getUniforms();x.uniformsList=Br.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function wl(x,P){const W=Ne.get(x);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function Dh(x,P,W,B,k){P.isScene!==!0&&(P=Jt),ke.resetTextureUnits();const de=P.fog,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,fe=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:je.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Le=w.get(B.envMap||Ae,Me),Oe=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color;let ct=Zn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=R.toneMapping);const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Bt=ot!==void 0?ot.length:0,Re=Ne.get(B),Wt=T.state.lights;if(vt===!0&&(rn===!0||x!==te)){const ut=x===te&&B.id===X;K.setState(B,x,ut)}let nt=!1,pi=!1;B.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Wt.state.version||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Le||B.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==K.numPlanes||Re.numIntersection!==K.numIntersection)||Re.vertexAlphas!==Oe||Re.vertexTangents!==Je||Re.morphTargets!==Ce||Re.morphNormals!==Ye||Re.morphColors!==xt||Re.morphTargetsCount!==Bt||Re.numLightProbeGrids!==El(T.state.lightProbeGridArray)?nt=!0:(Re.outputColorSpace!==fe||Re.toneMapping!==ct)&&(pi=!0):(nt=!0,Re.__version=B.version);let kt=Re.currentProgram;(nt===!0||pi===!0)&&(kt=pi===!0?Lh(B,P,k,fe,ct):fs(B,P,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,kt,Re));let Vs=!1,ti=!1,mi=!1;const et=kt.getUniforms(),Pt=Re.uniforms;if(ue.useProgram(kt.program)&&(Vs=!0,ti=!0,mi=!0),B.id!==X&&(X=B.id,ti=!0),Vs||te!==x){ue.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),et.setValue(I,"projectionMatrix",x.projectionMatrix),et.setValue(I,"viewMatrix",x.matrixWorldInverse);const At=et.map.cameraPosition;At!==void 0&&At.setValue(I,pn.setFromMatrixPosition(x.matrixWorld)),gt.logarithmicDepthBuffer&&et.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&et.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),te!==x&&(te=x,ti=!0,mi=!0)}if(Re.needsLights&&(Wt.state.sunShadowMap.length>0&&et.setValue(I,"sunShadowMap",Wt.state.sunShadowMap,ke),Wt.state.directionalShadowMap.length>0&&et.setValue(I,"directionalShadowMap",Wt.state.directionalShadowMap,ke),Wt.state.spotShadowMap.length>0&&et.setValue(I,"spotShadowMap",Wt.state.spotShadowMap,ke),Wt.state.pointShadowMap.length>0&&et.setValue(I,"pointShadowMap",Wt.state.pointShadowMap,ke)),k.isSkinnedMesh){et.setOptional(I,k,"bindMatrix"),et.setOptional(I,k,"bindMatrixInverse");const ut=k.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),et.setValue(I,"boneTexture",ut.boneTexture,ke))}k.isBatchedMesh&&(et.setOptional(I,k,"batchingTexture"),et.setValue(I,"batchingTexture",k._matricesTexture,ke),et.setOptional(I,k,"batchingIdTexture"),et.setValue(I,"batchingIdTexture",k._indirectTexture,ke),et.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&et.setValue(I,"batchingColorTexture",k._colorsTexture,ke));const gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&C.update(k,W,kt),(ti||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,et.setValue(I,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Pt.envMapIntensity.value=P.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=M_()),ti){if(et.setValue(I,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Ih(Pt,mi),de&&B.fog===!0&&le.refreshFogUniforms(Pt,de),le.refreshMaterialUniforms(Pt,B,ye,De,T.state.transmissionRenderTarget[x.id]),Re.needsLights&&Re.numLightProbeGrids>0){const ut=b;let At=0;for(const Tn of T.state.lightProbeGridArray)Tn.texture!==null&&(ut.textures[At]=Tn.texture,ut.min[At]=Tn.boundingBox.min,ut.max[At]=Tn.boundingBox.max,ut.resolution[At]=Tn.resolution,ut.intensity[At]=Tn.intensity,At++);for(const Tn in ut)ut[Tn].length=At;Pt.probesSH.value=ut.textures,Pt.probesMin.value=ut.min,Pt.probesMax.value=ut.max,Pt.probesResolution.value=ut.resolution,Pt.probesIntensity.value=ut.intensity}Br.upload(I,Tl(Re),Pt,ke)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Br.upload(I,Tl(Re),Pt,ke),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&et.setValue(I,"center",k.center),et.setValue(I,"modelViewMatrix",k.modelViewMatrix),et.setValue(I,"normalMatrix",k.normalMatrix),et.setValue(I,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){const ut=B.uniformsGroups;for(let At=0,Tn=ut.length;At<Tn;At++){const Rl=ut[At];ge.update(Rl,kt),ge.bind(Rl,kt)}}return kt}function Ih(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Uh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(x,P,W){const B=Ne.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ne.get(x.texture).__webglTexture=P,Ne.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){const W=Ne.get(x);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,W=0){j=x,Q=P,z=W;let B=null,k=!1,de=!1;if(x){const fe=Ne.get(x);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(I.FRAMEBUFFER,fe.__webglFramebuffer),Se.copy(x.viewport),Ee.copy(x.scissor),Ke=x.scissorTest,ue.viewport(Se),ue.scissor(Ee),ue.setScissorTest(Ke),X=-1;return}else if(fe.__webglFramebuffer===void 0)ke.setupRenderTarget(x);else if(fe.__hasExternalTextures)ke.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Oe=x.depthTexture;if(fe.__boundDepthTexture!==Oe){if(Oe!==null&&Ne.has(Oe)&&(x.width!==Oe.image.width||x.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(x)}}const Me=x.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(de=!0);const Le=Ne.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?B=Le[P][W]:B=Le[P],k=!0):x.samples>0&&ke.useMultisampledRTT(x)===!1?B=Ne.get(x).__webglMultisampledFramebuffer:Array.isArray(Le)?B=Le[W]:B=Le,Se.copy(x.viewport),Ee.copy(x.scissor),Ke=x.scissorTest}else Se.copy(Ue).multiplyScalar(ye).round(),Ee.copy(rt).multiplyScalar(ye).round(),Ke=ft;if(W!==0&&(B=D),ue.bindFramebuffer(I.FRAMEBUFFER,B)&&ue.drawBuffers(x,B),ue.viewport(Se),ue.scissor(Ee),ue.setScissorTest(Ke),k){const fe=Ne.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,fe.__webglTexture,W)}else if(de){const fe=P;for(let Me=0;Me<x.textures.length;Me++){const Le=Ne.get(x.textures[Me]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Me,Le.__webglTexture,W,fe)}}else if(x!==null&&W!==0){const fe=Ne.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fe.__webglTexture,W)}X=-1};function Al(x){const P=Ne.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=gt.textureFormatReadable(x.format),P.__typeReadable=gt.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,W,B,k,de,Ae,fe=0){if(!(x&&x.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me){const Le=ue.getBoundFramebuffer(I.READ_FRAMEBUFFER);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Me);try{const Oe=x.textures[fe],Je=Oe.format,Ce=Oe.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe);const Ye=Al(Oe);if(Ye.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-B&&W>=0&&W<=x.height-k&&I.readPixels(P,W,B,k,oe.convert(Je),oe.convert(Ce),de)}finally{ue.bindFramebuffer(I.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(x,P,W,B,k,de,Ae,fe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(P>=0&&P<=x.width-B&&W>=0&&W<=x.height-k){const Le=ue.getBoundFramebuffer(I.READ_FRAMEBUFFER);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Me);const Oe=x.textures[fe],Je=Oe.format,Ce=Oe.type;x.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe);const Ye=Al(Oe);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,xt),I.bufferData(I.PIXEL_PACK_BUFFER,de.byteLength,I.STREAM_READ),I.readPixels(P,W,B,k,oe.convert(Je),oe.convert(Ce),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(I.READ_FRAMEBUFFER,Le);const ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nd(I,ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,xt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,de),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(xt),I.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,W=0){const B=Math.pow(2,-W),k=Math.floor(x.image.width*B),de=Math.floor(x.image.height*B),Ae=P!==null?P.x:0,fe=P!==null?P.y:0;ke.setTexture2D(x,0),ue.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Ae,fe,k,de),ue.unbindTexture()},this.copyTextureToTexture=function(x,P,W=null,B=null,k=0,de=0){let Ae,fe,Me,Le,Oe,Je,Ce,Ye,xt;const ct=x.isCompressedTexture?x.mipmaps[de]:x.image;if(W!==null)Ae=W.max.x-W.min.x,fe=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Oe=W.min.y,Je=W.isBox3?W.min.z:0;else{const et=Math.pow(2,-k);Ae=Math.floor(x.width*et),fe=Math.floor(x.height*et),x.isDataArrayTexture?Me=ct.depth:x.isData3DTexture?Me=Math.floor(ct.depth*et):Me=1,Le=0,Oe=0,Je=0}B!==null?(Ce=B.x,Ye=B.y,xt=B.z):(Ce=0,Ye=0,xt=0);const ot=oe.convert(P.format),Bt=oe.convert(P.type);let Re;P.isData3DTexture?(ke.setTexture3D(P,0),Re=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ke.setTexture2DArray(P,0),Re=I.TEXTURE_2D_ARRAY):(ke.setTexture2D(P,0),Re=I.TEXTURE_2D),ue.activeTexture(I.TEXTURE0),ue.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),ue.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ue.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const Wt=ue.getParameter(I.UNPACK_ROW_LENGTH),nt=ue.getParameter(I.UNPACK_IMAGE_HEIGHT),pi=ue.getParameter(I.UNPACK_SKIP_PIXELS),kt=ue.getParameter(I.UNPACK_SKIP_ROWS),Vs=ue.getParameter(I.UNPACK_SKIP_IMAGES);ue.pixelStorei(I.UNPACK_ROW_LENGTH,ct.width),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct.height),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),ue.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,Je);const ti=x.isDataArrayTexture||x.isData3DTexture,mi=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){const et=Ne.get(x),Pt=Ne.get(P),gn=Ne.get(et.__renderTarget),ut=Ne.get(Pt.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,gn.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let At=0;At<Me;At++)ti&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,k,Je+At),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.get(P).__webglTexture,de,xt+At)),I.blitFramebuffer(Le,Oe,Le+Ae,Oe+fe,Ce,Ye,Ce+Ae,Ye+fe,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Ne.has(x)){const et=Ne.get(x),Pt=Ne.get(P);ue.bindFramebuffer(I.READ_FRAMEBUFFER,G),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<Me;gn++)ti?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.__webglTexture,k,Je+gn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,et.__webglTexture,k),mi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,de,xt+gn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,de),k!==0?I.blitFramebuffer(Le,Oe,Le+Ae,Oe+fe,Ce,Ye,Ce+Ae,Ye+fe,I.COLOR_BUFFER_BIT,I.NEAREST):mi?I.copyTexSubImage3D(Re,de,Ce,Ye,xt+gn,Le,Oe,Ae,fe):I.copyTexSubImage2D(Re,de,Ce,Ye,Le,Oe,Ae,fe);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mi?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Re,de,Ce,Ye,xt,Ae,fe,Me,ot,Bt,ct.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Re,de,Ce,Ye,xt,ct.width,ct.height,Me,ot,ct.data):I.texSubImage3D(Re,de,Ce,Ye,xt,Ae,fe,Me,ot,Bt,ct):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,de,Ce,Ye,Ae,fe,ot,Bt,ct.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,de,Ce,Ye,ct.width,ct.height,ot,ct.data):I.texSubImage2D(I.TEXTURE_2D,de,Ce,Ye,Ae,fe,ot,Bt,ct);ue.pixelStorei(I.UNPACK_ROW_LENGTH,Wt),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,nt),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,pi),ue.pixelStorei(I.UNPACK_SKIP_ROWS,kt),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,Vs),de===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Re),ue.unbindTexture()},this.initRenderTarget=function(x){Ne.get(x).__webglFramebuffer===void 0&&ke.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ke.setTextureCube(x,0):x.isData3DTexture?ke.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ke.setTexture2DArray(x,0):ke.setTexture2D(x,0),ue.unbindTexture()},this.resetState=function(){Q=0,z=0,j=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}class b_ extends Hu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Yt;e.deleteAttribute("uv");const t=new cs({side:$t}),n=new cs,s=new eh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new cf(e,n,6),o=new Ft;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new $e(e,ts(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new $e(e,ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new $e(e,ts(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new $e(e,ts(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new $e(e,ts(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const g=new $e(e,ts(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ts(i){return new _f({color:0,emissive:16777215,emissiveIntensity:i})}const re={box:new Yt(1,1,1),sphere:new Ti(.5,16,12),cyl:new qn(.5,.5,1,14),cone:new rl(.5,1,8),torus:new wi(.5,.08,8,18),ico:new ol(.5,0),plane:new zs(1,1)},Zc=new Map;function be(i,e="#000000",t=.35,n=.42,s=1){const r=`${i}|${e}|${t}|${n}|${s}`;let a=Zc.get(r);return a||(a=new cs({color:i,emissive:e,emissiveIntensity:e==="#000000"?0:.38,metalness:t,roughness:n,transparent:s<1,opacity:s}),Zc.set(r,a)),a}function ae(i,e,t,n,s,r=0,a=0,o=0){const l=new $e(i,e);return l.scale.set(t,n,s),l.position.set(r,a,o),l}function sa(){return ae(re.cyl,be("#02040c","#000000",0,1,.4),.78,.02,.78,0,.02,0)}const br={energy:{shape:"round",face:"happy",iris:"#3a2208",parts:["phones","halo","antenna"]},crystal:{shape:"chunk",face:"miner",iris:"#0a3a28",parts:["crystal","antenna"]},pulse:{shape:"chunk",face:"cheeky",iris:"#063044",parts:["cannon"]},sniper:{shape:"chunk",face:"scope",iris:"#143808",parts:["scope","rail"]},boxer:{shape:"fort",face:"fierce",iris:"#3a1008",parts:["gloves"]},saw:{shape:"chunk",face:"cheeky",iris:"#3a0820",parts:["saw"]},firewall:{shape:"fort",face:"grumpy",iris:"#3a1808",parts:["shield","antenna"]},cryo:{shape:"plush",face:"starry",iris:"#0a3a48",parts:["horns"]},tesla:{shape:"chunk",face:"punk",iris:"#3a0848",parts:["hair","coil"]},dj:{shape:"round",face:"dj",iris:"#3a0830",parts:["speakers","visor"]}};function E_(i){if(ui(i))return br[i];const e=lt[i].parents;if(!e)return br.pulse;const t=br[e[0]],n=br[e[1]],s=[...t.parts,...n.parts.filter(r=>!t.parts.includes(r))];return e[0]===e[1]&&s.push(t.parts[0]),{shape:t.shape==="fort"||n.shape==="fort"?"fort":t.shape,face:t.face,iris:t.iris,parts:s}}function Ln(i,e,t=.62){const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),r=new ks(n);r.colorSpace=Lt,r.anisotropy=4;const a=new bn({map:r,transparent:!0,depthWrite:!1,side:tn}),o=new $e(re.plane,a);o.scale.set(t,t,1),o.renderOrder=2;const l={mesh:o,canvas:n,ctx:s,texture:r,kind:i,iris:e,key:""};return Ps(l,"idle",!1,0,!1),l}function Ps(i,e,t,n,s){const r=`${e}|${t?1:0}|${n.toFixed(2)}|${s?1:0}`;if(i.key===r)return;i.key=r;const{ctx:a,kind:o,iris:l}=i;a.clearRect(0,0,256,256);const c=e==="hit"||e==="shock",u=e==="fire"||e==="brace",f=o==="boss"?108:112,h=o==="googly"||o==="swarm"?46:42,g=c?40:u?34:o==="starry"||o==="manic"?42:36,_=t?6:c?46:u?26:o==="manic"?44:40;(o==="happy"||o==="starry"||o==="drone"||o==="dj"||o==="miner")&&(Jc(a,58,168),Jc(a,198,168)),o==="scope"?Ha(a,128+n*8,f,t?28:52,t?6:52,l,o,t,c,1):(Ha(a,128-h+n*10,f,g,_,l,o,t,c,-1),Ha(a,128+h+n*10,f+(o==="boss"?8:0),o==="boss"?g*.78:g,_,l,o,t,c,1)),(o==="dj"||o==="hacker")&&(a.fillStyle="rgba(20, 8, 32, 0.72)",a.fillRect(48,92,160,44),a.fillStyle=o==="dj"?"#ff5ad6":"#8ad8ff",a.fillRect(58,108,54,8),a.fillRect(144,108,54,8)),w_(a,o,e,h),A_(a,o,e),s&&R_(a),i.texture.needsUpdate=!0}function Jc(i,e,t){i.fillStyle="rgba(255, 120, 140, 0.55)",i.beginPath(),i.ellipse(e,t,18,10,0,0,Math.PI*2),i.fill()}function Ha(i,e,t,n,s,r,a,o,l,c){if(i.fillStyle="#fffdf8",i.beginPath(),i.ellipse(e,t,n,s,a==="googly"?c*.25:0,0,Math.PI*2),i.fill(),i.lineWidth=5,i.strokeStyle="#1a1020",i.stroke(),o)return;const u=e+(a==="googly"?c*6:0),f=t+(l?4:2);i.fillStyle=r,i.beginPath(),i.ellipse(u,f,n*.48,s*.62,0,0,Math.PI*2),i.fill(),i.fillStyle="#120814",i.beginPath(),i.ellipse(u,f,n*.24,s*(l?.42:.36),0,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(u-n*.16,f-s*.22,Math.max(3,n*.16),0,Math.PI*2),i.fill(),a==="starry"&&(i.fillStyle="#fff7b0",T_(i,u+n*.18,f+s*.1,5))}function T_(i,e,t,n){i.beginPath();for(let s=0;s<5;s++){const r=-Math.PI/2+s*Math.PI*2/5,a=r+Math.PI/5;i.lineTo(e+Math.cos(r)*n,t+Math.sin(r)*n),i.lineTo(e+Math.cos(a)*n*.45,t+Math.sin(a)*n*.45)}i.closePath(),i.fill()}function w_(i,e,t,n){const s=t==="fire"||t==="brace"||e==="grumpy"||e==="crab"||e==="boss"||e==="fierce"||e==="manic"||e==="hacker",r=t==="hit"||t==="shock";i.strokeStyle="#1a1020",i.lineWidth=8,i.lineCap="round";for(const a of[-1,1]){const o=128+a*n,l=r?58:68;i.beginPath(),e==="cheeky"||e==="punk"?(i.moveTo(o-a*22,l+(a<0?8:-2)),i.lineTo(o+a*18,l+(a<0?-6:6))):s&&!r?(i.moveTo(o-a*20,l-4),i.lineTo(o+a*18,l+10)):(i.moveTo(o-18,l+4),i.quadraticCurveTo(o,l-8,o+18,l+2)),i.stroke()}}function A_(i,e,t){if(i.lineWidth=7,i.lineCap="round",i.strokeStyle="#1a1020",i.fillStyle="#1a1020",t==="hit"||t==="shock"){i.beginPath(),i.ellipse(128,188,16,20,0,0,Math.PI*2),i.fill(),i.fillStyle="#ff8aa0",i.beginPath(),i.ellipse(128,196,8,8,0,0,Math.PI*2),i.fill();return}if(e==="boss"){i.fillStyle="#2a0818",i.beginPath(),i.moveTo(62,176),i.quadraticCurveTo(128,236,196,172),i.quadraticCurveTo(128,206,62,176),i.fill(),i.fillStyle="#fff6ea";for(let n=0;n<6;n++){const s=78+n*18;i.beginPath(),i.moveTo(s,182),i.lineTo(s+8,206),i.lineTo(s+16,182),i.fill()}return}if(e==="spam"){i.beginPath(),i.arc(128,168,46,.15,Math.PI-.15),i.stroke(),i.fillStyle="#fff",i.fillRect(96,176,64,16);return}if(e==="googly"||e==="crab"){i.beginPath(),i.moveTo(104,184),i.quadraticCurveTo(128,e==="crab"?172:198,152,184),i.stroke(),e==="googly"&&(i.fillStyle="#fff",i.beginPath(),i.moveTo(112,186),i.lineTo(118,200),i.lineTo(124,186),i.moveTo(134,186),i.lineTo(140,200),i.lineTo(146,186),i.fill());return}if(t==="fire"||t==="brace"||e==="grumpy"||e==="fierce"){i.beginPath(),i.moveTo(104,186),i.lineTo(152,186),i.stroke();return}i.beginPath(),i.arc(128,168,e==="punk"||e==="cheeky"?40:32,.2,Math.PI-.2),i.stroke(),(e==="punk"||e==="cheeky")&&(i.fillStyle="#ff7aa2",i.beginPath(),i.ellipse(150,196,8,5,.4,0,Math.PI*2),i.fill())}function R_(i){i.strokeStyle="rgba(255, 230, 120, 0.95)",i.lineWidth=4,i.beginPath(),i.moveTo(40,40),i.lineTo(78,92),i.lineTo(60,140),i.moveTo(210,36),i.lineTo(176,88),i.lineTo(198,132),i.stroke()}function C_(i){const e=lt[i],t=E_(i),n=new St,s=new St;n.add(sa()),n.add(s);const r=[],a=be(e.color,e.color,.28,.38).clone(),o=be(e.accent,e.accent,.2,.32).clone(),l=be("#1a1428","#000000",.25,.5).clone();r.push(a,o);const c=[];t.shape==="round"?(s.add(ae(re.sphere,a,.92,.78,.86,0,.48,0)),s.add(ae(re.sphere,o,.7,.42,.62,0,.78,.02))):t.shape==="plush"?(s.add(ae(re.sphere,a,.98,.86,.9,0,.5,0)),s.add(ae(re.sphere,be("#f4fffc","#d8fff6",.1,.4),.5,.36,.28,0,.32,.3)),s.add(ae(re.sphere,o,.28,.22,.18,-.42,.28,.1)),s.add(ae(re.sphere,o,.28,.22,.18,.42,.28,.1))):t.shape==="fort"?(s.add(ae(re.box,a,.86,.7,.7,0,.46,0)),s.add(ae(re.box,o,.7,.16,.74,0,.78,0)),s.add(ae(re.sphere,a,.28,.22,.22,-.42,.22,.18)),s.add(ae(re.sphere,a,.28,.22,.22,.42,.22,.18))):(s.add(ae(re.box,a,.78,.62,.66,0,.44,0)),s.add(ae(re.sphere,a,.7,.55,.62,0,.72,0)),s.add(ae(re.cyl,l,.7,.12,.7,0,.16,0))),s.add(ae(re.sphere,o,.22,.16,.18,-.4,.62,.02)),s.add(ae(re.sphere,o,.22,.16,.18,.4,.62,.02)),s.add(ae(re.sphere,a,.2,.14,.22,-.22,.12,.16)),s.add(ae(re.sphere,a,.2,.14,.22,.22,.12,.16)),s.add(ae(re.sphere,be("#fff6c8",e.accent,.1,.2),.16,.16,.12,0,.4,.28));const u=ae(re.torus,o,.9,.9,.9,0,.06,0);u.rotation.x=Math.PI/2,s.add(u),s.add(ae(re.sphere,a,.58,.22,.52,0,.96,-.02)),s.add(ae(re.cyl,l,.42,.1,.42,0,.86,0)),s.add(ae(re.box,o,.42,.16,.12,0,.5,-.34)),s.add(ae(re.sphere,be("#fff8d0",e.accent,.08,.16),.12,.12,.08,-.16,.42,.34));for(const y of[-1,1]){const E=new St;E.name="wiggle",E.position.set(y*.46,.5,.02),E.add(ae(re.cyl,a,.12,.28,.12,y*.08,-.08,0)),E.add(ae(re.sphere,o,.16,.14,.16,y*.12,-.24,.04)),s.add(E),c.push(E),s.add(ae(re.box,l,.16,.08,.22,y*.22,.08,.2))}let f,h,g,_;for(const y of t.parts)if(y==="phones"){const E=ae(re.torus,l,.95,.95,.7,0,.86,0);E.rotation.y=Math.PI/2,s.add(E),s.add(ae(re.cyl,be("#ff4fd8","#ff4fd8",.2,.3),.22,.16,.22,-.48,.78,0)),s.add(ae(re.cyl,be("#ff4fd8","#ff4fd8",.2,.3),.22,.16,.22,.48,.78,0))}else if(y==="halo"){const E=ae(re.torus,be("#ffe566","#ffe566",.15,.25),1.05,1.05,1.05,0,1.12,0);E.rotation.x=Math.PI/2,E.name="spin",h=E,s.add(E)}else if(y==="antenna"){const E=new St;E.name="wiggle",E.position.set(.16,.98,0),E.add(ae(re.cyl,l,.05,.28,.05,0,.12,0));const b=ae(re.sphere,be("#ffe566","#ffe566",.1,.2),.14,.14,.14,0,.3,0);b.name="orb",g=b,E.add(b),s.add(E),c.push(E)}else if(y==="cannon"||y==="twin"){const E=new St;E.name=y==="cannon"&&!f?"barrel":"barrel2",E.position.set(.18,y==="twin"?.4:.52,y==="twin"?.16:0),E.add(ae(re.cyl,l,.26,.72,.26,.34,0,0)),E.children[0].rotation.z=Math.PI/2,E.add(ae(re.sphere,o,.26,.26,.26,.72,0,0)),s.add(E),f||(f=E),c.push(E)}else if(y==="shield"){const E=ae(re.sphere,be(e.accent,e.color,.2,.28,.55),.95,.72,.22,0,.34,.34);s.add(E),_=ae(re.box,be("#ffe08a","#ffe08a",.1,.3,0),.5,.04,.04,.05,.5,.52),_.visible=!1,s.add(_)}else if(y==="horns")for(const E of[-1,1]){const b=ae(re.cone,be("#e8ffff","#9af7ff",.15,.22),.16,.38,.16,E*.28,1.08,.02);b.rotation.z=E*-.35,b.name="wiggle",s.add(b),c.push(b)}else if(y==="hair")for(let E=0;E<5;E++){const b=ae(re.cone,be("#ff7af0","#ff4fd8",.15,.25),.1,.34,.1,-.28+E*.14,1.08,-.02);b.rotation.z=(E-2)*.18,b.name="wiggle",s.add(b),c.push(b)}else if(y==="coil"){const E=new St;E.name="spin",E.position.y=.7;for(let b=0;b<3;b++){const A=ae(re.torus,o,.62-b*.06,.62-b*.06,.62-b*.06,0,.28+b*.1,0);A.rotation.x=Math.PI/2,E.add(A)}s.add(E),h=E}else if(y==="gloves")for(const E of[-1,1]){const b=ae(re.sphere,be("#ff3b2a","#ff7a4a",.2,.28),.34,.3,.34,E*.52,.42,.18);b.name="wiggle",s.add(b),c.push(b)}else if(y==="scope")s.add(ae(re.cyl,l,.28,.12,.28,.22,.78,.28)),s.add(ae(re.sphere,be("#d8ff7a","#b6ff4a",.1,.18),.16,.16,.1,.22,.78,.36));else if(y==="rail"){const E=new St;E.name=f?"barrel2":"barrel",E.position.set(.1,.5,0),E.add(ae(re.cyl,l,.12,.9,.12,.42,0,0)),E.children[0].rotation.z=Math.PI/2,E.add(ae(re.box,o,.7,.06,.06,.4,.08,0)),s.add(E),f||(f=E)}else if(y==="saw"){const E=ae(re.torus,be("#ff8ab8","#ff4f8a",.25,.22),.7,.7,.7,.42,.48,.1);E.rotation.y=Math.PI/2,E.name="spin",h=E,s.add(E)}else if(y==="crystal"){const E=ae(re.ico,be("#b8ffe0","#7dffb2",.1,.16),.28,.4,.28,0,1.05,0);E.name="orb",g=E,s.add(E)}else if(y==="speakers")for(const E of[-1,1]){const b=ae(re.cyl,l,.28,.16,.28,E*.5,.42,.05);b.rotation.z=Math.PI/2,b.name="wiggle",s.add(b),s.add(ae(re.cyl,o,.16,.18,.16,E*.58,.42,.05)),c.push(b)}else y==="visor"&&s.add(ae(re.box,be("#2a1030","#ff5ad6",.2,.25),.5,.12,.08,0,.86,.28));const S=Ln(t.face,t.iris,t.shape==="fort"?.58:.66),m=t.parts.includes("shield")?.58:t.shape==="plush"?.56:.5;if(S.mesh.position.set(0,t.shape==="plush"?.7:.68,m),s.add(S.mesh),e.parents){const y=ae(re.torus,be("#ffd15a","#ffd15a",.2,.28),1.02,1.02,1.02,0,.08,0);y.rotation.x=Math.PI/2,n.add(y)}n.scale.setScalar(i==="superReactor"||i==="titanShield"||i==="thunderSpire"||i==="absoluteZero"?1.42:1.32),n.userData.baseScale=n.scale.x;const p={root:n,body:s,face:S,barrel:f,spin:h,orb:g,wiggles:c,flashMats:r,crack:_};return n.userData.rig=p,n.userData.unitId=i,p}function P_(i){const e=new St,t=new St;e.add(sa()),e.add(t);const n=[],s=[],r=[],a=[];let o,l;if(i==="bug"||i==="minibug"){const u=be("#ff3b4e","#ff6a78",.25,.4).clone();a.push(u),t.add(ae(re.sphere,u,.78,.58,.7,0,.38,0)),t.add(ae(re.sphere,be("#ff8aa0","#ff8aa0",.15,.4),.42,.28,.3,0,.28,-.22));for(const f of[-1,1]){const h=new St;h.position.set(f*.12,.62,-.05),h.add(ae(re.cyl,u,.04,.28,.04,0,.12,0)),h.add(ae(re.sphere,be("#ffe08a","#ffe08a",.1,.3),.08,.08,.08,f*.04,.28,0)),t.add(h),r.push(h);for(let g=0;g<3;g++){const _=ae(re.box,u,.08,.08,.26,f*.36,.16,-.16+g*.14);n.push(_),t.add(_)}}o=Ln("googly","#3a0810",.58),o.mesh.position.set(0,.46,-.34),o.mesh.rotation.y=Math.PI,i==="minibug"?e.scale.setScalar(.74):e.scale.setScalar(1.18)}else if(i==="spam"){const u=be("#ff4fd8","#ff7ae8",.22,.36).clone();a.push(u),t.add(ae(re.box,u,.62,.7,.52,0,.48,0)),t.add(ae(re.box,be("#2a1030"),.7,.12,.56,0,.16,0)),o=Ln("spam","#3a0840",.56),o.mesh.position.set(0,.58,-.28),o.mesh.rotation.y=Math.PI;const f=new cs({map:L_(),transparent:!0,opacity:.94,emissive:"#ff4fd8",emissiveIntensity:.55,metalness:.05,roughness:.28});l=ae(re.box,f,.08,.78,.7,.46,.52,0),t.add(l),e.scale.setScalar(1.08)}else if(i==="miner"){const u=be("#ffb03a","#ffd27a",.3,.38).clone();a.push(u),t.add(ae(re.sphere,u,.95,.62,.8,0,.42,0)),t.add(ae(re.box,be("#7a3a10","#000000",.3,.45),.7,.16,.4,0,.62,-.1));for(const f of[-1,1]){const h=new St;h.position.set(f*.48,.38,-.08),h.add(ae(re.sphere,u,.28,.2,.22,f*.12,0,0)),h.add(ae(re.cone,u,.16,.28,.16,f*.28,.04,-.08)),s.push(h),t.add(h)}o=Ln("crab","#3a1808",.6),o.mesh.position.set(0,.5,-.38),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.16)}else if(i==="sprinter"){const u=be("#b6ff3a","#e8ff8a",.2,.34).clone();a.push(u),t.add(ae(re.sphere,u,.62,.5,.7,0,.4,0)),t.add(ae(re.sphere,be("#f4ffe0","#e8ff8a",.1,.28),.34,.22,.28,0,.58,-.08)),t.add(ae(re.cone,u,.16,.4,.16,-.2,.72,0)),t.add(ae(re.cone,u,.16,.4,.16,.2,.72,0)),t.add(ae(re.box,be("#243808","#b6ff3a",.2,.3),.42,.08,.08,0,.5,-.28));for(const f of[-1,1]){const h=ae(re.box,u,.08,.16,.34,f*.34,.42,.08);t.add(h);const g=ae(re.cyl,be("#fff4a8","#ffe566",.1,.2),.1,.22,.1,f*.16,.28,.32);g.rotation.x=Math.PI/2,t.add(g);const _=ae(re.box,u,.1,.22,.1,f*.16,.14,.08);n.push(_),t.add(_)}o=Ln("manic","#243808",.5),o.mesh.position.set(0,.46,-.32),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.02)}else if(i==="hacker"){const u=be("#6a5cff","#8ad8ff",.22,.32).clone();a.push(u),t.add(ae(re.sphere,u,.7,.42,.62,0,.55,0)),t.add(ae(re.box,be("#1a1438","#6a5cff",.2,.3),.5,.12,.2,0,.62,-.28)),t.add(ae(re.box,be("#8ad8ff","#8ad8ff",.15,.22),.7,.05,.28,0,.4,0)),t.add(ae(re.cyl,u,.08,.28,.08,0,.86,.04)),t.add(ae(re.sphere,be("#ff5ad6","#ff5ad6",.1,.2),.1,.1,.1,0,1.02,.04));for(const h of[-1,1]){const g=ae(re.box,be("#c8f4ff","#8ad8ff",.15,.22),.46,.04,.1,h*.42,.78,0);g.name="wiggle",t.add(g),r.push(g),t.add(ae(re.cyl,u,.1,.16,.1,h*.28,.42,.18))}const f=ae(re.cyl,be("#1a1438"),.08,.36,.08,.1,.4,-.34);f.rotation.x=Math.PI/2,t.add(f),o=Ln("hacker","#120828",.48),o.mesh.position.set(0,.58,-.3),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.05)}else if(i==="swarm"){const u=be("#ff4fd8","#ff9aef",.2,.34).clone();a.push(u),t.add(ae(re.box,u,.78,.78,.78,0,.52,0)),t.add(ae(re.box,be("#ffe08a","#ffe08a",.15,.25),.5,.08,.8,0,.52,0)),t.add(ae(re.sphere,be("#fff0ff","#ff4fd8",.1,.18),.22,.22,.22,0,.52,.1));for(const f of[-1,1])for(const h of[-1,1])t.add(ae(re.sphere,be("#ffd0f4","#ff9aef",.15,.28),.16,.16,.16,f*.34,.52+h*.28,.28));t.add(ae(re.box,be("#3a0830"),.86,.08,.86,0,.16,0)),o=Ln("swarm","#3a0830",.56),o.mesh.position.set(0,.58,-.42),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.12)}else{const u=be("#5a1a78","#c44dff",.28,.36).clone();a.push(u),t.add(ae(re.sphere,u,1.15,1.2,.95,0,.9,0)),t.add(ae(re.cone,be("#ff3b4e","#ff3b4e",.2,.32),.28,.62,.28,-.42,1.55,0)),t.add(ae(re.cone,be("#ff3b4e","#ff3b4e",.2,.32),.22,.48,.22,.38,1.48,.08)),t.add(ae(re.sphere,be("#2a0838"),.7,.28,.4,0,.42,-.2)),o=Ln("boss","#ffef8a",.86),o.mesh.position.set(0,1.02,-.48),o.mesh.rotation.y=Math.PI,e.scale.setScalar(1.28)}const c={root:e,body:t,face:o,legs:n,shield:l,claws:s,wiggles:r,flashMats:a};return e.userData.rig=c,c}let ws=null;function L_(){if(ws)return ws;const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d");return e.fillStyle="#ff2ec8",e.fillRect(0,0,256,128),e.strokeStyle="#fff",e.lineWidth=10,e.strokeRect(8,8,240,112),e.fillStyle="#fff",e.font="bold 42px sans-serif",e.textAlign="center",e.fillText("POP-UP!",128,78),ws=new ks(i),ws.colorSpace=Lt,ws}function D_(){const i=new St;i.add(sa()),i.add(ae(re.cyl,be("#1a4a68","#1a6a88",.3,.4),1.05,.2,1.05,0,.14,0));const e=ae(re.ico,be("#3ad4ff","#7af0ff",.15,.18,.95),.7,1.2,.7,0,1.05,0);e.name="crystal",i.add(e);const t=Ln("core","#083044",.46);t.mesh.position.set(0,1.02,.28),t.mesh.name="face",i.add(t.mesh),i.userData.face=t;for(let n=0;n<2;n++){const s=ae(re.torus,be("#7af0ff","#4de2ff",.15,.22),.72+n*.12,.72+n*.12,.72+n*.12,0,.4+n*.28,0);s.rotation.x=Math.PI/2,s.name=`ring${n}`,i.add(s)}return i}function I_(){const i=new St;i.add(sa()),i.add(ae(re.sphere,be("#2ee6ff","#7af0ff",.2,.32),.7,.42,.55,0,.38,0)),i.add(ae(re.box,be("#7af0ff","#4de2ff",.15,.28),.16,.05,.62,-.02,.4,.42)),i.add(ae(re.box,be("#7af0ff","#4de2ff",.15,.28),.16,.05,.62,-.02,.4,-.42));const e=Ln("drone","#083044",.4);e.mesh.position.set(.02,.42,.28),i.add(e.mesh),i.userData.face=e;const t=ae(re.cone,be("#7af0ff","#7af0ff",.1,.2,.75),.12,.4,.12,-.46,.36,0);return t.rotation.z=Math.PI/2,t.name="trail",t.visible=!1,i.add(t),i.scale.setScalar(1.12),i}function U_(){const i=new St,e=ae(re.ico,be("#ffd15a","#ffe08a",.15,.2),.36,.44,.36,0,.42,0);e.name="gem",i.add(e);const t=ae(re.sphere,new bn({transparent:!0,opacity:0,depthWrite:!1}),1.2,1.2,1.2,0,.42,0);return i.add(t),i}function Er(i,e){return(i*.85+e*.37)%3.6>3.42}const dn=1.18;function yt(i){return(i-2)*dn}function Pn(i){return(i+.5)*dn}function Sn(i){return(i-_t.x)/Vo*dn+dn*.5}function Qc(){return Sn(Qh)}function jc(){return Sn(Pr)}const Ut=dn*9,Vn=dn*5;class N_{constructor(e,t){ee(this,"renderer");ee(this,"scene",new Hu);ee(this,"camera");ee(this,"raycaster",new Ef);ee(this,"pointer",new Ie);ee(this,"tiles",[]);ee(this,"tileMats",[]);ee(this,"bots",new Map);ee(this,"foes",new Map);ee(this,"orbs",new Map);ee(this,"drones",[]);ee(this,"core");ee(this,"shots",[]);ee(this,"trails",[]);ee(this,"bolts",[]);ee(this,"sparks",[]);ee(this,"sparkLife",[]);ee(this,"rings",[]);ee(this,"ringLife",[]);ee(this,"dust");ee(this,"labels");ee(this,"hpNodes",new Map);ee(this,"fuseBadges",new Map);ee(this,"floaterNodes",[]);ee(this,"coreLabel");ee(this,"hoverLabel");ee(this,"sway",{x:0,y:0});ee(this,"targetSway",{x:0,y:0});ee(this,"pan",{x:0,z:0});ee(this,"seenHybrids",new Set);ee(this,"fusionFx",[]);ee(this,"dying",[]);ee(this,"canvas");ee(this,"width",1);ee(this,"height",1);ee(this,"pylons",[]);ee(this,"islands",[]);ee(this,"conduits",[]);ee(this,"goldRings",new Map);ee(this,"auraRings",new Map);ee(this,"flashLight");ee(this,"glowMap");ee(this,"keyLight");this.canvas=e,this.labels=t,this.renderer=new S_({canvas:e,antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setClearColor("#14102c",1),this.renderer.outputColorSpace=Lt,this.renderer.toneMapping=$o,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gu,this.camera=new hn(42,16/9,.1,90),this.camera.position.set(Ut*.42,8.4,9.4),this.camera.lookAt(Ut*.46,.2,.15);const n=new Fs(this.renderer);this.scene.environment=n.fromScene(new b_,.04).texture,n.dispose(),this.scene.background=O_(),this.scene.fog=new il("#1a1440",.028),this.scene.add(new yf("#c8e7ff","#3a1848",.85)),this.keyLight=new Ba("#ffe2b8",1.55),this.keyLight.position.set(-5.2,11,6.4),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=28,this.keyLight.shadow.camera.left=-10,this.keyLight.shadow.camera.right=12,this.keyLight.shadow.camera.top=10,this.keyLight.shadow.camera.bottom=-10,this.keyLight.shadow.bias=-8e-4,this.scene.add(this.keyLight);const s=new Ba("#7af0ff",.72);s.position.set(7,4.5,-7),this.scene.add(s);const r=new Ba("#ff8ad8",.28);r.position.set(2,3,8),this.scene.add(r),this.flashLight=new eh("#ffe08a",0,8,2),this.flashLight.position.set(Ut*.5,1.6,0),this.scene.add(this.flashLight),this.glowMap=F_(),this.buildDeck(),this.buildDiorama(),this.core=D_(),Tr(this.core),this.core.position.set(Qc(),0,0),this.scene.add(this.core);for(let a=0;a<5;a++){const o=I_();Tr(o),o.position.set(jc(),0,yt(a)),this.drones.push(o),this.scene.add(o)}this.dust=this.makeDust(),this.scene.add(this.dust);for(let a=0;a<96;a++){const o=new af(new Wu({map:this.glowMap,color:"#ffe08a",transparent:!0,blending:un,depthWrite:!1}));o.visible=!1,o.scale.setScalar(.28),this.sparks.push(o),this.sparkLife.push(0),this.scene.add(o)}for(let a=0;a<10;a++){const o=new $e(new wi(.28,.035,8,28),new bn({color:"#7af7ff",transparent:!0,opacity:.9,blending:un,depthWrite:!1}));o.rotation.x=Math.PI/2,o.visible=!1,this.rings.push(o),this.ringLife.push(0),this.scene.add(o)}this.coreLabel=document.createElement("div"),this.coreLabel.className="world-label core-label",this.hoverLabel=document.createElement("div"),this.hoverLabel.className="world-label hover-label",this.labels.append(this.coreLabel,this.hoverLabel)}resize(e,t,n){this.width=e,this.height=t,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.frameCamera(0),this.camera.updateProjectionMatrix()}setPointer(e,t){this.targetSway.x=e,this.targetSway.y=t}nudgePan(e,t){const n=this.width/Math.max(1,this.height)<1;this.pan.x=tu(this.pan.x-e*(n?.018:.012),-2.4,2.4),this.pan.z=tu(this.pan.z+t*(n?.016:.01),-1.8,1.8)}resetPan(){this.pan.x=0,this.pan.z=0}pick(e,t){const n=this.canvas.getBoundingClientRect();this.pointer.x=(e-n.left)/n.width*2-1,this.pointer.y=-((t-n.top)/n.height)*2+1,this.camera.updateMatrixWorld(),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects([...this.orbs.values()],!0);if(s[0]){let a=s[0].object;for(;a&&a.userData.orbUid==null;)a=a.parent;if(a)return{tile:null,orb:a.userData.orbUid,unit:null}}const r=this.raycaster.intersectObjects(this.tiles,!1);if(r[0]){const a=r[0].object.userData,o=this.unitAt(a.lane,a.col);return{tile:{lane:a.lane,col:a.col},orb:null,unit:o}}return{tile:null,orb:null,unit:null}}tileScreen(e,t){return this.project(Pn(t),.4,yt(e))}render(e,t){const n=e.time;this.sway.x+=(this.targetSway.x-this.sway.x)*Math.min(1,t*3),this.sway.y+=(this.targetSway.y-this.sway.y)*Math.min(1,t*3),this.frameCamera(e.shake),this.animateWorld(n,t),this.syncTiles(e,n),this.syncCore(e,n),this.syncDrones(e,n),this.syncBots(e,n),this.syncFusionMarks(e,n),this.syncEnemies(e,n),this.syncOrbs(e,n),this.syncShots(e),this.syncBolts(e),this.syncSparks(e,t),this.syncRings(t),this.syncFusion(t),this.syncDying(t),this.dust.rotation.y=n*.02,this.flashLight.intensity=Math.max(0,this.flashLight.intensity-t*8),(e.projectiles.length||e.bolts.length)&&(this.flashLight.intensity=Math.max(this.flashLight.intensity,1.4)),this.renderer.render(this.scene,this.camera),this.syncLabels(e)}unitAt(e,t){for(const[n,s]of this.bots)if(s.root.userData.lane===e&&s.root.userData.col===t)return n;return null}buildDeck(){const e=new $e(new Yt(Ut+1.8,.34,Vn+1.6),be("#12182e","#1a2850",.42,.38));e.position.set(Ut*.5,-.24,0),e.receiveShadow=!0,this.scene.add(e);const t=eu(!0),n=eu(!1),s=new Yt(dn*.9,.18,dn*.9),r=new Yt(dn*.98,.08,dn*.98);for(let o=0;o<5;o++){const l=new $e(new Yt(Ut+.3,.05,dn*.72),be("#0c1430","#16325c",.3,.5));l.position.set(Ut*.5,-.02,yt(o)),l.receiveShadow=!0,this.scene.add(l);const c=new $e(new Yt(Ut+.2,.045,.05),be("#3ad0ff","#3ad0ff",.2,.22));c.position.set(Ut*.5,.04,yt(o)+dn*.5),c.userData.laneRail=o,this.scene.add(c);for(let u=0;u<9;u++){const f=new $e(r,be("#0a1228","#102040",.45,.4));f.position.set(Pn(u),-.02,yt(o)),f.receiveShadow=!0,this.scene.add(f);const h=new cs({map:(o+u)%2===0?t:n,color:"#d7e7ff",emissive:"#16325c",emissiveIntensity:.22,metalness:.38,roughness:.34}),g=new $e(s,h);g.position.set(Pn(u),.04,yt(o)),g.receiveShadow=!0,g.userData={lane:o,col:u},this.tiles.push(g),this.tileMats.push(h),this.scene.add(g)}}const a=be("#4de2ff","#4de2ff",.2,.22);for(const o of[-Vn*.5-.18,Vn*.5+.18]){const l=new $e(new Yt(Ut+.5,.06,.06),a);l.position.set(Ut*.5,.08,o),this.scene.add(l)}}buildDiorama(){for(const n of[-Vn*.5-.55,Vn*.5+.55]){const s=new $e(new qn(.08,.08,Ut+1.2,10),be("#1a2848","#3ad0ff",.55,.28));s.rotation.z=Math.PI/2,s.position.set(Ut*.5,.12,n),this.scene.add(s);const r=new cs({color:"#7af0ff",emissive:"#3ad0ff",emissiveIntensity:.8,metalness:.2,roughness:.25});this.conduits.push(r);for(let a=0;a<6;a++){const o=new $e(new Ti(.11,10,8),r);o.position.set(.6+a*1.7,.12,n),this.scene.add(o)}}const e=[[-.7,-Vn*.5-.7],[Ut+.7,-Vn*.5-.7],[-.7,Vn*.5+.7],[Ut+.7,Vn*.5+.7]];for(const[n,s]of e){const r=new St,a=new $e(new qn(.12,.18,1.8,8),be("#1c2448","#4de2ff",.5,.3));a.position.y=.9,a.castShadow=!0;const o=new $e(new wi(.28,.035,8,20),be("#ff5ad6","#ff5ad6",.2,.22));o.rotation.x=Math.PI/2,o.position.y=1.7,o.name="halo";const l=new $e(new qn(.04,.16,1.4,8,1,!0),new bn({color:"#7af7ff",transparent:!0,opacity:.22,side:tn,blending:un,depthWrite:!1}));l.position.y=2.3,r.add(a,o,l),r.position.set(n,0,s),this.pylons.push(r),this.scene.add(r)}const t=["#2a6cff","#ff4fd8","#3ad0ff","#ffb03a"];for(let n=0;n<6;n++){const s=new St,r=new $e(new qn(.7+n%3*.15,1.05,.45,7),be("#1a2040",t[n%4],.35,.42)),a=new $e(new Yt(.28,.9+n%3*.25,.28),be(t[n%4],t[n%4],.3,.28));a.position.y=.7;const o=new $e(new Ti(.16,8,8),be("#fff6c8","#ffe08a",.1,.2));o.position.y=1.25+n%3*.12,s.add(r,a,o);const l=n<3?-1:1;s.position.set(-2.2+n%3*5.4,1.4+n%2*.5,l*(5.4+n%2)),s.userData.bob=n*.7,this.islands.push(s),this.scene.add(s)}}animateWorld(e,t){for(const n of this.pylons){const s=n.getObjectByName("halo");s&&(s.rotation.z=e*1.4)}for(const n of this.islands)n.position.y=1.35+Math.sin(e*.7+n.userData.bob)*.18,n.rotation.y=e*.08;for(const n of this.conduits)n.emissiveIntensity=.55+Math.sin(e*3.2)*.35}makeDust(){const t=new Float32Array(660);for(let s=0;s<220;s++)t[s*3]=(Math.random()-.2)*18,t[s*3+1]=Math.random()*6,t[s*3+2]=(Math.random()-.5)*14;const n=new Ot;return n.setAttribute("position",new Nn(t,3)),new hf(n,new $u({color:"#9ae8ff",size:.05,transparent:!0,opacity:.62,depthWrite:!1}))}syncTiles(e,t){const n=new Set;for(const r of e.enemies)e.units.some(o=>o.lane===r.lane&&(lt[o.id].damage>0||lt[o.id].blocks||lt[o.id].chain>0||lt[o.id].melee))||n.add(r.lane);const s=new Set(e.compatibleUnits().map(r=>`${r.lane}:${r.col}`));for(let r=0;r<this.tiles.length;r++){const a=this.tiles[r],o=this.tileMats[r],l=a.userData.lane,c=a.userData.col,u=e.hover&&e.hover.lane===l&&e.hover.col===c,f=e.guideTile&&e.guideTile.lane===l&&e.guideTile.col===c,h=s.has(`${l}:${c}`);let g="#16325c",_=.18+Math.sin(t*2.2+l+c)*.06;n.has(l)&&(g="#ff5d7a",_=.35+Math.sin(t*6)*.2),h&&(g="#ffd15a",_=.55+Math.sin(t*7)*.3),u&&(g=e.hoverOk?"#5dffb0":e.hoverLabel.startsWith("ГИБРИД")||e.hoverLabel.startsWith("HYBRID")||e.hoverLabel.startsWith("HİBRİT")?"#ffd15a":"#ff6d7a",_=.95),f&&(g="#ffd15a",_=.7+Math.sin(t*7)*.35),o.emissive.set(g),o.emissiveIntensity=_,a.position.y=.04+(u||f||h?.05:0)}}syncCore(e,t){const n=e.coreHp/Math.max(1,e.coreMax),s=this.core.getObjectByName("crystal");s&&(s.rotation.y=t*.6);for(let a=0;a<3;a++){const o=this.core.getObjectByName(`ring${a}`);o&&(o.rotation.z=t*(.4+a*.2)*(a%2===0?1:-1))}this.core.scale.setScalar(.96+n*.06);const r=this.core.userData.face;r&&Ps(r,n<.35?"hit":"idle",Er(t,2),Math.sin(t*.6)*.4,n<.35)}syncDrones(e,t){for(const n of e.drones){const s=this.drones[n.lane];s.visible=n.ready||n.active;const r=n.active?Sn(n.x):jc();s.position.set(r,.08+Math.sin(t*4+n.lane)*.04,yt(n.lane));const a=s.getObjectByName("trail");a&&(a.visible=n.active),s.scale.setScalar(1.12+Math.sin(t*5+n.lane)*.04);const o=s.userData.face;o&&Ps(o,n.active?"fire":"idle",Er(t,n.lane+1),.2,!1)}}syncBots(e,t){const n=new Set;for(const s of e.units){n.add(s.uid);let r=this.bots.get(s.uid);(!r||r.root.userData.unitId!==s.id)&&(r&&this.scene.remove(r.root),r=C_(s.id),Tr(r.root),this.bots.set(s.uid,r),this.scene.add(r.root),!ui(s.id)&&!this.seenHybrids.has(s.uid)&&(this.seenHybrids.add(s.uid),this.spawnFusion(Pn(s.col),yt(s.lane)),r.root.scale.setScalar(.2))),r.root.userData.lane=s.lane,r.root.userData.col=s.col;const a=r.root.userData.baseScale||1.18,o=r.root.scale.x<a?Math.min(a,r.root.scale.x+.12):a,l=Math.sin(t*(s.id==="energy"||s.id==="superReactor"?5.2:3.4)+s.uid),c=s.cheer,u=s.recoil>.45?1.12:1;r.root.scale.set(o*(1+l*.05+c*.12)*u,o*(1-l*.07+c*.08)/u,o*(1+l*.05)*u);const f=s.recoil,h=f>.55?-(f-.55)*.9:f*.45;r.body.rotation.z=h,r.body.position.x=f>.5?-.08:f*.14,r.root.position.set(Pn(s.col),Math.abs(l)*.05+c*.08,yt(s.lane)),r.spin&&(r.spin.rotation.y=t*(s.id==="saw"||lt[s.id].melee?8:2.4)),r.orb&&(r.orb.position.y=r.orb.userData.baseY??r.orb.position.y),r.orb&&(r.orb.userData.baseY==null&&(r.orb.userData.baseY=r.orb.position.y),r.orb.position.y=r.orb.userData.baseY+Math.sin(t*6+s.uid)*.04),r.barrel&&(r.barrel.rotation.z=f>.6?.25:-f*.2),r.wiggles.forEach((m,p)=>{m.rotation.z=Math.sin(t*6+s.uid+p)*.18});const g=s.hp/Math.max(1,s.maxHp)<.35;r.crack&&(r.crack.visible=g);const _=s.flash>.2?g?"brace":"hit":f>.2||s.cheer>.4?"fire":"idle",S=lt[s.id].blocks;Ps(r.face,_,Er(t,s.uid),Math.sin(t*.7+s.uid)*.35,g&&S);for(const m of r.flashMats)m.emissiveIntensity=.42+s.flash*1.6;this.syncAura(s.uid,s.lane,s.col,lt[s.id].auraSpeed>0,t)}for(const[s,r]of this.bots)n.has(s)||(this.burst(r.root.position.x,.5,r.root.position.z,"#ffe08a",12),this.popRing(r.root.position.x,r.root.position.z,"#ffe08a"),this.dying.push({root:r.root,life:.55,base:r.root.scale.x}),this.bots.delete(s),this.clearAura(s))}syncAura(e,t,n,s,r){let a=this.auraRings.get(e);if(!s){a&&(this.scene.remove(a),this.auraRings.delete(e));return}a||(a=new $e(new ll(1.15,1.42,32),new bn({color:"#ff5ad6",transparent:!0,opacity:.45,side:tn,blending:un,depthWrite:!1})),a.rotation.x=-Math.PI/2,this.auraRings.set(e,a),this.scene.add(a)),a.position.set(Pn(n),.08,yt(t)),a.scale.setScalar(1+Math.sin(r*4)*.04)}clearAura(e){const t=this.auraRings.get(e);t&&(this.scene.remove(t),this.auraRings.delete(e))}syncFusionMarks(e,t){const n=e.fusionFocus(),s=new Set;if(n)for(const r of e.compatibleUnits()){s.add(r.uid);let a=this.goldRings.get(r.uid);if(!a){a=new St;const o=new $e(new wi(.62,.045,8,28),new bn({color:"#ffd15a",transparent:!0,opacity:.95,blending:un,depthWrite:!1}));o.rotation.x=Math.PI/2,a.add(o),this.goldRings.set(r.uid,a),this.scene.add(a)}a.position.set(Pn(r.col),.1+Math.sin(t*6)*.04,yt(r.lane)),a.rotation.y=t*1.6,a.scale.setScalar(1+Math.sin(t*7)*.08),Math.sin(t*9+r.uid)>.7&&this.burst(Pn(r.col),.7,yt(r.lane),"#ffd15a",1)}for(const[r,a]of this.goldRings)s.has(r)||(this.scene.remove(a),this.goldRings.delete(r))}syncEnemies(e,t){const n=new Set;for(const s of e.enemies){n.add(s.uid);let r=this.foes.get(s.uid);r||(r=P_(s.id),Tr(r.root),this.foes.set(s.uid,r),this.scene.add(r.root));const a=s.slowT>0||s.freezeT>0,o=Math.abs(Math.sin(s.walk));r.root.position.set(Sn(s.x),o*(s.id==="boss"?.1:.06),yt(s.lane)),r.root.rotation.y=Math.PI,r.root.rotation.z=Math.sin(s.walk)*(s.id==="boss"?.04:.12),r.body.scale.set(1+o*.06,1-o*.08,1+o*.04),s.id==="boss"&&(r.body.position.y=o*.08),r.legs.forEach((u,f)=>{u.rotation.x=Math.sin(s.walk+f)*.7}),r.claws.forEach((u,f)=>{u.rotation.z=Math.sin(t*7+f)*.45}),r.wiggles.forEach((u,f)=>{u.rotation.z=Math.sin(t*9+s.uid+f)*.35});const l=!!(r.shield&&s.shield>0);r.shield&&(r.shield.visible=l,r.shield.scale.setScalar(l?1:.2));const c=s.hitFlash>.2?"hit":s.id==="spam"&&!l?"shock":"idle";Ps(r.face,c,Er(t,s.uid),Math.sin(t+s.uid)*.3,!1);for(const u of r.flashMats)u.emissiveIntensity=.4+s.hitFlash*1.7,u.emissive.set(s.hitFlash>.2?"#ffffff":a?"#9ad8ff":u.emissive)}for(const[s,r]of this.foes)n.has(s)||(this.burst(r.root.position.x,.5,r.root.position.z,"#ff6a78",12),this.popRing(r.root.position.x,r.root.position.z,"#ff8aa0"),this.dying.push({root:r.root,life:.6,base:r.root.scale.x}),this.foes.delete(s),this.hpNodes.get(s)?.remove(),this.hpNodes.delete(s))}syncDying(e){for(const t of this.dying){t.life-=e;const n=1-Math.max(0,t.life)/.6;t.root.rotation.z+=e*12,t.root.rotation.y+=e*9,t.root.position.y+=e*1.6;const s=t.life>.18?1+n*.35:Math.max(.05,t.life/.18);t.root.scale.setScalar(t.base*s)}this.dying=this.dying.filter(t=>t.life>0?!0:(this.scene.remove(t.root),!1))}syncOrbs(e,t){const n=new Set;for(const s of e.orbs){n.add(s.uid);let r=this.orbs.get(s.uid);r||(r=U_(),r.userData.orbUid=s.uid,this.orbs.set(s.uid,r),this.scene.add(r));const a=As(s.y);r.position.set(Sn(s.x),.15+Math.sin(t*4+s.bob)*.08,yt(a));const o=r.getObjectByName("gem");o&&(o.rotation.y=t*2)}for(const[s,r]of this.orbs)n.has(s)||(this.scene.remove(r),this.orbs.delete(s))}syncShots(e){for(;this.shots.length<e.projectiles.length;){const t=new $e(new Ti(.1,8,8),new bn({color:"#9aecff"})),n=new $e(new Ti(.08,6,6),new bn({color:"#7ad8ff",transparent:!0,opacity:.45,blending:un,depthWrite:!1}));this.shots.push(t),this.trails.push(n),this.scene.add(t,n)}this.shots.forEach((t,n)=>{const s=e.projectiles[n],r=this.trails[n];if(t.visible=!!s,r.visible=!!s,!s)return;const a=Sn(s.x),o=yt(s.lane);t.position.set(a,.48,o),r.position.set(a-Math.sign(s.vx)*.22,.46,o);const l=s.kind==="laser"?2.4:s.kind==="plasma"?1.7:1.1;t.scale.set(l,.75,.75),r.scale.set(l*1.6,.45,.45);const c=s.kind==="frost"?"#e8f4ff":s.kind==="glitch"?"#c8a0ff":s.kind==="laser"?"#d8ff7a":s.crit?"#fff4b0":"#9aecff";t.material.color.set(c),r.material.color.set(c)})}syncBolts(e){for(const t of this.bolts)this.scene.remove(t);this.bolts=[];for(const t of e.bolts){const n=t.points.map((c,u)=>{const f=As(c.y);return new N(Sn(c.x),.58+u%2*.16,yt(f))});if(n.length<2)continue;const s=[];for(let c=0;c<n.length-1;c++){s.push(n[c]);const u=n[c].clone().lerp(n[c+1],.5);u.y+=.18,u.z+=c%2===0?.12:-.12,s.push(u)}s.push(n[n.length-1]);const r=new Ot().setFromPoints(s),a=Math.min(1,t.life*6),o=new vc(r,new Uo({color:"#f0d0ff",transparent:!0,opacity:a,blending:un})),l=new vc(r.clone(),new Uo({color:"#7af7ff",transparent:!0,opacity:a*.55,blending:un}));this.bolts.push(o,l),this.scene.add(o,l),this.flashLight.position.set(n[0].x,1.2,n[0].z),this.flashLight.color.set("#e0b0ff"),this.flashLight.intensity=2.4}}syncSparks(e,t){for(const n of e.particles)n.life<n.maxLife-t*1.5||(n.kind==="ring"?this.popRing(Sn(n.x),yt(As(n.y)),n.color):this.burst(Sn(n.x),.4,yt(As(n.y)),n.color,1));for(let n=0;n<this.sparks.length;n++){if(this.sparkLife[n]<=0){this.sparks[n].visible=!1;continue}this.sparkLife[n]-=t,this.sparks[n].position.y+=t*.9,this.sparks[n].material.opacity=Math.max(0,this.sparkLife[n]*2),this.sparks[n].visible=!0}}syncRings(e){for(let t=0;t<this.rings.length;t++){if(this.ringLife[t]<=0){this.rings[t].visible=!1;continue}this.ringLife[t]-=e;const n=1-this.ringLife[t]/.45;this.rings[t].scale.setScalar(1+n*3.2),this.rings[t].material.opacity=Math.max(0,this.ringLife[t]*2),this.rings[t].visible=!0}}spawnFusion(e,t){const n=new St,s=new $e(new qn(.18,.42,2.4,12,1,!0),new bn({color:"#ffe08a",transparent:!0,opacity:.55,side:tn,blending:un,depthWrite:!1}));s.position.y=1.2;const r=new $e(new wi(.4,.04,8,24),new bn({color:"#7af7ff",transparent:!0,opacity:.9,blending:un,depthWrite:!1}));r.rotation.x=Math.PI/2,r.position.y=.1,n.add(s,r),n.position.set(e,0,t),this.scene.add(n),this.fusionFx.push({group:n,life:.7}),this.burst(e,.6,t,"#ffe08a",14),this.popRing(e,t,"#ffe08a"),this.flashLight.position.set(e,1.4,t),this.flashLight.color.set("#ffe08a"),this.flashLight.intensity=3.2}syncFusion(e){for(const t of this.fusionFx)t.life-=e,t.group.children[1].scale.setScalar(1+(.7-t.life)*3),t.group.children[0].scale.y=Math.max(.1,t.life/.7);this.fusionFx=this.fusionFx.filter(t=>t.life>0?!0:(this.scene.remove(t.group),!1))}burst(e,t,n,s,r=6){let a=0;for(let o=0;o<this.sparks.length&&a<r;o++){if(this.sparkLife[o]>0)continue;const l=this.sparks[o];l.position.set(e+(Math.random()-.5)*.35,t,n+(Math.random()-.5)*.35),l.material.color.set(s),l.material.opacity=1,l.scale.setScalar(.22+Math.random()*.22),this.sparkLife[o]=.35+Math.random()*.28,l.visible=!0,a++}}popRing(e,t,n){for(let s=0;s<this.rings.length;s++)if(!(this.ringLife[s]>0)){this.rings[s].position.set(e,.12,t),this.rings[s].material.color.set(n),this.rings[s].scale.setScalar(1),this.ringLife[s]=.45,this.rings[s].visible=!0;return}}syncLabels(e){const t=this.project(Qc(),1.8,0);if(this.coreLabel.style.transform=`translate(${t.x}px, ${t.y}px)`,this.coreLabel.textContent=e.coreLabel,this.coreLabel.dataset.tip=e.coreTip,e.hover&&e.hoverLabel){const a=this.project(Pn(e.hover.col),1.1,yt(e.hover.lane));this.hoverLabel.style.display="block",this.hoverLabel.style.transform=`translate(${a.x}px, ${a.y}px)`,this.hoverLabel.textContent=e.hoverLabel}else this.hoverLabel.style.display="none";const n=e.fusionFocus(),s=new Set;if(n)for(const a of e.compatibleUnits()){const o=bi(a.id,n);if(!o)continue;s.add(a.uid);let l=this.fuseBadges.get(a.uid);l||(l=document.createElement("div"),l.className="world-label fuse-badge",this.labels.append(l),this.fuseBadges.set(a.uid,l));const c=this.project(Pn(a.col),1.45,yt(a.lane));l.style.display="block",l.style.transform=`translate(${c.x}px, ${c.y}px)`,l.textContent=`✦ → ${Kt(o)}`}for(const[a,o]of this.fuseBadges)s.has(a)||(o.remove(),this.fuseBadges.delete(a));const r=new Set;for(const a of e.enemies){r.add(a.uid);let o=this.hpNodes.get(a.uid);o||(o=document.createElement("div"),o.className="hpbar",o.innerHTML="<i></i>",this.labels.append(o),this.hpNodes.set(a.uid,o));const l=this.project(Sn(a.x),a.id==="boss"?2.1:1.05,yt(a.lane));o.style.transform=`translate(${l.x}px, ${l.y}px)`;const c=o.querySelector("i");c.style.width=`${Math.max(0,a.hp/a.maxHp*100)}%`}for(const[a,o]of this.hpNodes)r.has(a)||(o.remove(),this.hpNodes.delete(a));for(;this.floaterNodes.length<e.floaters.length;){const a=document.createElement("div");a.className="floater",this.labels.append(a),this.floaterNodes.push({el:a,life:1})}this.floaterNodes.forEach((a,o)=>{const l=e.floaters[o];if(!l){a.el.style.display="none";return}const c=this.project(Sn(l.x),1.2+(.9-l.life)*.4,yt(As(l.y)));a.el.style.display="block",a.el.style.color=l.color,a.el.style.fontSize=`${Math.round(16*l.scale)}px`,a.el.textContent=l.text,a.el.style.transform=`translate(${c.x}px, ${c.y}px)`})}frameCamera(e){const n=this.width/Math.max(1,this.height)<1,s=!n&&this.height<520,r=n?64:s?42:40;this.camera.fov!==r&&(this.camera.fov=r,this.camera.updateProjectionMatrix());const a=e*.012,o=n?15.2:s?8:8.2,l=n?16.4:s?9.3:9.1;this.camera.position.set(Ut*.46+this.pan.x+this.sway.x*.35+(Math.random()-.5)*a,o+this.sway.y*.2+(Math.random()-.5)*a,l+this.pan.z);const c=n?.34:s?.4:.46;this.camera.lookAt(Ut*c+this.pan.x*.25,.2,this.pan.z*.2)}project(e,t,n){const s=new N(e,t,n).project(this.camera);return{x:(s.x*.5+.5)*this.width,y:(-s.y*.5+.5)*this.height}}}function Tr(i){i.traverse(e=>{const t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}function eu(i){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle=i?"#1c3d78":"#163264",t.fillRect(0,0,256,256),t.strokeStyle=i?"rgba(90, 220, 255, 0.55)":"rgba(255, 120, 220, 0.42)",t.lineWidth=3;for(let s=0;s<7;s++){const r=24+s*34;t.beginPath(),t.moveTo(8,r),t.lineTo(70,r),t.lineTo(92,r+18),t.lineTo(180,r+18),t.lineTo(210,r),t.lineTo(248,r),t.stroke()}t.fillStyle=i?"#7af0ff":"#ff8ae0";for(let s=0;s<10;s++)t.beginPath(),t.arc(28+s*47%210,36+s*29%190,4,0,Math.PI*2),t.fill();t.strokeStyle="rgba(255, 230, 140, 0.35)",t.lineWidth=8,t.strokeRect(10,10,236,236);const n=new ks(e);return n.colorSpace=Lt,n.anisotropy=4,n}function F_(){const i=document.createElement("canvas");i.width=64,i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,230,160,0.7)"),t.addColorStop(1,"rgba(255,180,80,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new ks(i);return n.colorSpace=Lt,n}function O_(){const i=document.createElement("canvas");i.width=16,i.height=256;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#2a1a58"),t.addColorStop(.45,"#161038"),t.addColorStop(1,"#0c1830"),e.fillStyle=t,e.fillRect(0,0,16,256);const n=new ks(i);return n.colorSpace=Lt,n}function tu(i,e,t){return Math.max(e,Math.min(t,i))}function As(i){let e=0,t=1/0;for(let n=0;n<5;n++){const s=Math.abs(Si(n)-i);s<t&&(t=s,e=n)}return e}const ph="bytebots-cyber-fusion-v1",nu={crystals:0,discovered:[],upgrades:{damage:0,coreHp:0,startEnergy:0,energySpeed:0,crit:0},lastChestAt:Date.now(),starterChestClaimed:!1,lang:"ru",muted:!1,bestWave:0,endlessUnlocked:!1,noAds:!1,permX2:!1,autoCollect:!1,adSkip:0,speedX2Unlocked:!1,runs:0,tutorialCompleted:!1};function B_(){try{const i=localStorage.getItem(ph);if(!i)return Bo();const e=JSON.parse(i);return gh(e)}catch{return Bo()}}function mh(i){localStorage.setItem(ph,JSON.stringify(i))}function Bo(){return{...nu,upgrades:{...nu.upgrades},discovered:[],lastChestAt:Date.now()}}function gh(i){const e=Bo(),t={...e.upgrades,...i.upgrades??{}};Object.keys(t).forEach(s=>{t[s]=Math.max(0,Math.floor(Number(t[s])||0))});const n=i.lang==="en"||i.lang==="tr"||i.lang==="ru"?i.lang:"ru";return{...e,...i,upgrades:t,lang:n,discovered:Array.isArray(i.discovered)?i.discovered:[],crystals:Math.max(0,Math.floor(Number(i.crystals)||0)),lastChestAt:Number(i.lastChestAt)||Date.now(),starterChestClaimed:!!i.starterChestClaimed,muted:!!i.muted,bestWave:Math.max(0,Math.floor(Number(i.bestWave)||0)),endlessUnlocked:!!i.endlessUnlocked,noAds:!!i.noAds,permX2:!!i.permX2,autoCollect:!!i.autoCollect,adSkip:Math.max(0,Math.floor(Number(i.adSkip)||0)),speedX2Unlocked:!!i.speedX2Unlocked,runs:Math.max(0,Math.floor(Number(i.runs)||0)),tutorialCompleted:!!i.tutorialCompleted}}const k_=480*60*1e3,z_=2e4;function dl(i,e=Date.now()){const t=i.starterChestClaimed?0:40,n=Math.min(k_,Math.max(0,e-i.lastChestAt)),s=Math.floor(n/z_);return t+s}const iu={noAds:"no_ads",starterPack:"starter_pack",permX2:"perm_x2",autoCollect:"auto_collect",adSkip:"ad_skip",crystalsSmall:"crystals_small",crystalsLarge:"crystals_large"};class H_{constructor(){ee(this,"mode","local");ee(this,"langHint");ee(this,"sdk",null);ee(this,"player",null);ee(this,"payments",null);ee(this,"leaderboards",null);ee(this,"pauseHandlers",[]);ee(this,"adUi",null);ee(this,"gameplay",!1)}setAdUi(e){this.adUi=e}onPlatformPause(e){this.pauseHandlers.push(e)}async init(){if(!window.YaGames){this.mode="local";return}try{this.sdk=await window.YaGames.init(),this.mode="yandex";const e=this.sdk.environment?.i18n?.lang;e==="ru"||e==="en"||e==="tr"?this.langHint=e:e?.startsWith("tr")?this.langHint="tr":e?.startsWith("en")?this.langHint="en":this.langHint="ru",this.sdk.on?.("game_api_pause",()=>this.emitPause(!0)),this.sdk.on?.("game_api_resume",()=>this.emitPause(!1));try{this.player=await this.sdk.getPlayer({scopes:!1})}catch{this.player=null}try{this.payments=await this.sdk.getPayments?.({signed:!1})??null}catch{this.payments=null}try{this.leaderboards=await this.sdk.getLeaderboards?.()??null}catch{this.leaderboards=null}try{await this.sdk.adv.showBannerAdv?.()}catch{}}catch{this.mode="local",this.sdk=null}}ready(){this.sdk?.features?.LoadingAPI?.ready()}gameplayStart(){this.gameplay||(this.gameplay=!0,this.sdk?.features?.GameplayAPI?.start())}gameplayStop(){this.gameplay&&(this.gameplay=!1,this.sdk?.features?.GameplayAPI?.stop())}async loadSave(){const e=B_();if(!this.player)return e;try{const t=await this.player.getData(["save"]);if(t.save&&typeof t.save=="object")return gh(t.save)}catch{}return e}async persist(e){if(mh(e),!!this.player)try{await this.player.setData({save:e},!0)}catch{}}async showRewarded(){return this.mode==="local"||!this.sdk?this.adUi?this.adUi.showRewardedMock():!1:new Promise(e=>{let t=!1;this.gameplayStop(),this.sdk.adv.showRewardedVideo({callbacks:{onRewarded:()=>{t=!0},onClose:()=>{this.gameplayStart(),e(t)},onError:()=>{this.gameplayStart(),e(!1)}}})})}async showInterstitial(){this.mode==="local"||!this.sdk||await new Promise(e=>{this.gameplayStop(),this.sdk.adv.showFullscreenAdv({callbacks:{onClose:()=>{this.gameplayStart(),e()},onError:()=>{this.gameplayStart(),e()}}})})}async purchase(e){if(this.mode==="local"||!this.payments)return!0;try{const t=await this.payments.purchase({id:iu[e]});return t.purchaseToken&&this.payments.consumePurchase&&e!=="noAds"&&e!=="permX2"&&e!=="autoCollect"&&await this.payments.consumePurchase(t.purchaseToken),!0}catch{return!1}}async restorePurchases(){if(!this.payments)return[];try{const e=await this.payments.getPurchases(),t=[];for(const[n,s]of Object.entries(iu))e.some(r=>r.productID===s)&&t.push(n);return t}catch{return[]}}async submitScore(e){if(this.leaderboards)try{await this.leaderboards.setScore("bytebots",Math.max(0,Math.floor(e)))}catch{}}emitPause(e){for(const t of this.pauseHandlers)t(e)}}const it=new H_,Gt=new Oh;let pe,$,oi,Kn,qe=!0,Ga=0,su=performance.now(),sn=null,wr="",_h=!1,ci=!1,ko=!1,Va=!1,Hs=!1,en=null;const G_=document.querySelector("#app");async function V_(){await it.init(),pe=await it.loadSave(),it.mode==="yandex"&&it.langHint&&pe.runs===0?pe.lang=it.langHint:localStorage.getItem("bytebots-lang-set")||(pe.lang="ru"),pu(pe.lang),Gt.setMuted(pe.muted);const i=await it.restorePurchases();for(const e of i)Mh(e,!1);$=new jh(pe,Gt,{onHud:()=>{qe=!0},onDiscover:e=>rv(e),onWaveClear:(e,t)=>{pe.crystals+=t,Nt(),qe=!0},onVictory:e=>{pe.bestWave=Math.max(pe.bestWave,10),pe.endlessUnlocked=!0,it.submitScore(pe.bestWave*1e3+pe.crystals),Nt(),qe=!0},onDefeat:()=>{pe.bestWave=Math.max(pe.bestWave,Math.max(0,$.wave-1)),it.submitScore(pe.bestWave*1e3+pe.crystals),Nt(),qe=!0},onPerk:()=>{qe=!0}}),$.previewFirst=di(),Hs=!di(),W_(),X_(),Ch(),it.setAdUi({showRewardedMock:nv,showShopMock:()=>Jr("shop")}),it.onPlatformPause(e=>zo(e)),it.ready(),requestAnimationFrame(xh)}function W_(){G_.innerHTML=`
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
  `,oi=document.querySelector("#game"),Kn=new N_(oi,document.querySelector("#labels")),Zr(),Ai(),wh(document.body),Bs(!0)}function X_(){window.addEventListener("resize",()=>{Zr(),Bs()}),window.addEventListener("orientationchange",()=>{window.setTimeout(()=>{Zr(),Bs()},80)});const i=()=>Gt.unlock();window.addEventListener("pointerdown",i,{once:!0}),document.addEventListener("fullscreenchange",()=>{qe=!0,document.fullscreenElement&&(document.documentElement.classList.add("immersive"),document.body.classList.add("immersive"))}),oi.addEventListener("pointermove",e=>{const t=oi.getBoundingClientRect();Kn.setPointer((e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5);const n=Kn.pick(e.clientX,e.clientY),s=$.hover;if($.setHoverTile(n.tile),(s?.lane!==n.tile?.lane||s?.col!==n.tile?.col)&&(qe=!0),n.orb!=null&&$.collectOrbUid(n.orb),en&&en.id===e.pointerId){const r=e.clientX-en.x,a=e.clientY-en.y;Math.hypot(r,a)>12&&(en.moved=!0),en.moved&&!$.selected&&!$.dragId&&(en.panning=!0,Kn.nudgePan(e.movementX||r,e.movementY||a),en.x=e.clientX,en.y=e.clientY)}e.pointerType!=="touch"&&n.unit!=null&&!$.selected?Th(e.clientX,e.clientY,n.unit):n.tile||fl()}),oi.addEventListener("pointerdown",e=>{oi.setPointerCapture(e.pointerId),en={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,panning:!1};const t=Kn.pick(e.clientX,e.clientY);$.setHoverTile(t.tile),t.orb!=null&&$.collectOrbUid(t.orb)}),oi.addEventListener("pointerup",e=>q_(e)),oi.addEventListener("pointercancel",()=>{en=null,$.pointerUp()}),document.addEventListener("visibilitychange",()=>{const e=document.hidden;Gt.setHidden(e||!document.hasFocus()),e&&zo(!0)}),window.addEventListener("blur",()=>{Gt.setHidden(!0),zo(!0)}),window.addEventListener("focus",()=>{document.hidden||Gt.setHidden(!1)}),window.addEventListener("pointerup",()=>{$.dragId&&($.pointerUp(),qe=!0)})}function q_(i){const e=Kn.pick(i.clientX,i.clientY);$.setHoverTile(e.tile);const t=en;if(en=null,t?.panning){$.pointerUp(),qe=!0;return}e.orb!=null?$.collectOrbUid(e.orb):$.selected||$.dragId?(e.tile&&$.tapHovered(),$.pointerUp()):e.unit!=null?($.inspect(e.unit),Th(i.clientX,i.clientY,e.unit)):($.inspect(null),fl()),qe=!0}function zo(i){$.screen==="play"&&($.paused=i||$.paused,i&&it.gameplayStop(),qe=!0)}function Zr(){const i=document.querySelector("#stage"),e=di(),t=Math.min(e?1.5:1.75,window.devicePixelRatio||1),n=i.getBoundingClientRect();Kn.resize(Math.max(1,n.width),Math.max(1,n.height),t),Kn.resetPan(),$.previewFirst=di()}function di(){const i=window.matchMedia("(pointer: coarse)").matches,e=/Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry/i.test(navigator.userAgent);return i||e}function vh(){return window.innerHeight>window.innerWidth}function Os(){return di()&&vh()&&!_h}function Bs(i=!1){const e=Os(),t=document.querySelector("#rotate");if(t){if(e){Va=!0,t.classList.remove("hidden","leaving"),t.innerHTML=`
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
        <h2>${H("rotateTitle")}</h2>
        <p>${H("rotateHint")}</p>
        <button class="textbtn vertical-play" id="playVertical">${H("playVertical")}</button>
      </div>
    `,t.querySelector("#playVertical")?.addEventListener("click",()=>{Gt.unlock(),_h=!0,Bs(),$.screen==="menu"?Ii(!1):ci&&$.screen==="play"&&($.paused=!1,ci=!1,it.gameplayStart()),qe=!0}),$.screen==="play"&&!$.paused&&($.paused=!0,ci=!0,it.gameplayStop()),qe=!0;return}if(Va?(t.classList.add("leaving"),window.setTimeout(()=>{Os()||t.classList.add("hidden")},360),Va=!1):i||t.classList.add("hidden"),!!di()&&(!i&&!vh()&&Ch(),!!Hs)){if($.screen==="menu"&&!ko&&!sn){ko=!0,Ii(!1);return}ci&&$.screen==="play"&&!sn&&($.paused=!1,ci=!1,it.gameplayStart(),qe=!0)}}}function xh(i){const e=Math.min(.05,(i-su)/1e3);su=i,$.syncSave(pe),$.update(e),Kn.render($,e),$_(),requestAnimationFrame(xh)}function $_(){const i=document.querySelector("#menu"),e=document.querySelector("#hud"),t=document.querySelector("#overlay"),n=document.querySelector("#toast"),s=$.screen==="play"||$.screen==="perk"||$.screen==="victory"||$.screen==="defeat";i.classList.toggle("hidden",s||sn!==null),e.classList.toggle("hidden",!s),qe&&s&&yh(),!Os()&&($.screen==="perk"||$.screen==="victory"||$.screen==="defeat"||$.paused&&!ci||sn)?(t.classList.remove("hidden"),(qe||t.childElementCount===0)&&Ri()):sn||(t.classList.add("hidden"),t.innerHTML="");const a=!t.classList.contains("hidden");$.messageT>0&&!a?(n.classList.remove("hidden"),n.textContent=$.message):n.classList.add("hidden"),ov(),!pe.tutorialCompleted&&!$.tutorial&&$.wave>=2&&$.screen!=="menu"&&(pe.tutorialCompleted=!0,Nt());const o=document.querySelector("#energyVal");o&&(o.textContent=String(Math.floor($.energy))),qe=!1}function Ai(){const i=document.querySelector("#menu"),e=dl(pe);i.innerHTML=`
    <div class="panel">
      <h1>${H("title")}: ${H("subtitle")}</h1>
      <p>${H("tagline")}</p>
      <p>${it.mode==="yandex"?H("sdkMode"):H("mockMode")} · ${H("crystals")}: ${pe.crystals}</p>
      ${Ah()?`<p class="ios-tip">${H("iosHomeTip")}</p>`:""}
      <div class="row">
        <button class="menubtn primary" data-act="play">${H("play")}</button>
        <button class="menubtn" data-act="endless" ${pe.endlessUnlocked?"":"disabled"}>${pe.endlessUnlocked?H("endless"):H("endlessLocked")}</button>
        <button class="menubtn" data-act="almanac">${H("almanac")}</button>
        <button class="menubtn" data-act="upgrades">${H("upgrades")}</button>
        <button class="menubtn" data-act="shop">${H("shop")}</button>
        <button class="menubtn" data-act="chest">${H("chest")}${e>0?` (${e})`:""}</button>
        <button class="menubtn" data-act="settings">${H("settings")}</button>
      </div>
    </div>
  `,i.querySelectorAll("button").forEach(t=>{t.addEventListener("click",()=>Y_(t.getAttribute("data-act")||""))})}function Y_(i){Gt.unlock(),Gt.click(),i==="play"?Ii(!1):i==="endless"&&pe.endlessUnlocked?Ii(!0):Jr(i)}function Ii(i,e=!1){sn=null,ko=!0,pe.runs+=1,Nt();const t=!i&&(e||!pe.tutorialCompleted);$.startRun(i,t),Os()?($.paused=!0,ci=!0):it.gameplayStart(),qe=!0,yh()}function yh(){const i=document.querySelector("#hud"),e=$.endless?Math.max(10,$.wave):10,t=Math.min(100,$.wave/e*100);i.innerHTML=`
    <div class="topbar">
      <div class="logo"><b>ByteBots</b><span>CYBER FUSION</span></div>
      <div class="stat" data-tip="${H("tipEnergy")}">⚡ <span id="energyVal">${Math.floor($.energy)}</span><small>${H("energy")}</small></div>
      <div class="stat" data-tip="${H("tipCrystals")}">💎 <span>${pe.crystals}</span></div>
      <div class="wavebox" data-tip="${H("tipWave")}">
        <div class="label"><span>${H("wave")}</span><span>${$.wave}/${$.endless?"∞":"10"}</span></div>
        <div class="bar"><i style="width:${t}%"></i></div>
      </div>
      <button class="iconbtn" data-act="speed" data-tip="${H("tipSpeed")}">${$.speed>1?"×2":"×1"}</button>
      <button class="iconbtn" data-act="mute" data-tip="${H("tipMute")}">${pe.muted?"🔇":"🔊"}</button>
      <button class="iconbtn" data-act="help" data-tip="${H("tipHelp")}">?</button>
      <button class="iconbtn" data-act="pause" data-tip="${H("tipPause")}">❚❚</button>
      ${di()&&!document.fullscreenElement?`<button class="iconbtn fsbtn" data-act="fullscreen" data-tip="${H("tipFullscreen")}">⛶</button>`:""}
    </div>
    <div class="cards" id="cards"></div>
    <div class="bottombar">
      <button class="textbtn" data-act="almanac" data-tip="${H("tipAlmanac")}" ${$.almanacUnlocked()?"":"disabled"}>${H("almanac")}</button>
      <button class="textbtn" data-act="upgrades" data-tip="${H("tipUpgrades")}">${H("upgrades")}</button>
      <button class="textbtn" data-act="shop" data-tip="${H("tipShop")}">${H("shop")}</button>
      <button class="textbtn" data-act="chest" data-tip="${H("tipChest")}">${H("chest")}</button>
      <div class="hint">${H("tutorial")}</div>
    </div>
  `;const n=i.querySelector("#cards");for(const a of Ei){const o=lt[a],l=!$.unitUnlocked(a),c=document.createElement("button");c.className=`card${$.selected===a?" active":""}${l?" locked":""}${$.guideStep===1&&a==="energy"?" pulse":""}${$.guideStep===2&&a==="pulse"?" pulse":""}${$.guideStep===4&&a==="pulse"?" pulse":""}`,c.disabled=l||$.energy<o.cost&&$.selected!==a,c.dataset.tip=bh(a);const u=ou[a],f=l?`<em class="lock">${H(u>=4?"lockWave4":u>=3?"lockWave3":"lockWave2")}</em>`:"";c.innerHTML=`<canvas width="64" height="64"></canvas><div class="meta"><b>${Kt(a)}</b><span>⚡ ${o.cost}</span><i class="role">${Eh(o.role)}</i>${f}</div>`;const h=c.querySelector("canvas");mu(h,a),c.addEventListener("pointerenter",()=>{$.cardHover=a}),c.addEventListener("pointerleave",()=>{$.cardHover===a&&($.cardHover=null)}),c.addEventListener("pointerdown",g=>{g.preventDefault(),$.selected===a?$.select(a):$.beginDrag(a),qe=!0}),n.appendChild(c)}const s=document.createElement("button");s.className=`card recycle${$.selected==="recycle"?" active":""}`,s.dataset.tip=H("tipRecycle"),s.innerHTML=`<div class="meta"><b>${H("recycle")}</b><span>♻</span></div>`,s.title=H("recycleHint"),s.addEventListener("pointerdown",a=>{a.preventDefault(),$.select("recycle"),qe=!0}),n.appendChild(s);const r=av();r&&i.insertAdjacentHTML("beforeend",r),i.querySelector("[data-fuse]")?.addEventListener("click",()=>{$.confirmFuse(),qe=!0}),i.querySelectorAll("[data-partner]").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.partner;o&&$.select(o),qe=!0})}),i.querySelectorAll("[data-act]").forEach(a=>{a.addEventListener("click",()=>K_(a.getAttribute("data-act")||""))}),wh(i)}function K_(i){Gt.click(),i==="mute"?(pe.muted=!pe.muted,Gt.setMuted(pe.muted),Nt(),qe=!0):i==="help"?Jr("help"):i==="pause"?($.paused=!$.paused,$.paused?it.gameplayStop():it.gameplayStart(),qe=!0):i==="fullscreen"?(document.fullscreenElement?document.exitFullscreen?.():Rh(),qe=!0):i==="speed"?Z_():Jr(i)}async function Z_(){if($.speed>1){$.speed=1,qe=!0;return}if(pe.permX2||pe.speedX2Unlocked||it.mode==="local"){pe.speedX2Unlocked=!0,$.speed=2,Nt(),qe=!0;return}await ra()&&(pe.speedX2Unlocked=!0,$.speed=2,Nt()),qe=!0}function Ri(){const i=document.querySelector("#overlay");if(sn){i.innerHTML=J_(sn),j_(i);return}if($.paused&&$.screen==="play"){i.innerHTML=`<div class="panel"><h2>${H("pause")}</h2><div class="row"><button class="menubtn primary" data-act="resume">${H("resume")}</button><button class="menubtn" data-act="menu">${H("toMenu")}</button></div></div>`,i.querySelector("[data-act=resume]")?.addEventListener("click",()=>{$.paused=!1,it.gameplayStart(),qe=!0}),i.querySelector("[data-act=menu]")?.addEventListener("click",ru);return}if($.screen==="perk"){i.innerHTML=`
      <div class="perkbar">
        <h2>${H("perkTitle")}</h2>
        <p>${H("perkHint")}</p>
        <div class="perks">
          ${$.perkOffer.map(e=>`<button class="perk" data-perk="${e}" data-tip="${H(`perkDesc.${e}`)}"><b>${H(`perk.${e}`)}</b><span>${H(`perkDesc.${e}`)}</span></button>`).join("")}
        </div>
        <div class="row" style="margin-top:12px">
          <button class="menubtn" data-act="reroll">${H("reroll")}</button>
          <button class="menubtn" data-act="takeall">${it.mode==="local"?H("takeAll"):H("takeAllAd")}</button>
        </div>
      </div>
    `,i.querySelectorAll("[data-perk]").forEach(e=>{e.addEventListener("click",()=>{$.takePerks([e.getAttribute("data-perk")]),qe=!0})}),i.querySelector("[data-act=reroll]")?.addEventListener("click",()=>void ev()),i.querySelector("[data-act=takeall]")?.addEventListener("click",()=>void tv());return}if($.screen==="victory"||$.screen==="defeat"){const e=$.screen==="victory";i.innerHTML=`
      <div class="panel">
        <h2>${H(e?"victory":"defeat")}</h2>
        <p>${H(e?"victoryText":"defeatText")}</p>
        <p>${H("crystalsGain")}: ${$.crystalsEarned}</p>
        <div class="row">
          ${e?`<button class="menubtn primary" data-act="endless">${H("continueEndless")}</button>`:""}
          <button class="menubtn" data-act="retry">${H("retry")}</button>
          <button class="menubtn" data-act="menu">${H("toMenu")}</button>
        </div>
      </div>
    `,i.querySelector("[data-act=endless]")?.addEventListener("click",()=>Ii(!0)),i.querySelector("[data-act=retry]")?.addEventListener("click",()=>Ii($.endless)),i.querySelector("[data-act=menu]")?.addEventListener("click",ru)}}function J_(i){if(i==="almanac")return`<div class="modal"><h2>${H("almanacTitle")}</h2><p>${H("almanacHint")}</p><div class="grid2">${lu.map(Q_).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${H("close")}</button></div></div>`;if(i==="upgrades"){const e=["damage","coreHp","startEnergy","energySpeed","crit"];return`<div class="modal"><h2>${H("upgradesTitle")}</h2><p>${H("upgradesHint")}</p><div class="grid2">${e.map(t=>{const n=pe.upgrades[t],s=hu[t],r=du(t,n);return`<div class="entry"><b>${Zh(t)}</b><small>Lv ${n}/${s}</small><div class="row"><button class="menubtn" data-up="${t}" ${n>=s||pe.crystals<r?"disabled":""}>${n>=s?H("maxed"):`${H("buy")} · ${r}💎`}</button></div></div>`}).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${H("close")}</button></div></div>`}if(i==="shop")return`<div class="modal"><h2>${H("shopTitle")}</h2><p>${H("shopHint")}</p><div class="grid2">${Xh.map(e=>{const t=e.id==="noAds"&&pe.noAds||e.id==="permX2"&&pe.permX2||e.id==="autoCollect"&&pe.autoCollect;return`<div class="entry"><b>${Jh(e.id)}</b><small>${H(`shopDesc.${e.id}`)}</small><div class="row"><button class="menubtn" data-shop="${e.id}" ${t?"disabled":""}>${t?H("owned"):`${e.yans} Yan`}</button></div></div>`}).join("")}</div><div class="row modal-actions"><button class="menubtn" data-close>${H("close")}</button></div></div>`;if(i==="chest"){const e=dl(pe);return`<div class="modal"><h2>${H("chestTitle")}</h2><p>${H("chestHint")}</p><p>${e>0?`${H("chestReady")}: ${e}💎`:H("chestEmpty")}</p>${pe.starterChestClaimed?"":`<p>${H("starterChest")}</p>`}<div class="row"><button class="menubtn primary" data-act="claim" ${e<=0?"disabled":""}>${H("claim")}</button><button class="menubtn" data-act="claim2" ${e<=0?"disabled":""}>${H("claimX2")}</button><button class="menubtn" data-close>${H("close")}</button></div></div>`}return i==="help"?`<div class="modal help"><h2>${H("helpTitle")}</h2><p>${H("helpBody")}</p><p>${H("helpControls")}</p><div class="help-grid"><div>⚡ ${H("energy")}</div><div>${H("coreHud")}</div><div>${H("fusionReady")}</div><div>${H("recycle")}</div></div><div class="row modal-actions"><button class="menubtn primary" data-act="replay">${H("replayTutorial")}</button><button class="menubtn" data-close>${H("close")}</button></div></div>`:`<div class="modal"><h2>${H("settings")}</h2><div class="row">
    <button class="menubtn" data-lang="ru">RU</button>
    <button class="menubtn" data-lang="en">EN</button>
    <button class="menubtn" data-lang="tr">TR</button>
    <button class="menubtn" data-act="mute">${pe.muted?H("muted"):H("unmuted")}</button>
    <button class="menubtn" data-act="replay">${H("replayTutorial")}</button>
    <button class="menubtn" data-close>${H("close")}</button>
  </div></div>`}function Q_(i){const e=pe.discovered.includes(i),t=lt[i],n=t.parents?`${Kt(t.parents[0])} + ${Kt(t.parents[1])}`:"";return e?`<div class="entry"><b>${Kt(i)}</b><small>${H("recipe")}: ${n}</small><small>${Qr(i)}</small><div class="recipe-icons"><canvas data-unit="${t.parents?.[0]??""}" width="40" height="40"></canvas><span>+</span><canvas data-unit="${t.parents?.[1]??""}" width="40" height="40"></canvas><span>→</span><canvas data-unit="${i}" width="40" height="40"></canvas></div></div>`:`<div class="entry locked"><b>???</b><small>${H("locked")}</small></div>`}function j_(i){i.querySelectorAll("canvas[data-unit]").forEach(e=>{const t=e.dataset.unit;t&&mu(e,t)}),i.querySelector("[data-close]")?.addEventListener("click",()=>{sn=null,$.screen==="play"&&($.paused=!1,it.gameplayStart()),qe=!0,$.screen==="menu"&&Ai()}),i.querySelectorAll("[data-lang]").forEach(e=>{e.addEventListener("click",()=>{pe.lang=e.getAttribute("data-lang"),localStorage.setItem("bytebots-lang-set","1"),pu(pe.lang),Nt(),qe=!0,Ai(),Ri()})}),i.querySelector("[data-act=replay]")?.addEventListener("click",()=>{sn=null,Ii(!1,!0)}),i.querySelector("[data-act=mute]")?.addEventListener("click",()=>{pe.muted=!pe.muted,Gt.setMuted(pe.muted),Nt(),Ri()}),i.querySelectorAll("[data-up]").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-up"),n=du(t,pe.upgrades[t]);pe.upgrades[t]>=hu[t]||pe.crystals<n||(pe.crystals-=n,pe.upgrades[t]+=1,Nt(),Gt.click(),Ri(),Ai())})}),i.querySelectorAll("[data-shop]").forEach(e=>{e.addEventListener("click",()=>void iv(e.getAttribute("data-shop")))}),i.querySelector("[data-act=claim]")?.addEventListener("click",()=>Sh(1)),i.querySelector("[data-act=claim2]")?.addEventListener("click",()=>void sv())}function Jr(i){sn=i,$.screen==="play"&&($.paused=!0,it.gameplayStop()),qe=!0,document.querySelector("#overlay").classList.remove("hidden"),Ri()}function ru(){$.screen="menu",$.paused=!1,ci=!1,sn=null,it.gameplayStop(),qe=!0,Ai(),pe.noAds||it.showInterstitial()}async function ev(){await ra()&&$.rerollPerks(),qe=!0}async function tv(){it.mode!=="local"&&!await ra()||($.takePerks([...$.perkOffer]),qe=!0)}async function ra(){return pe.adSkip>0?(pe.adSkip-=1,Nt(),!0):it.showRewarded()}function nv(){return new Promise(i=>{const e=document.querySelector("#overlay");e.classList.remove("hidden");let t=1.5;e.innerHTML=`<div class="modal adbox"><h2>${H("adTitle")}</h2><p>${H("adWait")} <b id="adLeft">1.5</b>s</p><button class="menubtn" data-skip ${pe.adSkip>0?"":"disabled"}>${H("adSkip")}</button></div>`;const n=e.querySelector("#adLeft"),s=window.setInterval(()=>{t-=.1,n.textContent=Math.max(0,t).toFixed(1),t<=0&&(window.clearInterval(s),i(!0),qe=!0)},100);e.querySelector("[data-skip]")?.addEventListener("click",()=>{pe.adSkip<=0||(pe.adSkip-=1,Nt(),window.clearInterval(s),i(!0),qe=!0)})})}async function iv(i){await it.purchase(i)&&(Mh(i,!0),Nt(),Gt.pickup(),Ri(),Ai())}function Mh(i,e){i==="noAds"&&(pe.noAds=!0),i==="permX2"&&(pe.permX2=!0,pe.speedX2Unlocked=!0),i==="autoCollect"&&(pe.autoCollect=!0),e&&(i==="starterPack"&&(pe.crystals+=80,pe.adSkip+=1),i==="adSkip"&&(pe.adSkip+=3),i==="crystalsSmall"&&(pe.crystals+=120),i==="crystalsLarge"&&(pe.crystals+=450))}function Sh(i){const e=dl(pe);e<=0||(pe.crystals+=e*i,pe.starterChestClaimed=!0,pe.lastChestAt=Date.now(),Nt(),Gt.pickup(),Ri(),Ai())}async function sv(){await ra()&&Sh(2)}function rv(i){pe.discovered.includes(i)||(pe.discovered.push(i),Nt())}function Nt(){mh(pe),it.persist(pe)}function bh(i){const e=lt[i],t=e.parents?H("roleHybrid"):Eh(e.role);return`${Kt(i)}. ${t} HP ${e.hp}. ${Qr(i)}. ${H("fusionHint")}`}function Eh(i){return H(i==="eco"?"roleEco":i==="ranged"?"roleRanged":i==="melee"?"roleMelee":i==="tank"?"roleTank":i==="control"?"roleControl":i==="support"?"roleSupport":"roleHybrid")}function Qr(i){const e=lt[i],t=[];return e.genAmount&&t.push(H("bonusGen").replace("{n}",String(e.genAmount))),e.crystal&&t.push(H("bonusCrystal")),e.pierce?t.push(H("bonusPierce")):e.damage&&t.push(H("bonusShot").replace("{n}",String(e.damage))),e.melee&&e.aoe?t.push(H("bonusSaw")):e.melee&&t.push(H("bonusMelee")),(e.blocks||e.reflect)&&t.push(H("bonusShield")),e.slow&&t.push(H("bonusFrost")),e.chain&&t.push(H("bonusTesla")),e.auraSpeed&&t.push(H("bonusAura")),e.parents&&t.unshift(`${H("hp")} ${e.hp}`),t.slice(0,3).join(" · ")||`${H("hp")} ${e.hp}`}function av(){const i=$.fusionFocus(),e=$.hover?$.units.find(o=>o.lane===$.hover.lane&&o.col===$.hover.col):void 0,t=$.pendingFuse?$.units.find(o=>o.lane===$.pendingFuse.lane&&o.col===$.pendingFuse.col):void 0,n=t??e;if(i&&n&&au(n.id)){const o=bi(n.id,i);if(o)return`<div class="fuse-card"><small>${H("fusePreview")}</small><b>${Kt(n.id)} + ${Kt(i)} → ${Kt(o)}</b><span>${Qr(o)}</span>${t?`<button class="menubtn primary" data-fuse>${H("fuseConfirm")}</button>`:""}</div>`}const s=$.inspectUid!=null?$.units.find(o=>o.uid===$.inspectUid):void 0;if(!s||!au(s.id))return"";const a=$.fusionRecipes(s.id).map(o=>`<button class="recipe" data-partner="${o.partner}"><b>${Kt(o.partner)} → ${Kt(o.hybrid)}</b><small>${Qr(o.hybrid)}</small></button>`).join("");return`<div class="fuse-strip"><b>${Kt(s.id)}</b><span>${H("fuseWith")}</span>${a}</div>`}function au(i){return Ei.includes(i)}function Th(i,e,t){const n=$.units.find(s=>s.uid===t);n&&Ho(bh(n.id),i,e)}function Ho(i,e,t){const n=document.querySelector("#tooltip");if(!n)return;n.textContent=i,n.classList.remove("hidden");const s=document.querySelector("#stage").getBoundingClientRect();n.style.left=`${Math.min(s.width-240,Math.max(8,e-s.left+12))}px`,n.style.top=`${Math.min(s.height-80,Math.max(8,t-s.top+12))}px`}function fl(){document.querySelector("#tooltip")?.classList.add("hidden")}function wh(i){i.querySelectorAll("[data-tip]").forEach(e=>{e.addEventListener("pointerenter",t=>{t.pointerType!=="touch"&&Ho(e.dataset.tip||"",t.clientX,t.clientY)}),e.addEventListener("pointerleave",()=>fl()),e.addEventListener("pointerdown",t=>{t.pointerType==="touch"&&(window.clearTimeout(Ga),Ga=window.setTimeout(()=>Ho(e.dataset.tip||"",t.clientX,t.clientY),420))}),e.addEventListener("pointerup",()=>window.clearTimeout(Ga))})}let Ar=!1;function Ah(){return/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?!(navigator.standalone===!0||window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches):!1}function Rh(){const i=document.documentElement;try{const e=i.requestFullscreen?i.requestFullscreen({navigationUI:"hide"}):i.webkitRequestFullscreen?.()??i.webkitRequestFullScreen?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}try{const e=screen.orientation?.lock?.("landscape");e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}window.scrollTo(0,1),document.documentElement.classList.add("immersive"),document.body.classList.add("immersive"),Zr()}async function Ch(){if(!di()||Ar)return;if(document.fullscreenElement){Go();return}if(Hs){try{await document.documentElement.requestFullscreen?.({navigationUI:"hide"})}catch{}try{await screen.orientation?.lock?.("landscape")}catch{}return}Ar=!0;const i=document.documentElement;if(!i.requestFullscreen){Ar=!1,Wa();return}try{await i.requestFullscreen({navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}window.scrollTo(0,1),document.documentElement.classList.add("immersive"),document.fullscreenElement?Go():Wa()}catch{Wa()}finally{Ar=!1}}function Wa(){if(Hs)return;const i=document.querySelector("#launch");if(!i||(i.classList.remove("hidden"),i.dataset.bound==="1"))return;i.dataset.bound="1",i.innerHTML=`
    <div class="launch-card">
      <p class="launch-kicker">ByteBots</p>
      <h2>${H("title")}</h2>
      <p>${H("launchHint")}</p>
      <div class="launch-play" id="launchPlay">${H("playLaunch")}</div>
      <p class="launch-tap">${H("launchTap")}</p>
      ${Ah()?`<p class="ios-tip">${H("iosHomeTip")}</p>`:""}
    </div>
  `;const e=t=>{t.preventDefault(),Rh(),Gt.unlock(),Go()};i.addEventListener("pointerdown",e)}function Go(){Hs=!0,document.querySelector("#launch")?.classList.add("hidden"),Bs(),qe=!0}function ov(){const i=document.querySelector("#guide"),e=document.querySelector("#tip");if(!i||!e)return;const t=$.guideStep===1?"guide1":$.guideStep===2?"guide2":$.guideStep===3?"guide3":$.guideStep===4?"guide4":"",n=$.screen==="play"&&t&&!sn&&!Os()?`${pe.lang}:${t}`:"";n&&n!==wr?(wr=n,i.classList.remove("hidden"),i.innerHTML=`<p>${H(t)}</p><button class="menubtn" id="skipGuide">${H("skipTutorial")}</button>`,i.querySelector("#skipGuide")?.addEventListener("click",()=>{$.skipTutorial(),pe.tutorialCompleted=!0,Nt(),wr="",qe=!0})):n||(wr="",i.classList.add("hidden")),$.tip&&$.screen==="play"&&!t?(e.classList.remove("hidden"),e.textContent=$.tip):e.classList.add("hidden")}V_();
