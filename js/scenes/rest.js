(() => {
  window.WarungScenes = window.WarungScenes || {};

  window.WarungScenes.rest = {
    init(ctx) {
      const { el, AudioEngine, startDay, transitionScene } = ctx;
      const btnCloseRecap = document.getElementById("btn-close-recap");
      const btnOpenRecap = document.getElementById("btn-open-recap");

      el.btnNextDay.addEventListener("click", () => {
        transitionScene(() => startDay(false));
      });

      if (btnCloseRecap) {
        btnCloseRecap.addEventListener("click", () => {
          AudioEngine.playTone(520, 0.08, "triangle", 0.07);
          el.modalRecap.classList.add("hidden");
        });
      }

      if (btnOpenRecap) {
        btnOpenRecap.addEventListener("click", () => {
          AudioEngine.playTone(520, 0.08, "triangle", 0.07);
          el.modalRecap.classList.remove("hidden");
        });
      }
    },

    enter(ctx) {
      const { el, sceneRest } = ctx;
      el.modalStart.classList.add("hidden");
      if (sceneRest) sceneRest.classList.remove("hidden");
    }
  };
})();
