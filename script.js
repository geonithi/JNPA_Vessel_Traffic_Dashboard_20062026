/* =========================================================================
   JNPA VESSEL TRAFFIC MANAGEMENT & OPTIMIZATION — DASHBOARD LOGIC
   Built on ArcGIS Maps SDK for JavaScript 5.0
   ========================================================================= */

const PORTAL_URL = "https://indi97a974c061c6.maps.arcgis.com";
const WEBMAP_ID  = "cce83bcb50114a53a4b4c862c3dcdf79";

/* ---------- small icon helpers (inline SVG strings) ---------- */
const ICONS = {
  cursor:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 3l14 7-6 2-2 6-6-15z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  pan:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M5 9l-3 3 3 3M19 9l3 3-3 3M9 5l3-3 3 3M9 19l3 3 3-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  draw:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  layers:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 3l9 5-9 5-9-5 9-5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 13l9 5 9-5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  ship:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 18c2 1.4 4 1.4 6 0s4-1.4 6 0 4 1.4 6 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M6 18l1-9h10l1 9" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 9V3m0 0l3 2M12 3L9 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  berth:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 21V9l8-6 8 6v12" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 21v-7h6v7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  clock:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  weather:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 17a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0118 17H7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  check:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  refresh:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 0115.4-6.3L21 8M21 3v5h-5M21 12a9 9 0 01-15.4 6.3L3 16M3 21v-5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  flask:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 3h6M10 3v6l-5.5 9.5A1.5 1.5 0 005.8 21h12.4a1.5 1.5 0 001.3-2.5L14 9V3" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  temp:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M14 14.76V5a2 2 0 00-4 0v9.76a4 4 0 104 0z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  wind:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M3 8h11a2.5 2.5 0 100-5M3 16h15a2.5 2.5 0 110 5M3 12h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  wave:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M2 16c2 0 2-3 4-3s2 3 4 3 2-3 4-3 2 3 4 3 2-3 4-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  eye:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/></svg>',
  rain:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M7 16a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0118 16H7z" stroke="currentColor" stroke-width="1.5"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  view:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/></svg>',
  chev:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/* ---------- mock fleet data (would be replaced by a live AIS feed service) ---------- */
const vessels = [
  { id:'oceanic-star', name:'MV Oceanic Star', type:'Bulk Carrier',  imo:'9601122', speed:10.2, heading:18,  status:'underway',       draft:11.0, loa:335, etaLabel:'10:45', etaHrs:0.4, recBerth:'Berth 26', dx:-6.0, dy:3.6 },
  { id:'global-pride', name:'MV Global Pride', type:'Tanker',        imo:'9588340', speed:11.8, heading:28,  status:'underway',       draft:9.8,  loa:300, etaLabel:'11:30', etaHrs:1.1, recBerth:'Berth 28', dx:-3.4, dy:4.1 },
  { id:'sea-glory',    name:'MV Sea Glory',    type:'Container Ship',imo:'9633871', speed:9.6,  heading:8,   status:'awaiting-berth', draft:8.5,  loa:272, etaLabel:'12:05', etaHrs:1.8, recBerth:'Berth 29', dx:-5.6, dy:-0.4 },
  { id:'msc-atlas',    name:'MV MSC Atlas',    type:'Container Ship',imo:'9712345', speed:8.4,  heading:4,   status:'underway',       draft:13.2, loa:366, etaLabel:'12:15', etaHrs:2.0, recBerth:'Berth 24', dx:-1.8, dy:0.9, selected:true },
  { id:'navios-orion', name:'MV Navios Orion', type:'Bulk Carrier',  imo:'9544432', speed:10.3, heading:14,  status:'underway',       draft:10.5, loa:306, etaLabel:'13:00', etaHrs:2.6, recBerth:'Berth 26', dx:-4.8, dy:-2.6 },
];

const berths = [
  { id:24, status:'available', dy:3.0,  draftLimit:14.5, util:62, tat:9.4,  vesselsToday:3 },
  { id:25, status:'occupied',  dy:2.0,  draftLimit:13.0, util:88, tat:11.2, vesselsToday:2 },
  { id:26, status:'available', dy:1.0,  draftLimit:12.0, util:54, tat:8.1,  vesselsToday:4 },
  { id:27, status:'occupied',  dy:0.0,  draftLimit:14.0, util:91, tat:12.6, vesselsToday:2 },
  { id:28, status:'available', dy:-1.0, draftLimit:11.5, util:47, tat:7.5,  vesselsToday:3 },
  { id:29, status:'berthing',  dy:-2.0, draftLimit:13.5, util:70, tat:9.9,  vesselsToday:3 },
  { id:30, status:'moored',    dy:-3.0, draftLimit:15.0, util:96, tat:13.8, vesselsToday:1 },
];

const statusColor = { underway:'#22c55e', 'awaiting-berth':'#f59e0b', berthing:'#38bdf8', moored:'#a78bfa', anchored:'#f59e0b' };
const statusLabel = { underway:'Underway', 'awaiting-berth':'Awaiting Berth', berthing:'Berthing', moored:'Moored', anchored:'Anchored' };
const berthStatusColor = { available:'#22c55e', occupied:'#ef4444', berthing:'#f59e0b', moored:'#a78bfa' };

let selectedVesselId = vessels.find(v=>v.selected)?.id || vessels[0].id;
let activeFilters = { status:'all', type:'all', draftMax:18 };

/* ===================== CLOCK ===================== */
function tickClock(){
  const now = new Date();
  document.getElementById('clockTime').textContent = now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  document.getElementById('clockDate').textContent = now.toLocaleDateString([], {day:'2-digit',month:'short',year:'numeric'});
}
tickClock(); setInterval(tickClock, 1000);

/* ===================== TOASTS ===================== */
function showToast(msg, kind='info'){
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.innerHTML = `<span>${msg}</span>`;
  stack.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(6px)'; el.style.transition='all .25s'; setTimeout(()=>el.remove(),250); }, 4200);
}

/* ===================== TABS ===================== */
document.getElementById('tabBar').addEventListener('click', (e)=>{
  const btn = e.target.closest('.tab-btn');
  if(!btn) return;
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active', b===btn));
  const tab = btn.dataset.tab;
  document.querySelectorAll('.pane').forEach(p=>p.classList.remove('active'));
  document.getElementById(`pane-${tab}`).classList.add('active');
  renderRightSidebar(tab);
});

/* ===================== LEFT SIDEBAR ===================== */
function renderLeftSidebar(){
  const layerDefs = [
    ['live-ais','Live AIS Feed', true],
    ['tracks','Vessel Tracks', true],
    ['berths','Berths', true],
    ['anchorage','Anchorage Area', true],
    ['channel','Approach Channel', true],
    ['bathy','Bathymetry', false],
    ['weather','Weather Layer', false],
  ];
  const el = document.getElementById('sidebarLeft');
  el.innerHTML = `
    <div class="panel" id="panelLayers">
      <div class="panel-head" data-toggle><span class="panel-title">Layers</span><span class="chev">${ICONS.chev}</span></div>
      <div class="panel-body tight">
        ${layerDefs.map(([id,label,on])=>`
          <div class="layer-row">
            <input type="checkbox" id="layer-${id}" ${on?'checked':''}>
            <label for="layer-${id}">${label}</label>
            <span class="layer-grip">⋮⋮</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="panel" id="panelFilters">
      <div class="panel-head" data-toggle><span class="panel-title">Filters</span><span class="chev">${ICONS.chev}</span></div>
      <div class="panel-body">
        <div class="field">
          <div class="field-label">Vessel Status</div>
          <select class="select" id="filterStatus">
            <option value="all">All Status</option>
            <option value="underway">Underway</option>
            <option value="awaiting-berth">Awaiting Berth</option>
            <option value="berthing">Berthing</option>
            <option value="moored">Moored</option>
          </select>
        </div>
        <div class="field">
          <div class="field-label">Vessel Type</div>
          <select class="select" id="filterType">
            <option value="all">All Types</option>
            <option value="Container Ship">Container Ship</option>
            <option value="Bulk Carrier">Bulk Carrier</option>
            <option value="Tanker">Tanker</option>
          </select>
        </div>
        <div class="field">
          <div class="field-label">Draft (m)</div>
          <div class="range-row">
            <span class="range-val">0</span>
            <input type="range" id="filterDraft" min="0" max="18" step="0.5" value="18">
            <span class="range-val mono" id="draftMaxLabel">18</span>
          </div>
        </div>
        <div class="field">
          <div class="field-label">ETA Window</div>
          <select class="select" id="filterEta">
            <option>Next 6 Hours</option>
            <option selected>Next 24 Hours</option>
            <option>Next 48 Hours</option>
          </select>
        </div>
      </div>
    </div>

    <div class="panel" id="panelSummary">
      <div class="panel-head" data-toggle><span class="panel-title">Vessel Summary</span><span class="chev">${ICONS.chev}</span></div>
      <div class="panel-body" id="vesselSummaryBody"></div>
    </div>
  `;

  el.querySelectorAll('[data-toggle]').forEach(h=>h.addEventListener('click',()=>h.closest('.panel').classList.toggle('collapsed')));

  document.getElementById('filterStatus').addEventListener('change', e=>{ activeFilters.status=e.target.value; applyFilters(); });
  document.getElementById('filterType').addEventListener('change', e=>{ activeFilters.type=e.target.value; applyFilters(); });
  document.getElementById('filterEta').addEventListener('change', ()=>{ /* cosmetic — would constrain ETA window against live feed */ });
  const draftSlider = document.getElementById('filterDraft');
  draftSlider.addEventListener('input', e=>{
    activeFilters.draftMax = parseFloat(e.target.value);
    document.getElementById('draftMaxLabel').textContent = e.target.value;
    applyFilters();
  });

  layerDefs.forEach(([id])=>{
    document.getElementById(`layer-${id}`).addEventListener('change', e=>toggleMapLayer(id, e.target.checked));
  });

  renderVesselSummary();
}

function renderVesselSummary(){
  const counts = [
    ['Underway', 18, statusColor.underway],
    ['Anchored', 12, '#f59e0b'],
    ['Awaiting Berth', 8, statusColor['awaiting-berth']],
    ['Berthing', 3, statusColor.berthing],
    ['Moored', 10, statusColor.moored],
  ];
  const body = document.getElementById('vesselSummaryBody');
  body.innerHTML = counts.map(([label,val,color])=>`
    <div class="vs-row">
      <span class="vs-dot" style="background:${color}"></span>
      <span class="vs-label">${label}</span>
      <span class="vs-val">${val}</span>
    </div>`).join('') + `
    <button class="btn-reset" id="btnResetFilters">${refreshIcon()} Reset Filters</button>`;
  document.getElementById('btnResetFilters').addEventListener('click', resetFilters);
}
function refreshIcon(){ return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 0115.4-6.3L21 8M21 3v5h-5M21 12a9 9 0 01-15.4 6.3L3 16M3 21v-5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

function resetFilters(){
  activeFilters = { status:'all', type:'all', draftMax:18 };
  document.getElementById('filterStatus').value='all';
  document.getElementById('filterType').value='all';
  document.getElementById('filterDraft').value=18;
  document.getElementById('draftMaxLabel').textContent='18';
  applyFilters();
  showToast('Filters reset', 'success');
}

/* ===================== RIGHT SIDEBAR ===================== */
function renderRightSidebar(tab='live'){
  const el = document.getElementById('sidebarRight');
  if(tab==='whatif'){
    el.innerHTML = `
      <div class="panel"><div class="panel-head"><span class="panel-title">Scenario Summary</span></div>
        <div class="panel-body" style="font-size:12.5px;color:var(--text-dim);line-height:1.55;">
          Add a hypothetical vessel below the map to see which berth the scoring engine would assign,
          and the projected impact on average waiting time across the berth pool.
        </div>
      </div>
      <div class="panel"><div class="panel-head"><span class="panel-title">Current Baseline</span></div>
        <div class="panel-body"><div class="vdata-grid">
          <div><div class="vdata-label">Avg Waiting Time</div><div class="vdata-val">2.1 hrs</div></div>
          <div><div class="vdata-label">Vessels in Port</div><div class="vdata-val">23</div></div>
          <div><div class="vdata-label">Available Berths</div><div class="vdata-val">${berths.filter(b=>b.status==='available').length}</div></div>
          <div><div class="vdata-label">Weather Risk</div><div class="vdata-val" style="color:var(--green)">Low</div></div>
        </div></div>
      </div>`;
    return;
  }
  if(tab==='optimization'){
    el.innerHTML = `
      <div class="panel"><div class="panel-head"><span class="panel-title">Optimization Settings</span></div>
        <div class="panel-body">
          <div class="field"><div class="field-label">Priority</div>
            <select class="select"><option>Minimize Waiting Time</option><option>Maximize Berth Utilization</option><option>Balance Draft Compatibility</option></select>
          </div>
          <div class="field"><div class="field-label">Planning Horizon</div>
            <select class="select"><option>Next 12 Hours</option><option selected>Next 24 Hours</option><option>Next 48 Hours</option></select>
          </div>
        </div>
      </div>
      <div class="panel"><div class="panel-head"><span class="panel-title">Quick Actions</span></div>
        <div class="panel-body"><div class="qa-grid">
          <button class="qa-btn" id="btnRecalcOpt">${ICONS.refresh} Recalculate Assignment</button>
        </div></div>
      </div>`;
    document.getElementById('btnRecalcOpt').addEventListener('click', ()=>{ renderOptimizationPane(); showToast('Berth utilization recalculated', 'success'); });
    return;
  }

  // live operations (default)
  el.innerHTML = `
    <div class="panel">
      <div class="panel-head"><span class="panel-title">Weather Conditions</span></div>
      <div class="panel-body">
        <div class="weather-grid">
          <div class="weather-item"><span class="weather-icon">${ICONS.temp}</span><div><div class="weather-val">30.5 °C</div><div class="weather-label">Air Temp</div></div></div>
          <div class="weather-item"><span class="weather-icon">${ICONS.wind}</span><div><div class="weather-val">18 km/h SW</div><div class="weather-label">Wind</div></div></div>
          <div class="weather-item"><span class="weather-icon">${ICONS.wave}</span><div><div class="weather-val">1.2 m</div><div class="weather-label">Wave Height</div></div></div>
          <div class="weather-item"><span class="weather-icon">${ICONS.eye}</span><div><div class="weather-val">10 km</div><div class="weather-label">Visibility</div></div></div>
          <div class="weather-item"><span class="weather-icon">${ICONS.wave}</span><div><div class="weather-val">Rising</div><div class="weather-label">Tide</div></div></div>
          <div class="weather-item"><span class="weather-icon">${ICONS.rain}</span><div><div class="weather-val">0 mm</div><div class="weather-label">Rainfall</div></div></div>
        </div>
        <div class="alert-ok">${ICONS.check} No Weather Alerts</div>
      </div>
    </div>

    <div class="panel" id="panelSelectedVessel">
      <div class="panel-head"><span class="panel-title">Selected Vessel</span></div>
      <div class="panel-body" id="selectedVesselBody"></div>
    </div>

    <div class="panel" id="panelRecommendation">
      <div class="panel-head"><span class="panel-title">Berth Recommendation</span></div>
      <div class="panel-body" id="recommendationBody"></div>
    </div>

    <div class="panel"><div class="panel-head"><span class="panel-title">Quick Actions</span></div>
      <div class="panel-body"><div class="qa-grid">
        <button class="qa-btn" id="btnRecalc">${ICONS.refresh} Recalculate Assignment</button>
        <button class="qa-btn" id="btnWhatIf">${ICONS.flask} Run What-If Scenario</button>
      </div></div>
    </div>
  `;

  document.getElementById('btnRecalc').addEventListener('click', ()=>{
    renderSelectedVessel();
    showToast('Berth assignment recalculated', 'success');
  });
  document.getElementById('btnWhatIf').addEventListener('click', ()=>{
    document.querySelector('.tab-btn[data-tab="whatif"]').click();
  });

  renderSelectedVessel();
}

function scoreBerth(vessel){
  const candidates = berths.filter(b=>b.status==='available' && b.draftLimit >= vessel.draft);
  if(candidates.length===0) return null;
  // simple scoring: prefer tighter draft margin + lower utilization (-> lower waiting time)
  candidates.sort((a,b)=>{
    const marginA = a.draftLimit - vessel.draft, marginB = b.draftLimit - vessel.draft;
    const scoreA = marginA*0.6 + a.util*0.04, scoreB = marginB*0.6 + b.util*0.04;
    return scoreA - scoreB;
  });
  return candidates[0];
}

function renderSelectedVessel(){
  const v = vessels.find(x=>x.id===selectedVesselId);
  const body = document.getElementById('selectedVesselBody');
  if(!v){ body.innerHTML = `<div class="empty-note">No vessel selected. Click a vessel on the map or a row in the Berth Assignment Matrix.</div>`; return; }

  body.innerHTML = `
    <div class="vessel-card-head">
      <div class="vessel-ico">${ICONS.ship}</div>
      <div><div class="vessel-name">${v.name}</div><div class="vessel-sub">IMO: ${v.imo} &nbsp;|&nbsp; ${v.type}</div></div>
    </div>
    <div class="vdata-grid">
      <div><div class="vdata-label">ETA</div><div class="vdata-val">Today, ${v.etaLabel}</div></div>
      <div><div class="vdata-label">Draft</div><div class="vdata-val">${v.draft.toFixed(1)} m</div></div>
      <div><div class="vdata-label">LOA</div><div class="vdata-val">${v.loa} m</div></div>
      <div><div class="vdata-label">Status</div><div class="vdata-val" style="color:${statusColor[v.status]}">${statusLabel[v.status]}</div></div>
      <div><div class="vdata-label">Current Speed</div><div class="vdata-val">${v.speed.toFixed(1)} kn</div></div>
      <div><div class="vdata-label">Assigned Berth</div><div class="vdata-val accent">${v.recBerth}</div></div>
    </div>
    <button class="btn-view" id="btnViewVessel">View Details</button>
  `;
  document.getElementById('btnViewVessel').addEventListener('click', ()=>panToVessel(v));

  renderRecommendation(v);
  highlightMatrixRow(v.id);
  if(window.__panToVessel) window.__panToVessel(v, true);
}

function renderRecommendation(v){
  const body = document.getElementById('recommendationBody');
  const rec = scoreBerth(v);
  if(!rec){
    body.innerHTML = `<div class="empty-note">No compatible berth available right now for ${v.draft.toFixed(1)} m draft.</div>`;
    return;
  }
  const margin = (rec.draftLimit - v.draft).toFixed(1);
  const waitSaved = (1.2 + (rec.util/100)*1.8).toFixed(1);
  const pct = Math.round((waitSaved/2.1)*100);
  body.innerHTML = `
    <div class="rec-berth">
      <div><div class="rec-reason-label" style="margin-bottom:3px;">Recommended Berth</div>
      <div class="rec-berth-num">Berth ${rec.id}</div></div>
      <span class="rec-tag">Best Option</span>
    </div>
    <div class="rec-reason-label">Reason</div>
    <div class="rec-reason">${ICONS.check} Draft Compatible (${v.draft.toFixed(1)} m ≤ ${rec.draftLimit.toFixed(1)} m)</div>
    <div class="rec-reason">${ICONS.check} Berth Available</div>
    <div class="rec-reason">${ICONS.check} Lowest Waiting Time</div>
    <div class="rec-foot"><span>Expected TAT Improvement</span><b>${waitSaved} hrs (${pct}%)</b></div>
  `;
}

function highlightMatrixRow(id){
  document.querySelectorAll('#matrixBody tr').forEach(tr=>tr.classList.toggle('selected', tr.dataset.id===id));
}

/* ===================== BOTTOM PANELS (LIVE) ===================== */
function renderMatrix(){
  const body = document.getElementById('matrixBody');
  const filtered = vessels.filter(passesFilters);
  body.innerHTML = filtered.map(v=>`
    <tr data-id="${v.id}" class="${v.id===selectedVesselId?'selected':''}">
      <td>${v.name}</td>
      <td>${v.etaLabel}</td>
      <td>${v.draft.toFixed(1)}</td>
      <td>${v.loa}</td>
      <td>${v.recBerth}</td>
      <td><span class="status-pill ${statusClass(v.status)}">${statusLabel[v.status]}</span></td>
    </tr>`).join('') || `<tr><td colspan="6"><div class="empty-note">No vessels match the current filters.</div></td></tr>`;

  body.querySelectorAll('tr[data-id]').forEach(tr=>{
    tr.addEventListener('click', ()=>{ selectedVesselId = tr.dataset.id; renderSelectedVessel(); });
  });
}
function statusClass(s){ return {underway:'st-underway','awaiting-berth':'st-awaiting',berthing:'st-berthing',moored:'st-moored'}[s] || 'st-underway'; }

function passesFilters(v){
  if(activeFilters.status!=='all' && v.status!==activeFilters.status) return false;
  if(activeFilters.type!=='all' && v.type!==activeFilters.type) return false;
  if(v.draft > activeFilters.draftMax) return false;
  return true;
}

function renderKpis(){
  const grid = document.getElementById('kpiGrid');
  const available = berths.filter(b=>b.status==='available').length;
  const kpis = [
    { icon:ICONS.ship, color:'var(--accent)', label:'Vessels in Port', val:'23', delta:'▲ 5 vs yesterday', dir:'up' },
    { icon:ICONS.berth, color:'var(--green)', label:'Available Berths', val:String(available), delta:'▲ 2 vs yesterday', dir:'up' },
    { icon:ICONS.clock, color:'var(--amber)', label:'Average Waiting Time', val:'2.1 hrs', delta:'▼ 0.6 hrs vs yesterday', dir:'down' },
    { icon:ICONS.weather, color:'var(--cyan)', label:'Weather Risk Level', val:'Low', delta:'✓ No Alert', dir:'flat' },
  ];
  grid.innerHTML = kpis.map(k=>`
    <div class="kpi-card">
      <div class="kpi-top"><span class="kpi-icon" style="background:${k.color}22;color:${k.color}">${k.icon}</span>${k.label}</div>
      <div class="kpi-val">${k.val}</div>
      <div class="kpi-delta ${k.dir}">${k.delta}</div>
    </div>`).join('');
}

/* ===================== BERTH OPTIMIZATION PANE ===================== */
function renderOptimizationPane(){
  const body = document.getElementById('utilBody');
  body.innerHTML = berths.map(b=>`
    <tr>
      <td>Berth ${b.id}</td>
      <td><span class="status-pill" style="color:${berthStatusColor[b.status]}">${b.status[0].toUpperCase()+b.status.slice(1)}</span></td>
      <td>${b.util}%</td>
      <td>${b.tat.toFixed(1)} hrs</td>
      <td>${b.vesselsToday}</td>
    </tr>`).join('');

  const avgUtil = Math.round(berths.reduce((s,b)=>s+b.util,0)/berths.length);
  const avgTat = (berths.reduce((s,b)=>s+b.tat,0)/berths.length).toFixed(1);
  const score = Math.round(100 - Math.abs(avgUtil-75)*1.2);
  document.getElementById('optScoreBody').innerHTML = `
    <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:14px;">
      <div style="font-size:38px;font-weight:800;color:var(--green);letter-spacing:-1px;">${score}</div>
      <div style="color:var(--text-dim);font-size:12.5px;">/ 100 optimization score</div>
    </div>
    <div class="vdata-grid">
      <div><div class="vdata-label">Avg Berth Utilization</div><div class="vdata-val">${avgUtil}%</div></div>
      <div><div class="vdata-label">Avg Turnaround</div><div class="vdata-val">${avgTat} hrs</div></div>
      <div><div class="vdata-label">Idle Berths</div><div class="vdata-val">${berths.filter(b=>b.status==='available').length}</div></div>
      <div><div class="vdata-label">Occupied / Berthing</div><div class="vdata-val">${berths.filter(b=>b.status!=='available').length}</div></div>
    </div>`;
}

/* ===================== WHAT-IF SIMULATION ===================== */
document.getElementById('simRunBtn').addEventListener('click', ()=>{
  const name = document.getElementById('simName').value.trim() || 'MV Hypothetical Vessel';
  const draft = parseFloat(document.getElementById('simDraft').value) || 0;
  const loa = parseFloat(document.getElementById('simLoa').value) || 0;
  const etaHrs = parseFloat(document.getElementById('simEta').value) || 0;

  const fakeVessel = { draft };
  const rec = scoreBerth(fakeVessel);
  const resultEl = document.getElementById('simResult');

  if(!rec){
    resultEl.innerHTML = `<div class="empty-note">No available berth can accommodate a ${draft.toFixed(1)} m draft vessel right now. Consider widening the planning horizon or freeing a berth.</div>`;
    showToast('Simulation found no compatible berth', 'error');
    return;
  }
  const projectedWait = (1.0 + (rec.util/100)*2.2 + etaHrs*0.05).toFixed(1);
  resultEl.innerHTML = `
    <div class="panel" style="margin-top:4px;">
      <div class="panel-head"><span class="panel-title">Simulation Result — ${name}</span></div>
      <div class="panel-body">
        <div class="vdata-grid">
          <div><div class="vdata-label">Recommended Berth</div><div class="vdata-val" style="color:var(--green)">Berth ${rec.id}</div></div>
          <div><div class="vdata-label">Draft Margin</div><div class="vdata-val">${(rec.draftLimit-draft).toFixed(1)} m</div></div>
          <div><div class="vdata-label">LOA</div><div class="vdata-val">${loa} m</div></div>
          <div><div class="vdata-label">Projected Waiting Time</div><div class="vdata-val accent">${projectedWait} hrs</div></div>
        </div>
      </div>
    </div>`;
  showToast('What-if scenario simulated', 'success');
});

/* ===================== APPLY FILTERS ===================== */
function applyFilters(){
  renderMatrix();
  if(window.__applyVesselFilters) window.__applyVesselFilters(passesFilters);
}

/* =========================================================================
   MAP — ArcGIS Maps SDK for JavaScript 5.0
   ========================================================================= */
async function initMap(){
  const mapWrap = document.getElementById('mapWrap');
  const mapEl = document.createElement('arcgis-map');
  mapEl.setAttribute('item-id', WEBMAP_ID);
  mapEl.setAttribute('portal-url', PORTAL_URL);
  mapWrap.appendChild(mapEl);

  // floating UI chrome over the map
  const toolbar = document.createElement('div');
  toolbar.className = 'map-overlay toolbar-float';
  toolbar.innerHTML = `
    <button class="tool-btn active" data-tool="cursor" title="Select">${ICONS.cursor}</button>
    <button class="tool-btn" data-tool="pan" title="Pan">${ICONS.pan}</button>
    <button class="tool-btn" data-tool="draw" title="Measure / Draw">${ICONS.draw}</button>
    <div class="tool-sep"></div>
    <button class="tool-btn" id="btnLayersToggle" title="Layer List">${ICONS.layers}</button>
  `;
  mapWrap.appendChild(toolbar);
  toolbar.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click', ()=>{
    toolbar.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active', x===b));
  }));
  document.getElementById('btnLayersToggle').addEventListener('click', ()=>{
    document.getElementById('panelLayers')?.scrollIntoView({behavior:'smooth', block:'center'});
  });

  const basemapWrap = document.createElement('div');
  basemapWrap.className = 'map-overlay basemap-float';
  basemapWrap.innerHTML = `
    <select class="basemap-select" id="basemapSelect">
      <option value="satellite" selected>Satellite</option>
      <option value="hybrid">Hybrid</option>
      <option value="streets-navigation-vector">Streets</option>
      <option value="dark-gray-vector">Dark Gray</option>
      <option value="oceans">Oceans</option>
    </select>`;
  mapWrap.appendChild(basemapWrap);

  const legend = document.createElement('div');
  legend.className = 'map-overlay legend-float';
  legend.innerHTML = `
    <span class="legend-item"><span class="legend-swatch" style="background:#22c55e"></span>Underway</span>
    <span class="legend-item"><span class="legend-swatch" style="background:#f59e0b"></span>Awaiting / Berthing</span>
    <span class="legend-item"><span class="legend-swatch" style="background:#a78bfa"></span>Moored</span>
  `;
  mapWrap.appendChild(legend);

  const statusBar = document.createElement('div');
  statusBar.className = 'map-overlay map-status';
  statusBar.innerHTML = `<span class="pulse"></span><span id="mapStatusText">Loading web map…</span>`;
  statusBar.classList.add('show');
  mapWrap.appendChild(statusBar);

  let mapReady = false;
  try{
    await mapEl.viewOnReady();
    mapReady = true;
    document.getElementById('mapStatusText').textContent = 'Live AIS feed connected';
    setTimeout(()=>statusBar.classList.remove('show'), 2200);
  }catch(err){
    console.error('WebMap failed to load:', err);
    document.getElementById('mapStatusText').textContent = 'Web map unavailable — showing operational chrome only';
    showToast('Could not load the configured web map (item-id ' + WEBMAP_ID.slice(0,8) + '…). Verify the item is shared publicly or that you are signed in to the org, then reload.', 'error');
  }

  basemapWrap.querySelector('#basemapSelect').addEventListener('change', e=>{
    if(mapEl.map) mapEl.map.basemap = e.target.value;
  });

  if(!mapReady) return { mapEl, mapReady:false };

  const [ Graphic, GraphicsLayer, Point, Polyline, Polygon, TextSymbol ] = await $arcgis.import([
    "@arcgis/core/Graphic.js",
    "@arcgis/core/layers/GraphicsLayer.js",
    "@arcgis/core/geometry/Point.js",
    "@arcgis/core/geometry/Polyline.js",
    "@arcgis/core/geometry/Polygon.js",
    "@arcgis/core/symbols/TextSymbol.js",
  ]);

  const view = mapEl.view;
  const center = view.center;
  const sr = center.spatialReference;

  function offsetPoint(dxKm, dyKm){
    const dLat = dyKm/111.32;
    const dLon = dxKm/(111.32*Math.cos(center.latitude*Math.PI/180));
    return new Point({ longitude: center.longitude+dLon, latitude: center.latitude+dLat, spatialReference: sr });
  }

  const bathyLayer    = new GraphicsLayer({ title:'Bathymetry', id:'bathy', visible:false });
  const weatherLayer  = new GraphicsLayer({ title:'Weather Layer', id:'weather', visible:false });
  const vesselsLayer  = new GraphicsLayer({ title:'Live AIS Feed', id:'live-ais' });
  const tracksLayer   = new GraphicsLayer({ title:'Vessel Tracks', id:'tracks' });
  const berthsLayer   = new GraphicsLayer({ title:'Berths', id:'berths' });
  const anchorageLayer= new GraphicsLayer({ title:'Anchorage Area', id:'anchorage' });
  const channelLayer  = new GraphicsLayer({ title:'Approach Channel', id:'channel' });
  // bathymetry sits beneath everything; weather sits just above the channel but below vessels
  mapEl.map.addMany([bathyLayer, channelLayer, weatherLayer, anchorageLayer, tracksLayer, berthsLayer, vesselsLayer]);

  /* --- bathymetry: depth contour bands fanning out from the berth line into open water --- */
  function arcPoints(centerDx, centerDy, radiusKm, startDeg, endDeg, steps){
    const pts = [];
    for(let i=0;i<=steps;i++){
      const t = startDeg + (endDeg-startDeg)*(i/steps);
      const rad = t*Math.PI/180;
      const p = offsetPoint(centerDx + radiusKm*Math.cos(rad), centerDy + radiusKm*Math.sin(rad)*0.6);
      pts.push([p.longitude, p.latitude]);
    }
    return pts;
  }
  function buildBathymetry(){
    const depths = [5, 10, 15, 20, 25, 30];
    depths.forEach((depth, idx)=>{
      const radius = 2.2 + idx*1.9;
      const path = arcPoints(3.0, 0, radius, 95, 265, 28);
      bathyLayer.add(new Graphic({
        geometry: new Polyline({ paths:[path], spatialReference:sr }),
        symbol:{ type:'simple-line', color:[56,189,248, Math.min(0.18 + idx*0.07, 0.6)], width:1, style:'dot' }
      }));
      const mid = path[Math.floor(path.length*0.42)];
      bathyLayer.add(new Graphic({
        geometry: new Point({ longitude:mid[0], latitude:mid[1], spatialReference:sr }),
        symbol: new TextSymbol({ text:`-${depth}m`, color:'#7dd3fc', haloColor:[7,13,23,0.85], haloSize:1.5, font:{size:8.5,weight:'bold'} })
      }));
    });
  }
  buildBathymetry();

  /* --- weather: wind direction glyphs + a translucent conditions zone over open water --- */
  function buildWeatherLayer(){
    const zonePts = [ offsetPoint(-8.5,6.5), offsetPoint(2.2,6.5), offsetPoint(2.2,-5.5), offsetPoint(-8.5,-5.5) ].map(p=>[p.longitude,p.latitude]);
    zonePts.push(zonePts[0]);
    weatherLayer.add(new Graphic({
      geometry: new Polygon({ rings:[zonePts], spatialReference:sr }),
      symbol:{ type:'simple-fill', color:[56,189,248,0.05], outline:{ color:[56,189,248,0.35], width:1, style:'dash' } }
    }));
    // wind blows FROM the southwest TOWARD the northeast -> marker heading ~45deg
    const windPts = [[-6.5,4.6],[-3.4,5.1],[-0.6,3.6],[-6.2,-1.2],[-3.2,-1.8],[-0.4,-3.4]];
    windPts.forEach(([dx,dy])=>{
      weatherLayer.add(new Graphic({
        geometry: offsetPoint(dx,dy),
        symbol:{ type:'simple-marker', style:'triangle', size:9, angle:45, color:[56,189,248,0.85], outline:{color:'#0a1422',width:0.8} }
      }));
    });
    weatherLayer.add(new Graphic({
      geometry: offsetPoint(-7.2, 7.1),
      symbol: new TextSymbol({ text:'Wind 18 km/h SW · Wave 1.2 m', color:'#7dd3fc', haloColor:[7,13,23,0.85], haloSize:1.5, font:{size:9,weight:'bold'}, horizontalAlignment:'left' })
    }));
  }
  buildWeatherLayer();

  /* --- approach channel (dashed line vessels -> berths) --- */
  const channelPath = [
    offsetPoint(-6.5, -3.2), offsetPoint(-3.5,-1.0), offsetPoint(-0.5, 0.4), offsetPoint(2.0, 0.0)
  ].map(p=>[p.longitude,p.latitude]);
  channelLayer.add(new Graphic({
    geometry: new Polyline({ paths:[channelPath], spatialReference:sr }),
    symbol:{ type:'simple-line', color:[56,189,248,0.65], width:1.6, style:'dash' }
  }));
  channelLayer.add(new Graphic({
    geometry: offsetPoint(-0.2, 1.3),
    symbol: new TextSymbol({ text:'Approach Channel', color:'#38bdf8', haloColor:[7,13,23,0.9], haloSize:2, font:{size:10,weight:'bold'} })
  }));

  /* --- anchorage area --- */
  anchorageLayer.add(new Graphic({
    geometry: offsetPoint(-2.5, 6.0),
    symbol:{ type:'simple-marker', style:'diamond', size:11, color:[245,158,11,0.85], outline:{color:'#fff7e6',width:1} }
  }));
  anchorageLayer.add(new Graphic({
    geometry: offsetPoint(-2.5, 6.55),
    symbol: new TextSymbol({ text:'Anchorage Area', color:'#f59e0b', haloColor:[7,13,23,0.9], haloSize:2, font:{size:10.5,weight:'bold'} })
  }));

  /* --- berths --- */
  berths.forEach(b=>{
    const p = offsetPoint(3.2, b.dy);
    berthsLayer.add(new Graphic({
      geometry: p, attributes:{ berthId:b.id },
      symbol:{ type:'simple-marker', style:'square', size:13, color:berthStatusColor[b.status], outline:{color:'#0a1422',width:1.4} }
    }));
    berthsLayer.add(new Graphic({
      geometry: offsetPoint(3.55, b.dy),
      symbol: new TextSymbol({
        text:`Berth ${b.id}\n${b.status[0].toUpperCase()+b.status.slice(1)}`,
        color:'#e8edf4', haloColor:[7,13,23,0.9], haloSize:2,
        font:{size:9.5,weight:'bold'}, horizontalAlignment:'left'
      })
    }));
  });

  /* --- vessels (rebuildable for filtering) --- */
  function buildVesselGraphics(){
    vesselsLayer.removeAll();
    tracksLayer.removeAll();
    vessels.forEach(v=>{
      const p = offsetPoint(v.dx, v.dy);
      const isSel = v.id === selectedVesselId;
      const color = isSel ? '#fbbf24' : (statusColor[v.status] || '#22c55e');

      // track / heading tail
      const tail = offsetPoint(v.dx - Math.sin(v.heading*Math.PI/180)*1.4, v.dy - Math.cos(v.heading*Math.PI/180)*1.4);
      tracksLayer.add(new Graphic({
        geometry: new Polyline({ paths:[[ [tail.longitude,tail.latitude],[p.longitude,p.latitude] ]], spatialReference:sr }),
        symbol:{ type:'simple-line', color:[140,170,210,0.5], width:1.2, style:'short-dash' }
      }));

      vesselsLayer.add(new Graphic({
        geometry:p, attributes:{ vesselId:v.id },
        symbol:{
          type:'simple-marker', style:'triangle', size: isSel?16:13,
          color, angle:v.heading,
          outline:{ color: isSel ? '#1a1200' : '#0a1422', width: isSel?1.6:1.2 }
        }
      }));
      vesselsLayer.add(new Graphic({
        geometry: offsetPoint(v.dx+0.25, v.dy-0.45),
        attributes:{ vesselId:v.id, isLabel:true },
        symbol: new TextSymbol({
          text:`${v.name}\n${v.speed.toFixed(1)} kn`,
          color: isSel ? '#fbbf24' : '#cfe0ff', haloColor:[7,13,23,0.9], haloSize:2,
          font:{size: isSel?10:9, weight:'bold'}, horizontalAlignment:'left'
        })
      }));
    });
  }
  buildVesselGraphics();

  // fit view to show the simulated traffic + berths the first time
  try{
    const pts = vessels.map(v=>offsetPoint(v.dx,v.dy)).concat(berths.map(b=>offsetPoint(3.2,b.dy)));
    const lons = pts.map(p=>p.longitude), lats = pts.map(p=>p.latitude);
    view.goTo({
      target:{ xmin:Math.min(...lons)-0.01, ymin:Math.min(...lats)-0.01, xmax:Math.max(...lons)+0.01, ymax:Math.max(...lats)+0.01, spatialReference:sr }
    }, { duration:900 });
  }catch(e){ /* non-fatal */ }

  // click selection
  view.on('click', (evt)=>{
    view.hitTest(evt).then(res=>{
      const hit = res.results.find(r=>r.graphic && r.graphic.attributes && r.graphic.attributes.vesselId);
      if(hit){
        selectedVesselId = hit.graphic.attributes.vesselId;
        buildVesselGraphics();
        renderSelectedVessel();
      }
    });
  });

  // expose pan + filter hooks used by sidebar logic
  window.__panToVessel = (v, rebuild)=>{
    if(rebuild) buildVesselGraphics();
    const p = offsetPoint(v.dx, v.dy);
    view.goTo({ target:p, scale: Math.min(view.scale, 60000) }, { duration:700 }).catch(()=>{});
  };
  window.__applyVesselFilters = (predicate)=>{
    vesselsLayer.graphics.forEach(g=>{
      const v = vessels.find(x=>x.id===g.attributes?.vesselId);
      g.visible = v ? predicate(v) : true;
    });
  };

  // layer toggles
  window.__mapLayers = { 'live-ais':vesselsLayer, tracks:tracksLayer, berths:berthsLayer, anchorage:anchorageLayer, channel:channelLayer, bathy:bathyLayer, weather:weatherLayer };

  return { mapEl, view, mapReady:true };
}

function toggleMapLayer(id, visible){
  const layer = window.__mapLayers && window.__mapLayers[id];
  if(layer) layer.visible = visible;
}

function panToVessel(v){
  if(window.__panToVessel) window.__panToVessel(v, false);
}

/* ===================== BOOT ===================== */
renderLeftSidebar();
renderRightSidebar('live');
renderMatrix();
renderKpis();
renderOptimizationPane();
initMap();