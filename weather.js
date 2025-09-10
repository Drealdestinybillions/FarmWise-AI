/* weather.js
   Prototype Weather + Planting Calendar
   - Simulates a 7-day forecast
   - Provides planting recommendations for maize & tomato
   - Easy to replace simulatedForecast() with real API call later
*/

// --- Helpers ---
function el(id) { return document.getElementById(id); }
function q(sel) { return document.querySelector(sel); }

const getDayName = (offset=0) => {
  const d = new Date(); d.setDate(d.getDate()+offset);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
};

// Simple emoji icon by weather condition
function weatherIcon(cond) {
  if (cond === 'rain') return '🌧';
  if (cond === 'storm') return '⛈';
  if (cond === 'sun') return '☀️';
  if (cond === 'cloud') return '☁️';
  if (cond === 'hot') return '🔥';
  return '🌤';
}

// Simulate forecast — in production replace with API fetch
function simulatedForecast(location) {
  // create 7 days with plausible values; lightly randomize so demo feels real
  const days = [];
  for (let i=0;i<7;i++){
    // base temp by "location" simple heuristic
    const baseTemp = location && /jos|plateau/i.test(location) ? 22 : 28;
    const temp = Math.round(baseTemp + (Math.random()*8 - 2));
    // rainfall mm
    const rain = Math.round(Math.max(0, (Math.random()*20*(Math.random()>0.6?1.6:0.6))));
    // condition
    const cond = rain > 10 ? (Math.random()>0.6?'storm':'rain') : (temp > 30 ? 'hot' : (Math.random()>0.7?'cloud':'sun'));
    days.push({ day:getDayName(i), temp, rain, cond });
  }
  return days;
}

/* Simple crop rules:
   - Maize: good planting if rainfall >= 5mm and temp between 20–32
   - Tomato: good planting if rainfall >= 3mm and temp between 18–30
   - If heavy rain/storm -> avoid (bad)
*/
function assessPlantingForCrop(day, crop){
  const { temp, rain, cond } = day;
  if (cond === 'storm') return {score:0, label:'Bad', reason:'Storm risk'};
  if (cond === 'hot' && crop==='tomato') return {score:1, label:'Poor', reason:'Too hot for tomato'};
  if (crop === 'maize'){
    if (rain >= 5 && temp >=20 && temp <=32) return {score:3, label:'Good', reason:'Suitable temp & soil moisture'};
    if (rain >= 3 && temp >=18 && temp <=34) return {score:2, label:'Ok', reason:'Some rain, be cautious'};
    return {score:1, label:'Poor', reason:'Low rain or unsuitable temp'};
  }
  if (crop === 'tomato'){
    if (rain >= 3 && temp >=18 && temp <=30) return {score:3, label:'Good', reason:'Ideal conditions'};
    if (rain >= 1 && temp >=16 && temp <=32) return {score:2, label:'Ok', reason:'Possible with care'};
    return {score:1, label:'Poor', reason:'Dry or too hot/cold'};
  }
  return {score:1, label:'Unknown', reason:''};
}

/* UI rendering */
const forecastListEl = document.getElementById('forecastList');
const forecastSummaryEl = document.getElementById('forecastSummary');
const plantingCalendarEl = document.getElementById('plantingCalendar');
const calendarRowEl = document.getElementById('calendarRow');
const calendarLegendEl = document.getElementById('calendarLegend');
const adviceAreaEl = document.getElementById('adviceArea');
const adviceTextEl = document.getElementById('adviceText');

function renderForecast(days){
  forecastListEl.innerHTML = '';
  days.forEach((d, i) => {
    const dayEl = document.createElement('div');
    dayEl.className = 'forecast-day';
    dayEl.innerHTML = `
      <div class="day-name">${d.day}</div>
      <div class="icon">${weatherIcon(d.cond)}</div>
      <div class="temp">${d.temp}°C</div>
      <div class="rain">Rain: ${d.rain} mm</div>
    `;
    forecastListEl.appendChild(dayEl);
  });
  forecastSummaryEl.classList.remove('hidden');
  forecastSummaryEl.textContent = `7-day forecast ready. Showing simulated forecast for the week. (Location used: ${el('location').value || 'Default'})`;
}

function renderPlantingCalendar(days, crop){
  plantingCalendarEl.classList.remove('hidden');
  calendarRowEl.innerHTML = '';
  calendarLegendEl.innerHTML = '';

  // legend
  const legendGood = `<span class="legend-item"><span class="legend-swatch" style="background:${getColorForScore(3)}"></span> Good</span>`;
  const legendOk = `<span class="legend-item"><span class="legend-swatch" style="background:${getColorForScore(2)}"></span> Ok</span>`;
  const legendBad = `<span class="legend-item"><span class="legend-swatch" style="background:${getColorForScore(1)}"></span> Poor</span>`;
  calendarLegendEl.innerHTML = legendGood + legendOk + legendBad;

  // cells
  days.forEach(d => {
    const assessment = assessPlantingForCrop(d, crop);
    const cell = document.createElement('div');
    cell.className = 'calendar-cell';
    cell.style.background = getColorForScore(assessment.score);
    cell.innerHTML = `
      <strong>${d.day.split(',')[0]}</strong>
      <div style="margin-top:6px">${assessment.label}</div>
      <small style="display:block;margin-top:8px;color:#274b2a">${assessment.reason}</small>
      <small style="display:block;margin-top:6px">Temp ${d.temp}°C • ${d.rain}mm</small>
    `;
    calendarRowEl.appendChild(cell);
  });
}

/* color helper */
function getColorForScore(score){
  if (score >= 3) return 'var(--good)';
  if (score === 2) return 'var(--ok)';
  return 'var(--bad)';
}

/* Advice text generation */
function generateAdvice(days, crop, soil){
  // count good days
  const results = days.map(d => assessPlantingForCrop(d,crop));
  const goodCount = results.filter(r=>r.score===3).length;
  let advice = `<p><strong>Crop:</strong> ${crop.charAt(0).toUpperCase()+crop.slice(1)} &nbsp; • &nbsp; <strong>Soil:</strong> ${soil}</p>`;
  if (goodCount >= 3){
    advice += `<p>✅ There are ${goodCount} ideal days this week to plant. You can plan to plant during those green days. Prepare seedbeds, ensure seed quality, and arrange transport if needed.</p>`;
  } else if (goodCount === 1 || goodCount === 2){
    advice += `<p>⚠️ There are only ${goodCount} favorable day(s) this week. Consider waiting for the next window or prepare irrigation and mulching to retain moisture.</p>`;
  } else {
    advice += `<p>❌ This week is not ideal for planting ${crop}. Focus on soil preparation (compost, tillage) and pest prevention. Recheck next week.</p>`;
  }

  // practical tips
  if (crop === 'maize'){
    advice += `<ul><li>Use well-drained loamy soils. Plant at 2-3cm depth and 25cm spacing.</li><li>Apply basal fertilizer at planting if available.</li></ul>`;
  } else {
    advice += `<ul><li>Tomatoes prefer fertile soil and regular watering. Avoid heavy storms on transplanting day.</li><li>Use staking and mulch to reduce disease.</li></ul>`;
  }

  return advice;
}

/* --- Event handlers --- */
document.getElementById('getForecast').addEventListener('click', () => {
  const loc = el('location').value.trim();
  const crop = el('crop').value;
  const soil = el('soil').value;
  // simulate (replace with real API fetch)
  const days = simulatedForecast(loc);
  renderForecast(days);
  renderPlantingCalendar(days, crop);
  const advice = generateAdvice(days, crop, soil);
  adviceAreaEl.classList.remove('hidden');
  adviceTextEl.innerHTML = advice;
});

document.getElementById('useGPS').addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('Geolocation not supported by this browser.');
    return;
  }
  navigator.geolocation.getCurrentPosition((pos) => {
    // In prototype we'll use coords to create a fake location string
    const lat = pos.coords.latitude.toFixed(2);
    const lon = pos.coords.longitude.toFixed(2);
    el('location').value = `Lat:${lat},Lon:${lon}`;
    el('getForecast').click();
  }, (err) => {
    alert('Unable to get your location: ' + err.message);
  });
});

/* Optional: seed auto-run on load for demo */
window.addEventListener('load', () => {
  // small demo: set sample location
  el('location').value = 'Jos, Nigeria';
  //auto fetch? comment out to avoid automatic run
  //document.getElementById('getForecast').click();
});
