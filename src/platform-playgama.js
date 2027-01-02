const SAVE_KEY = "bytebots-cyber-fusion-v1";
const PRODUCT_IDS = {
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
};
const INTERNAL_IDS = Object.fromEntries(
  Object.entries(PRODUCT_IDS).map(([internal, product]) => [product, internal]),
);

function bridge() {
  return window.bridge;
}

function waitForState(subscribe, doneStates) {
  return new Promise((resolve) => {
    let finished = false;
    const finish = (value) => {
      if (finished) return;
      finished = true;
      resolve(value);
    };
    const timer = window.setTimeout(() => finish(false), 120000);
    subscribe((state) => {
      if (!doneStates.includes(state)) return;
      window.clearTimeout(timer);
      finish(state);
    });
  });
}

export class PlaygamaPlatform {
  constructor() {
    this.mode = "playgama";
    this.langHint = "en";
    this.platformPaused = false;
    this.sdk = null;
    this.pauseHandlers = [];
    this.adUi = null;
    this.gameplay = false;
    this.readySent = false;
    this.adBusy = false;
    this.adHandler = null;
    this.grant = null;
    this.catalog = new Map();
    this.purchaseChain = Promise.resolve();
    this.saveChain = Promise.resolve(true);
    this.latest = null;
    this.dirty = false;
    this.saveTimer = 0;
    this.usesCatalog = true;
    this.usesCloudBoards = false;
    this.usesPlatformAuth = false;
    this.usesBanner = false;
    this.paymentsOn = false;
    this.rewardedOn = false;
    this.rewardedAvailable = false;
  }

  setAdUi(handler) {
    this.adUi = handler;
  }

  onPlatformPause(handler) {
    this.pauseHandlers.push(handler);
    if (this.platformPaused) handler(true);
  }

  onAd(handler) {
    this.adHandler = handler;
  }

  setPurchaseGrant(handler) {
    this.grant = handler;
  }

  emitPause(paused) {
    this.platformPaused = paused;
    window.clearTimeout(this.pauseWatch);
    if (paused) {
      this.pauseWatch = window.setTimeout(() => this.resumeFromHost(), 20000);
    }
    for (const handler of this.pauseHandlers) handler(paused);
  }

  onAdState(state) {
    if (state === "opened" || state === "loading") {
      this.adOpen = state === "opened";
      if (state === "opened") this.emitPause(true);
      return;
    }
    if (state === "closed" || state === "failed" || state === "rewarded") {
      this.adOpen = false;
      this.emitPause(false);
      this.adHandler?.(false);
    }
  }

  resumeFromHost() {
    if (document.hidden) return;
    const adState = this.sdk?.advertisement?.interstitialState;
    const rewardedState = this.sdk?.advertisement?.rewardedState;
    if (adState === "opened" || rewardedState === "opened") return;
    this.adOpen = false;
    if (this.platformPaused) this.emitPause(false);
    this.adHandler?.(false);
  }

  async init() {
    const sdk = bridge();
    if (!sdk) return;
    if (!sdk.isInitialized) {
      await Promise.race([
        sdk.initialize(),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error("bridge init timeout")), 12000)),
      ]).catch(() => {});
    }
    if (!sdk.isInitialized) return;
    this.sdk = sdk;
    try {
      sdk.setGameLoadingProgress?.(10);
    } catch {}
    const lang = String(sdk.platform?.language || "en")
      .toLowerCase()
      .split(/[-_]/)[0];
    this.langHint = lang === "ru" || lang === "en" || lang === "tr" ? lang : "en";
    this.paymentsOn = !!sdk.payments?.isSupported;
    this.rewardedOn = !!sdk.advertisement?.isRewardedSupported;
    this.rewardedAvailable = this.rewardedOn;
    this.deviceType = sdk.device?.type || "desktop";
    this.usesBanner = false;
    try {
      sdk.advertisement?.hideAdvancedBanners?.();
      sdk.advertisement?.hideBanner?.();
    } catch {}
    sdk.platform?.on?.(sdk.EVENT_NAME.PAUSE_STATE_CHANGED, (paused) => {
      this.emitPause(paused === true || paused === "true" || paused?.isPaused === true);
    });
    sdk.platform?.on?.(sdk.EVENT_NAME.VISIBILITY_STATE_CHANGED, (state) => {
      if (state === "visible" || state === sdk.VISIBILITY_STATE?.VISIBLE) this.resumeFromHost();
      else this.emitPause(true);
    });
    sdk.advertisement?.on?.(sdk.EVENT_NAME.INTERSTITIAL_STATE_CHANGED, (state) => {
      this.onAdState(state);
    });
    sdk.advertisement?.on?.(sdk.EVENT_NAME.REWARDED_STATE_CHANGED, (state) => {
      this.onAdState(state);
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) this.resumeFromHost();
    });
    window.addEventListener("focus", () => this.resumeFromHost());
    if (sdk.advertisement?.interstitialState === "opened" || sdk.advertisement?.rewardedState === "opened") {
      this.onAdState("opened");
    }
    sdk.platform?.on?.(sdk.EVENT_NAME.AUDIO_STATE_CHANGED, (enabled) => {
      this.audioEnabled = !!enabled;
      this.onAudio?.(!!enabled);
    });
    this.audioEnabled = sdk.platform?.isAudioEnabled !== false;
    if (this.paymentsOn) await this.refreshCatalog();
    try {
      sdk.setGameLoadingProgress?.(40);
    } catch {}
  }

  onAudioChange(handler) {
    this.onAudio = handler;
    handler(this.audioEnabled !== false);
  }

  product(id) {
    return this.catalog.get(id);
  }

  async refreshCatalog() {
    if (!this.paymentsOn) {
      this.catalog.clear();
      return;
    }
    try {
      const items = await this.sdk.payments.getCatalog();
      this.catalog = new Map(
        (Array.isArray(items) ? items : []).map((item) => [item.id, item]),
      );
    } catch {
      this.catalog.clear();
    }
  }

  ready() {
    if (this.readySent || !this.sdk) return;
    this.readySent = true;
    try {
      this.sdk.setGameLoadingProgress?.(100);
      this.sdk.platform.sendMessage("game_ready");
    } catch {}
  }

  gameplayStart() {
    if (this.gameplay || !this.sdk) return;
    this.gameplay = true;
    try {
      this.sdk.platform.sendMessage("gameplay_started");
      if (this.usesBanner) this.setBanner(false);
    } catch {}
  }

  gameplayStop() {
    if (!this.gameplay || !this.sdk) return;
    this.gameplay = false;
    try {
      this.sdk.platform.sendMessage("gameplay_stopped");
      if (this.usesBanner) this.setBanner(true);
    } catch {}
  }

  async loadSave() {
    if (!this.sdk) return null;
    try {
      const data = await Promise.race([
        this.sdk.storage.get([SAVE_KEY]),
        new Promise((resolve) => window.setTimeout(() => resolve(null), 4000)),
      ]);
      const raw = Array.isArray(data) ? data[0] : data;
      if (!raw) return null;
      return typeof raw === "string" ? JSON.parse(raw) : raw;
    } catch {
      return null;
    }
  }

  persist(save, immediate = false) {
    this.latest = save;
    this.dirty = true;
    if (immediate) return this.flush();
    if (!this.saveTimer) {
      this.saveTimer = window.setTimeout(() => {
        this.saveTimer = 0;
        this.flush(false);
      }, 1200);
    }
    return Promise.resolve(true);
  }

  flush(force = true) {
    if (this.saveTimer) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = 0;
    }
    const write = async () => {
      if (!this.sdk || !this.latest) return false;
      if (!this.dirty && !force) return true;
      const snapshot = JSON.parse(JSON.stringify(this.latest));
      this.dirty = false;
      try {
        await this.sdk.storage.set(SAVE_KEY, snapshot);
        return true;
      } catch {
        this.dirty = true;
        return false;
      }
    };
    this.saveChain = this.saveChain.then(write, write);
    return this.saveChain;
  }

  showRewarded() {
    if (!this.rewardedOn || !this.sdk) return Promise.resolve(false);
    return this.showAd(true);
  }

  showInterstitial() {
    if (!this.sdk?.advertisement?.isInterstitialSupported) return Promise.resolve(false);
    return this.showAd(false);
  }

  showAd(rewarded) {
    if (!this.sdk || this.adBusy) return Promise.resolve(false);
    this.adBusy = true;
    this.gameplayStop();
    this.adHandler?.(true);
    const adv = this.sdk.advertisement;
    const eventName = rewarded
      ? this.sdk.EVENT_NAME.REWARDED_STATE_CHANGED
      : this.sdk.EVENT_NAME.INTERSTITIAL_STATE_CHANGED;
    let rewardedSeen = false;
    const done = waitForState((notify) => {
      adv.on(eventName, (state) => {
        if (state === "opened") this.adHandler?.(true);
        if (state === "rewarded") rewardedSeen = true;
        notify(state);
      });
    }, rewarded ? ["rewarded", "closed", "failed"] : ["closed", "failed"]);
    window.setTimeout(() => {
      if (this.adBusy) {
        this.adBusy = false;
        this.adHandler?.(false);
        this.emitPause(false);
      }
    }, 20000);
    try {
      if (rewarded) adv.showRewarded("reward");
      else adv.showInterstitial("level_completed");
    } catch {
      this.adBusy = false;
      this.adHandler?.(false);
      return Promise.resolve(false);
    }
    return done.then((state) => {
      this.adBusy = false;
      this.adHandler?.(false);
      if (rewarded) return state === "rewarded" || rewardedSeen;
      return state === "closed";
    });
  }

  async setBanner() {
    document.body.classList.remove("has-playgama-banner");
    try {
      this.sdk?.advertisement?.hideAdvancedBanners?.();
      this.sdk?.advertisement?.hideBanner?.();
    } catch {}
  }

  serial(task) {
    const next = this.purchaseChain.then(task, task);
    this.purchaseChain = next.catch(() => {});
    return next;
  }

  purchase(id) {
    return this.serial(async () => {
      const productId = PRODUCT_IDS[id] || id;
      if (!this.paymentsOn || !this.catalog.has(productId) || !this.grant) return false;
      this.adHandler?.(true);
      try {
        const purchase = await this.sdk.payments.purchase(productId);
        if (!purchase || purchase.id !== productId) return false;
        this.grant(id, true);
        if (!PERMANENT.has(productId)) await this.sdk.payments.consumePurchase(productId);
        return true;
      } catch {
        return false;
      } finally {
        this.adHandler?.(false);
      }
    });
  }

  restorePurchases() {
    return this.serial(async () => {
      if (!this.paymentsOn || !this.grant) return;
      try {
        const purchases = await this.sdk.payments.getPurchases();
        if (!Array.isArray(purchases)) return;
        for (const purchase of purchases) {
          const productId = purchase?.id;
          const id = INTERNAL_IDS[productId];
          if (!id) continue;
          if (PERMANENT.has(productId)) this.grant(id, false);
          else {
            const token = String(purchase.orderId || purchase.token || productId);
            const seen = this.processedPurchases || (this.processedPurchases = new Set());
            if (!seen.has(token)) {
              seen.add(token);
              this.grant(id, true);
            }
            try {
              await this.sdk.payments.consumePurchase(productId);
            } catch {}
          }
        }
      } catch {}
    });
  }

  playerName() {
    return "";
  }

  isAuthorized() {
    return false;
  }

  async login() {
    return false;
  }

  openPromo() {}

  hasBoards() {
    return false;
  }

  submitBoards() {
    return Promise.resolve();
  }
}

const PERMANENT = new Set(["no_ads", "perm_x2", "auto_collect", "comfort_bundle"]);

export async function bootPlaygama(createSaveFallback) {
  const platform = new PlaygamaPlatform();
  await platform.init();
  return platform;
}
