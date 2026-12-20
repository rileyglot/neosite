const PHASES = [
    ["New Moon", "🌑"], ["Waxing Crescent", "🌒"], ["First Quarter", "🌓"], ["Waxing Gibbous", "🌔"],
    ["Full Moon", "🌕"], ["Waning Gibbous", "🌖"], ["Last Quarter", "🌗"], ["Waning Crescent", "🌘"]
  ];
  const angle = Astronomy.MoonPhase(new Date());   // 0–360°, 0 = new, 180 = full
  const index = Math.floor(angle / 45 + 0.5) % 8;  // 360 / 8 = 45° per phase
  const [name, icon] = PHASES[index];
  document.getElementById("moon-name").textContent = name;
  document.getElementById("moon-icon").textContent = icon;