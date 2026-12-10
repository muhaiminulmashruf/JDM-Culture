// quartermile.js — requirement (c): my own JS function, on index.html only.
// "Quarter-Mile Calculator": the user types a car's power and weight,
// and estimateQuarterMile() estimates its 1/4-mile time and top speed
// with the Hale formula, then moves the tachometer needle.

const DRIVER_KG = 75; // the driver is in the car too

function estimateQuarterMile() {
  const name = document.getElementById("carName").value.trim() || "Your car";
  const hp = parseFloat(document.getElementById("carHp").value);
  const kg = parseFloat(document.getElementById("carKg").value);
  const out = document.getElementById("result");
  const gauge = document.getElementById("gauge");

  // check the user's input
  if (isNaN(hp) || isNaN(kg) || hp <= 0 || kg <= 0) {
    out.innerHTML = '<span class="err">Please type a power (hp) and a weight (kg) bigger than 0.</span>';
    return;
  }
  if (hp > 2000 || kg < 400 || kg > 4000) {
    out.innerHTML = '<span class="err">Those numbers don\'t look like a road car. Try 50–2000 hp and 400–4000 kg.</span>';
    return;
  }

  // Hale formula uses pounds: ET = 5.825 × (lb / hp)^(1/3), trap speed = 234 × (hp / lb)^(1/3) mph
  const lb = (kg + DRIVER_KG) * 2.20462;
  const seconds = 5.825 * Math.cbrt(lb / hp);
  const mph = 234 * Math.cbrt(hp / lb);
  const kmh = mph * 1.60934;
  const hpPerTon = hp / (kg / 1000);

  // a short comment depending on how fast it is
  let verdict;
  if (seconds < 11) verdict = "Supercar territory. 🏁";
  else if (seconds < 13) verdict = "Proper JDM legend pace.";
  else if (seconds < 15) verdict = "Quick enough to have fun on the touge.";
  else verdict = "Slow car fast! Momentum is everything.";

  out.innerHTML =
    name + ": <b>" + seconds.toFixed(2) + " s</b> over 1/4 mile, about <b>" +
    Math.round(kmh) + " km/h</b> at the finish.<br>" +
    Math.round(hpPerTon) + " hp per tonne. " + verdict;

  // move the needle: 0 hp/t = far left (-120°), 400+ hp/t = far right (+120°)
  const angle = -120 + Math.min(hpPerTon, 400) / 400 * 240;
  gauge.style.setProperty("--angle", angle + "deg");
}

// preset buttons fill the inputs with approximate factory figures
function loadPreset(button) {
  document.getElementById("carName").value = button.dataset.name;
  document.getElementById("carHp").value = button.dataset.hp;
  document.getElementById("carKg").value = button.dataset.kg;
  estimateQuarterMile();
}

document.getElementById("calcBtn").addEventListener("click", estimateQuarterMile);
document.querySelectorAll(".presets button").forEach((b) =>
  b.addEventListener("click", () => loadPreset(b))
);
