(() => {
  window.WarungScenes = window.WarungScenes || {};

  window.WarungScenes.warung = {
    enter(ctx) {
      const { el, sceneRest, renderHud, renderShelves, renderTray, renderCustomer } = ctx;
      el.modalStart.classList.add("hidden");
      if (sceneRest) sceneRest.classList.add("hidden");
      renderHud();
      renderShelves();
      renderTray();
      renderCustomer();
    }
  };
})();
