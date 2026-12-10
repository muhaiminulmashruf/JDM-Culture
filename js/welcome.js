// welcome.js — requirement (a): welcome pop-up, loaded ONLY on index.html.
// The pop-up window is built with JavaScript when the page loads.

function showWelcome() {
  const overlay = document.createElement("div");
  overlay.className = "welcome-overlay";

  const box = document.createElement("div");
  box.className = "welcome-box";
  box.innerHTML =
    '<span class="jp">いらっしゃいませ</span>' +
    "<h2>Welcome, driver!</h2>" +
    "<p>This is my fan site about JDM legends: the Japanese sports cars of the 80s, 90s and 2000s. " +
    "Fasten your seatbelt before you scroll.</p>";

  const startBtn = document.createElement("button");
  startBtn.className = "btn";
  startBtn.type = "button";
  startBtn.textContent = "Start engine";
  startBtn.addEventListener("click", () => overlay.remove());

  // clicking outside the yellow box also closes it
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });

  box.appendChild(startBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  startBtn.focus();
}

window.addEventListener("load", showWelcome);
