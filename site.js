document.addEventListener("DOMContentLoaded", () => {
  const helpMenu = document.getElementById("helpmenu");
  if (!helpMenu) return;

  helpMenu.addEventListener("change", () => {
    const destinations = {
      settings: "settings.html",
      feedback: "feedback.html"
    };
    if (helpMenu.value === "help") {
      const welcomeModal = document.getElementById("welcome-modal");
      if (welcomeModal) {
        window.dispatchEvent(new Event("pantry:show-help"));
      } else {
        window.location.href = "index.html#help";
      }
      helpMenu.selectedIndex = 0;
      return;
    }

    const destination = destinations[helpMenu.value];
    if (destination) window.location.href = destination;
    helpMenu.selectedIndex = 0;
  });
});
