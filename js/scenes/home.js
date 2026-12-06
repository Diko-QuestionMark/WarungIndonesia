(() => {
  window.WarungScenes = window.WarungScenes || {};

  window.WarungScenes.home = {
    init(ctx) {
      const { el, state, AudioEngine, loadSavedProgress, saveProgress, normalizeUpgrades, startDay, transitionScene, showScene } = ctx;

      function tryFullscreen() {
        const elRoot = document.documentElement;
        if (!document.fullscreenElement && elRoot.requestFullscreen) {
          elRoot.requestFullscreen().catch(() => {});
        }
      }

      el.btnStartGame.addEventListener("click", () => {
        AudioEngine.sfxPick();
        const saved = loadSavedProgress();
        if (saved && saved.day && saved.day >= 1) {
          el.confirmNewDayNum.textContent = String(saved.day);
          el.modalConfirmNew.classList.remove("hidden");
          return;
        }
        AudioEngine.init();
        tryFullscreen();
        transitionScene(() => startDay(true));
      });

      el.btnCancelNew.addEventListener("click", () => {
        AudioEngine.sfxPick();
        el.modalConfirmNew.classList.add("hidden");
      });

      el.btnConfirmNew.addEventListener("click", () => {
        AudioEngine.sfxPick();
        el.modalConfirmNew.classList.add("hidden");
        AudioEngine.init();
        tryFullscreen();
        transitionScene(() => startDay(true));
      });

      el.btnContinueGame.addEventListener("click", () => {
        AudioEngine.init();
        tryFullscreen();
        const saved = loadSavedProgress();
        if (saved) {
          state.day = saved.day || 1;
          state.money = typeof saved.money === "number" ? saved.money : 30000;
          state.stock = Object.assign({ mie: 8, teh: 8, kopi: 8, kerupuk: 8, telur: 6, chiki: 8 }, saved.stock || {});
          state.upgrades = normalizeUpgrades(saved.upgrades);
          state.weekStats = Object.assign({ totalServed: 0, totalRevenue: 0, starSum: 0, daysCompleted: 0 }, saved.weekStats || {});
          state.endingShown = Boolean(saved.endingShown);
        }
        transitionScene(() => startDay(false));
      });

      el.btnBackHome.addEventListener("click", () => {
        saveProgress();
        transitionScene(() => showScene("home"));
      });
    },

    enter(ctx) {
      const { el, state, loadSavedProgress, renderCustomer, renderTray, sceneRest, stopMainLoop } = ctx;
      state.running = false;
      state.paused = true;
      state.currentCustomer = null;
      stopMainLoop();
      renderCustomer();
      renderTray();
      if (sceneRest) sceneRest.classList.add("hidden");
      const saved = loadSavedProgress();
      if (saved && saved.day && saved.day >= 1) {
        el.savedDayNum.textContent = String(saved.day);
        el.btnContinueGame.classList.remove("hidden");
      } else {
        el.btnContinueGame.classList.add("hidden");
      }
      el.modalStart.classList.remove("hidden");
    }
  };
})();