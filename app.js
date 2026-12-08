/* ==========================================================================
   GHU-2 Presentation Hub — Purdue ENGR 13100 Team 29
   Streamlined slide order, 3-block speaker pages, and 6-minute timer.
   ========================================================================== */

(() => {
  "use strict";

  const TOTAL_SECONDS = 360;

  const SPEAKERS = {
    thomas: {
      id: "thomas",
      order: 1,
      name: "Thomas Czerwinski",
      shortName: "Thomas",
      colorClass: "speaker-thomas",
      colorHex: "#3B82F6",
      slidesLabel: "Slides 1 & 2",
      timeRange: "0:00 – 1:40",
      sayOutLoud: [
        "<strong>Slide 1 (The Problem):</strong> GHU-1's main CO2 sensor froze at a low reading (<code>430 ppm</code>), tricking it into over-pumping CO2 until the code crashed, the heater shut off, and the lettuce froze.",
        "<strong>Slide 2 (Hardware Choice):</strong> We chose Aerogel walls (cuts night heat loss in half) and a lighter <code>2000 W</code> heater instead of the heavy <code>3000 W</code> option.",
        "<strong>Slide 2 (WDM Winner):</strong> Our design won our Weighted Decision Matrix <code>4.80</code> to <code>2.75</code> and stayed <code>41.5 kg</code> under the <code>600 kg</code> weight limit."
      ],
      notecard: [
        "<strong>GHU-1 crash:</strong> CO2 stuck at <code>430 ppm</code> &rarr; <code>&gt;5,000 ppm</code> for <code>5,600+ min</code> &rarr; cabin dropped to <code>-50 °C</code> (<code>&lt;5 °C</code> for <code>2 hrs</code>).",
        "<strong>WDM Score:</strong> <code>4.80</code> vs. <code>2.75</code> (final scores only).",
        "<strong>Total Launch Mass:</strong> <code>558.51 kg / 600.0 kg max</code> (<code>345.60 kg</code> Aerogel + <code>6.00 kg</code> heater + <code>206.91 kg</code> storm battery).",
        "<strong>Your M4 tune:</strong> Lowered CO2 sensor gap limit from <code>200</code> to <code>150 ppm</code> &rarr; CO2 in-band rose to <code>85.5%–92.9%</code>."
      ]
    },
    andres: {
      id: "andres",
      order: 2,
      name: "Andres Caillaux",
      shortName: "Andres",
      colorClass: "speaker-andres",
      colorHex: "#10B981",
      slidesLabel: "Slides 3 & 5",
      timeRange: "1:40 – 2:35 & 3:30 – 4:25",
      sayOutLoud: [
        "<strong>Slide 3 (How the Code Works):</strong> Every 60 seconds, our code checks the sensors and updates all four actuators (CO2 valve, LEDs, heater, pump) while saving 5 values in memory so runs are repeatable.",
        "<strong>Slide 3 (Best Design Choices):</strong> Separating a frozen sensor from a drifting sensor, using anti-windup PI heating without noisy derivative control, and shutting off the CO2 valve at <code>980 ppm</code> for crew safety.",
        "<strong>Slide 5 (CO2 Proof):</strong> On the graph, cyan bands are K30 freezes and red bands are SCD41 drifts—our code ignored both broken sensors and kept actual CO2 inside <code>800–1000 ppm</code>."
      ],
      notecard: [
        "<strong>CO2 Sensor Rule:</strong> If gap <code>&gt; 150 ppm</code> AND K30 is stuck for <code>&ge; 2 min</code> &rarr; use SCD41. If gap <code>&gt; 150 ppm</code> while K30 is moving &rarr; SCD41 is drifting, use K30. Otherwise &rarr; average both.",
        "<strong>Commissioning faults caught:</strong> <code>2</code> K30 freezes (<code>1209.8</code> &amp; <code>408.9 ppm</code>) + <code>9</code> SCD41 drifts (up to <code>400 ppm</code> off).",
        "<strong>CO2 Performance:</strong> <code>81.5%–93.4%</code> in <code>800–1000 ppm</code> (needed <code>&ge; 65%</code>), hard shutoff at <code>&ge; 980 ppm</code>, <code>0</code> unsafe events (<code>&ge; 5000 ppm</code>).",
        "<strong>Your M4 tune:</strong> Lowered heater gain <code>Kp_T</code> from <code>20</code> to <code>15</code> &rarr; cut simulator temp error from <code>0.18 °C</code> to <code>0.15 °C</code>."
      ]
    },
    nick: {
      id: "nick",
      order: 3,
      name: "Nick Roesset",
      shortName: "Nick",
      colorClass: "speaker-nick",
      colorHex: "#F59E0B",
      slidesLabel: "Slide 4",
      timeRange: "2:35 – 3:30",
      sayOutLoud: [
        "<strong>Slide 4 (Acceptance Results):</strong> Our controller passed all <code>11</code> acceptance checks across every test seed and kept the lettuce alive for all <code>30</code> days.",
        "<strong>Slide 4 (Dust-Storm Temp):</strong> Point to the orange storm bar (Sols 17–19)—even when a dust storm blocked <code>97%</code> of sunlight, our grow lights kept canopy light above <code>150</code> and our heater held <code>23 °C</code> day / <code>18 °C</code> night."
      ],
      notecard: [
        "<strong>Scoreboard:</strong> <code>11/11</code> checks passed | <code>30/30</code> sols survived (needed <code>&ge; 28/30</code>).",
        "<strong>Temperature:</strong> <code>~0.15 °C</code> simulator MAE (<code>&lt; 2.5 °C</code> limit) | <code>99.77%</code> of ticks within <code>±2 °C</code> of target.",
        "<strong>Grow LEDs:</strong> Daytime boost <code>0.8 * (250 - PAR)</code>, <code>0%</code> at night, capped at <code>30%</code> if temp <code>&gt; 28 °C</code> so lights don't overheat the cabin.",
        "<strong>Your M4 tune:</strong> Cut K30 freeze wait time from <code>3</code> ticks down to <code>2</code> ticks &rarr; caught freezes 1 minute faster (<code>85.9%–93.0%</code> CO2 in-band)."
      ]
    },
    connor: {
      id: "connor",
      order: 4,
      name: "Connor Brodsky",
      shortName: "Connor",
      colorClass: "speaker-connor",
      colorHex: "#8B5CF6",
      slidesLabel: "Slides 6 & 7",
      timeRange: "4:25 – 6:00",
      sayOutLoud: [
        "<strong>Slide 6 (Humidity Recommendation):</strong> The client asked for <code>40–60%</code> humidity, but GHU-2 has no dehumidifier or vent and watering adds moisture—so our pump pauses watering above <code>62% RH</code> (unless the soil gets too dry) and hits <code>~49.6%</code> in-band, nearly double the <code>25%</code> requirement.",
        "<strong>Slide 7 (What We Learned):</strong> (1) Problem takeaway: machines affect each other in a sealed room (lights add heat, water adds humidity). (2) Process takeaway: testing changes across multiple random seeds caught bad ideas early."
      ],
      notecard: [
        "<strong>Humidity:</strong> <code>~49.6%</code> of ticks in <code>40–60% RH</code> (needed <code>&ge; 25%</code>). Recommendation: keep <code>&ge; 25%</code> target unless Mission Control adds a dehumidifier.",
        "<strong>Pump Rules:</strong> <code>80%</code> pump if soil <code>&lt; 0.16</code> (drought protection), <code>40%</code> if soil <code>&lt; 0.25</code> AND RH <code>&le; 62%</code>, <code>0%</code> otherwise.",
        "<strong>Your M4 tune (great Q&amp;A example):</strong> Tested raising heater <code>Kp_T</code> from <code>20</code> to <code>25</code> &rarr; sensor noise made temp error worse (<code>0.18 °C</code> &rarr; <code>0.23 °C</code>), so reverted back to <code>20</code>."
      ]
    }
  };

  const SLIDES = [
    {
      num: 1,
      speaker: "thomas",
      startSec: 0,
      endSec: 50,
      durationSec: 50,
      timeRange: "0:00–0:50",
      shortTitle: "The Problem",
      title: "Slide 1 — The Problem",
      cues: [
        "GHU-1's main CO2 sensor froze at 430 ppm, tricking it into pumping too much CO2 (>5,000 ppm for 5,600+ min).",
        "When it unfroze, the code crashed, shut off the heater, and froze the lettuce at -50 °C.",
        "GHU-2 fixes both with dual-sensor CO2 checking, a 980 ppm shutoff, and Aerogel insulation."
      ]
    },
    {
      num: 2,
      speaker: "thomas",
      startSec: 50,
      endSec: 100,
      durationSec: 50,
      timeRange: "0:50–1:40",
      shortTitle: "Hardware & WDM Choice",
      title: "Slide 2 — Hardware & WDM Choice",
      cues: [
        "Aerogel walls (cuts night heat loss in half) + a lighter 2000 W heater beat the heavy 3000 W option.",
        "Won our Weighted Decision Matrix 4.80 to 2.75 (final scores only).",
        "Total launch mass is 558.51 kg — 41.5 kg under the 600 kg limit."
      ]
    },
    {
      num: 3,
      speaker: "andres",
      startSec: 100,
      endSec: 155,
      durationSec: 55,
      timeRange: "1:40–2:35",
      shortTitle: "How the Code Works",
      title: "Slide 3 — How the Code Works",
      cues: [
        "Every 60 seconds, our code checks sensors and updates all 4 actuators while saving 5 values in memory.",
        "Best design choices: separating frozen vs. drifting CO2 sensors, anti-windup PI heating, and a 980 ppm valve shutoff.",
        "Gap > 150 ppm + K30 stuck ≥ 2 min → SCD41; moving K30 → K30."
      ]
    },
    {
      num: 4,
      speaker: "nick",
      startSec: 155,
      endSec: 210,
      durationSec: 55,
      timeRange: "2:35–3:30",
      shortTitle: "Scoreboard & Storm Temp",
      title: "Slide 4 — Scoreboard & Storm Temp",
      cues: [
        "Passed 11/11 acceptance checks across every test seed with 30/30 days crop survival.",
        "Point to the orange storm bar (Sols 17–19): even with 97% sunlight blocked, LEDs stayed > 150 and temp held 23 °C day / 18 °C night."
      ]
    },
    {
      num: 5,
      speaker: "andres",
      startSec: 210,
      endSec: 265,
      durationSec: 55,
      timeRange: "3:30–4:25",
      shortTitle: "CO2 Sensor-Fault Proof",
      title: "Slide 5 — CO2 Sensor-Fault Proof",
      cues: [
        "Cyan bands = K30 freezes; red bands = SCD41 drifts.",
        "Our code ignored both broken sensors (2 freezes, 9 drifts) and kept real CO2 in 800–1000 ppm (81.5%–93.4%) with 0 unsafe events."
      ]
    },
    {
      num: 6,
      speaker: "connor",
      startSec: 265,
      endSec: 315,
      durationSec: 50,
      timeRange: "4:25–5:15",
      shortTitle: "Humidity Recommendation",
      title: "Slide 6 — Humidity Recommendation",
      cues: [
        "Client asked for 40–60% RH, but GHU-2 has no dehumidifier or vent and watering adds moisture.",
        "Pausing the pump above 62% RH (unless soil < 0.16) hits ~49.6% in-band — nearly double the 25% target."
      ]
    },
    {
      num: 7,
      speaker: "connor",
      startSec: 315,
      endSec: 360,
      durationSec: 45,
      timeRange: "5:15–6:00",
      shortTitle: "What We Learned",
      title: "Slide 7 — What We Learned",
      cues: [
        "Problem takeaway: machines affect each other in a sealed room (lights add heat, water adds humidity).",
        "Process takeaway: testing changes across multiple random seeds caught bad ideas early (e.g., reverting Kp_T = 25)."
      ]
    }
  ];

  const QNA_FLASHCARDS = [
    {
      id: "Q1",
      speaker: "andres",
      owner: "Andres",
      q: "1. How does your controller pick which CO2 sensor to trust?",
      a: "If the sensors disagree by > 150 ppm AND the K30 is stuck at the same value for ≥ 2 min, K30 is frozen so we use SCD41. If they disagree by > 150 ppm while K30 is moving, SCD41 is drifting so we trust K30 (otherwise we average both)."
    },
    {
      id: "Q2",
      speaker: "andres",
      owner: "Andres / Thomas",
      q: "2. Why PI heater instead of PID, and how do you prevent windup?",
      a: "DHT22 temperature readings have noise, and PID's derivative term amplifies that noise into heater chatter. Our PI controller stops integrating temp error whenever the raw heater command saturates (< 0% or > 100%)."
    },
    {
      id: "Q3",
      speaker: "thomas",
      owner: "Thomas",
      q: "3. How did you get 558.51 kg launch mass?",
      a: "345.60 kg Aerogel glazing (8.0 kg/m² × 43.2 m²) + 6.00 kg 2000 W heater + 206.91 kg battery sized to the worst dust-storm day (20.691 kWh on Seed 7 Sol 10) = 558.51 kg (41.49 kg under 600 kg)."
    },
    {
      id: "Q4",
      speaker: "connor",
      owner: "Connor",
      q: "4. Why couldn't humidity stay in 40–60% all the time?",
      a: "GHU-2 has no dehumidifier or vent, and irrigation adds moisture continuously. Locking out watering above 62% RH (unless soil < 0.16) achieves ~49.6% in-band, nearly double the ≥ 25% benchmark."
    }
  ];

  let activeTab = "master";
  let timerSec = 0;
  let timerRunning = false;
  let timerInterval = null;
  const revealedFlashcards = new Set();

  const tabContentEl = document.getElementById("tabContent");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const jumpButtons = document.querySelectorAll("[data-jump-tab]");
  const miniTimerBar = document.getElementById("miniTimerBar");
  const miniTimerDot = document.getElementById("miniTimerDot");
  const miniTimerClock = document.getElementById("miniTimerClock");
  const miniTimerSpeaker = document.getElementById("miniTimerSpeaker");
  const miniTimerAlert = document.getElementById("miniTimerAlert");
  const miniToggleBtn = document.getElementById("miniToggleBtn");
  const miniJumpTimerBtn = document.getElementById("miniJumpTimerBtn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function fmtTime(sec) {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function getSlideAtTime(sec) {
    for (let i = 0; i < SLIDES.length; i++) {
      if (sec < SLIDES[i].endSec) return SLIDES[i];
    }
    return SLIDES[SLIDES.length - 1];
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").trim();
  }

  function renderSlideMockup(slideNum) {
    switch (slideNum) {
      case 1:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">01 • THE PROBLEM</div>
              <h4 class="mock-title">GHU-1 Failure vs. GHU-2</h4>
            </div>
            <div class="mock-two-col">
              <div class="mock-col">
                <div class="mock-col-h bad">GHU-1 Failure</div>
                <ul class="mock-list">
                  <li><strong>K30 Froze:</strong> Stuck at 430 ppm.</li>
                  <li><strong>CO2 Spike:</strong> &gt;5,000 ppm (5,600+ min).</li>
                  <li><strong>Crash:</strong> Heater shut off at night.</li>
                  <li><strong>Froze:</strong> Cabin hit -50 °C.</li>
                </ul>
              </div>
              <div class="mock-col">
                <div class="mock-col-h good">GHU-2 Fixes</div>
                <ul class="mock-list">
                  <li><strong>CO2 Check:</strong> Freeze vs. drift rule.</li>
                  <li><strong>Shutoff:</strong> Valve locks at 980 ppm.</li>
                  <li><strong>Aerogel:</strong> Cuts heat loss 50%.</li>
                  <li><strong>PI Heater:</strong> No post-night overshoot.</li>
                </ul>
              </div>
            </div>
          </div>`;

      case 2:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">02 • HARDWARE &amp; WDM</div>
              <h4 class="mock-title">Selected Hardware &amp; WDM Result</h4>
            </div>
            <div class="mock-kpi-row">
              <div class="mock-kpi">
                <div class="mock-kpi-num accent">4.80</div>
                <div class="mock-kpi-lbl">WDM Winner</div>
                <div class="mock-kpi-sub">vs. 2.75</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">558.51 kg</div>
                <div class="mock-kpi-lbl">Launch Mass</div>
                <div class="mock-kpi-sub">41.5 kg &lt; 600 kg</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">0.30</div>
                <div class="mock-kpi-lbl">Aerogel U</div>
                <div class="mock-kpi-sub">345.6 + 206.9 kg</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">2000 W</div>
                <div class="mock-kpi-lbl">PI Heater</div>
                <div class="mock-kpi-sub">6.00 kg</div>
              </div>
            </div>
            <div class="mock-banner">
              Aerogel glazing + 2000 W PI heater beat Twin-Wall + 3000 W PID (4.80 vs. 2.75).
            </div>
          </div>`;

      case 3:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">03 • CONTROL ARCHITECTURE</div>
              <h4 class="mock-title">60s Control Tick Flowchart</h4>
            </div>
            <div class="mock-flow-row">
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 1</div>
                <div class="mock-step-name">CO2 Valve</div>
                <div class="mock-step-desc">Freeze/drift check; 980 ppm off.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 2</div>
                <div class="mock-step-name">Grow LEDs</div>
                <div class="mock-step-desc">PAR → 250; 30% cap &gt; 28 °C.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 3</div>
                <div class="mock-step-name">Heater PI</div>
                <div class="mock-step-desc">23 °C day / 18 °C night.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 4</div>
                <div class="mock-step-name">Water Pump</div>
                <div class="mock-step-desc">Dry soil &amp; RH ≤ 62%.</div>
              </div>
            </div>
            <div class="mock-banner">
              5 Saved State Keys:
              <div class="mock-state-keys">
                <span class="mock-key">temp_integral</span>
                <span class="mock-key">low_light_accum_min</span>
                <span class="mock-key">k30_prev</span>
                <span class="mock-key">k30_stuck_count</span>
                <span class="mock-key">co2_integral</span>
              </div>
            </div>
          </div>`;

      case 4:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">04 • ACCEPTANCE &amp; STORM TEMP</div>
              <h4 class="mock-title">11/11 Checks &amp; Dust-Storm Temp</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot1_temperature_tracking.png" data-zoom-title="Plot 1: Temperature Tracking vs. Sol (Seed 42)">
              <img src="./plot1_temperature_tracking.png" alt="Temperature tracking across 30 sols showing 23C day and 18C night with dust storm band" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>11 / 11</strong><span>All Seeds</span></div>
              <div class="mock-score-pill"><strong>30 / 30</strong><span>Sols Alive</span></div>
              <div class="mock-score-pill"><strong>~0.15 °C</strong><span>Sim MAE</span></div>
              <div class="mock-score-pill"><strong>99.77%</strong><span>Within ±2 °C</span></div>
            </div>
          </div>`;

      case 5:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">05 • CO2 FAULT PROOF</div>
              <h4 class="mock-title">CO2 Sensor-Fault Rejection</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot2_co2_sensor_faults.png" data-zoom-title="Plot 2: CO2 Concentration and Sensor Fault Windows (Seed 42)">
              <img src="./plot2_co2_sensor_faults.png" alt="CO2 concentration showing K30 freeze windows and SCD41 drift windows ignored" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>2 Freezes</strong><span>K30 Ignored</span></div>
              <div class="mock-score-pill"><strong>9 Drifts</strong><span>SCD41 Ignored</span></div>
              <div class="mock-score-pill"><strong>81.5–93.4%</strong><span>In 800–1000</span></div>
              <div class="mock-score-pill"><strong>0 Events</strong><span>≥ 5,000 ppm</span></div>
            </div>
          </div>`;

      case 6:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">06 • HUMIDITY RECOMMENDATION</div>
              <h4 class="mock-title">Relative Humidity Target</h4>
            </div>
            <div class="mock-three-col">
              <div class="mock-tri-card">
                <h5 style="color:#1e3a5f;">Client Ask</h5>
                <p>40–60% RH continuously.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#c2410c;">Hardware Limit</h5>
                <p>No dehumidifier or vent.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#0f766e;">Recommendation</h5>
                <p>Keep ≥ 25% target; 62% RH pump pause.</p>
              </div>
            </div>
            <div class="mock-banner">
              Result: ~49.6% of ticks in 40–60% RH (nearly double the 25% requirement).
            </div>
          </div>`;

      case 7:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">07 • WHAT WE LEARNED</div>
              <h4 class="mock-title">Problem &amp; Process Takeaways</h4>
            </div>
            <div class="mock-takeaway-list">
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-problem">PROBLEM</span>
                <span>Machines affect each other in a sealed room (lights add heat, water adds humidity).</span>
              </div>
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-process">PROCESS</span>
                <span>Testing changes across multiple random seeds caught bad ideas early (reverted <code>Kp_T = 25</code>).</span>
              </div>
            </div>
          </div>`;
      default:
        return "";
    }
  }

  function renderMasterTab() {
    const timelineBlocksHtml = SLIDES.map((s) => {
      const sp = SPEAKERS[s.speaker];
      const flexBasis = ((s.durationSec / TOTAL_SECONDS) * 100).toFixed(2);
      return `
        <button
          class="timeline-block ${sp.colorClass}"
          type="button"
          style="flex: ${s.durationSec} 1 ${flexBasis}%;"
          data-scroll-slide="${s.num}"
          title="Jump to Slide ${s.num}"
        >
          <div>
            <div class="timeline-block-top">
              <span class="timeline-slide-num">SLIDE ${s.num}</span>
              <span class="timeline-time">${s.timeRange}</span>
            </div>
            <div class="timeline-speaker">${sp.shortName.toUpperCase()}</div>
            <div class="timeline-topic">${s.shortTitle}</div>
          </div>
        </button>
      `;
    }).join("");

    const slidesHtml = SLIDES.map((s) => {
      const sp = SPEAKERS[s.speaker];
      return `
        <article id="slide-card-${s.num}" class="slide-card ${sp.colorClass}">
          <div class="slide-card-header">
            <div class="slide-card-badges">
              <span class="order-badge">SLIDE ${s.num}</span>
              <button class="badge badge-speaker ${sp.colorClass}" type="button" data-jump-tab="${sp.id}">
                <span class="badge-dot"></span>
                <span>${sp.shortName.toUpperCase()}</span>
              </button>
              <span class="badge badge-mono">${s.timeRange} (${s.durationSec}s)</span>
            </div>
          </div>

          <h3 class="slide-card-title">${s.title}</h3>

          <div class="slide-card-grid">
            <div>${renderSlideMockup(s.num)}</div>
            <div class="cues-box">
              <ul class="cues-list">
                ${s.cues.map((c) => `<li>${c}</li>`).join("")}
              </ul>
            </div>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="card timeline-card">
        <div class="timeline-bar" role="region" aria-label="6-minute presentation timeline">
          ${timelineBlocksHtml}
        </div>
      </section>

      <div class="slides-stack">
        ${slidesHtml}
      </div>
    `;
  }

  function renderSpeakerTab(speakerId) {
    const sp = SPEAKERS[speakerId];
    const ownedSlides = SLIDES.filter((s) => s.speaker === speakerId);
    const gridClass = ownedSlides.length === 1 ? "member-slide-grid single" : "member-slide-grid";

    const previewsHtml = ownedSlides.map((s) => `
      <div class="member-slide-item">
        <div class="member-slide-cap">
          <span>${s.title}</span>
          <span class="badge badge-mono">${s.timeRange} (${s.durationSec}s)</span>
        </div>
        ${renderSlideMockup(s.num)}
      </div>
    `).join("");

    return `
      <div class="member-blocks ${sp.colorClass}">
        <!-- Block 1: When You Speak & Your Slides -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">1</span>
              <span>When You Speak &amp; Your Slides</span>
            </h2>
            <button class="btn btn-sm" type="button" data-jump-timer="${ownedSlides[0].startSec}">Practice from ${fmtTime(ownedSlides[0].startSec)}</button>
          </div>
          <div class="member-meta-row">
            <span class="badge badge-speaker ${sp.colorClass}"><span class="badge-dot"></span>${sp.name}</span>
            <span class="badge">${sp.slidesLabel}</span>
            <span class="badge badge-mono">${sp.timeRange}</span>
          </div>
          <div class="${gridClass}">
            ${previewsHtml}
          </div>
        </section>

        <!-- Block 2: What to Say Out Loud -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">2</span>
              <span>What to Say Out Loud</span>
            </h2>
          </div>
          <ul class="say-list">
            ${sp.sayOutLoud.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </section>

        <!-- Block 3: Numbers for Your Notecard -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">3</span>
              <span>Numbers for Your Notecard</span>
            </h2>
            <button class="btn btn-sm btn-copy" type="button" data-copy-notecard="${sp.id}">Copy Notecard</button>
          </div>
          <ul class="notecard-list">
            ${sp.notecard.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </section>
      </div>
    `;
  }

  function renderQaTimerTab() {
    const activeSlide = getSlideAtTime(timerSec);
    const activeSpeaker = SPEAKERS[activeSlide.speaker];
    const nextSlide = activeSlide.num < 7 ? SLIDES[activeSlide.num] : null;
    const secLeftInBlock = Math.max(0, activeSlide.endSec - timerSec);
    const isOvertime = timerSec >= TOTAL_SECONDS;
    const isHandoffWarn = !isOvertime && secLeftInBlock <= 10 && secLeftInBlock > 2;
    const isHandoffNow = !isOvertime && secLeftInBlock <= 2;

    let alertClass = "";
    let alertText = `Now: ${activeSpeaker.shortName} — ${activeSlide.title}`;
    if (isOvertime) {
      alertClass = "handoff-now";
      alertText = `6:00 Done (+${fmtTime(timerSec - TOTAL_SECONDS)}) — Open for Q&A`;
    } else if (isHandoffNow && nextSlide) {
      alertClass = "handoff-now";
      alertText = `HANDOFF NOW → ${SPEAKERS[nextSlide.speaker].shortName} (Slide ${nextSlide.num})`;
    } else if (isHandoffWarn && nextSlide) {
      alertClass = "warning";
      alertText = `${secLeftInBlock}s left → Next: ${SPEAKERS[nextSlide.speaker].shortName} (Slide ${nextSlide.num})`;
    }

    const segmentsHtml = SLIDES.map((s) => {
      const sp = SPEAKERS[s.speaker];
      const isCurrent = !isOvertime && s.num === activeSlide.num;
      const isDone = timerSec >= s.endSec;
      let fillPct = 0;
      if (isDone) fillPct = 100;
      else if (isCurrent) fillPct = ((timerSec - s.startSec) / s.durationSec) * 100;

      return `
        <button
          class="timer-seg ${sp.colorClass} ${isCurrent ? "active" : ""} ${isDone ? "completed" : ""}"
          type="button"
          style="flex: ${s.durationSec} 1 0;"
          data-jump-timer="${s.startSec}"
        >
          <div style="font-family:var(--font-mono);font-size:0.71rem;font-weight:800;color:var(--sp-color);">S${s.num} • ${s.timeRange}</div>
          <div style="font-size:0.78rem;font-weight:800;margin-top:2px;">${sp.shortName}</div>
          <div class="timer-seg-fill" style="width:${fillPct.toFixed(1)}%;"></div>
        </button>
      `;
    }).join("");

    const cardsHtml = QNA_FLASHCARDS.map((card) => {
      const sp = SPEAKERS[card.speaker];
      const isRevealed = revealedFlashcards.has(card.id);
      return `
        <article class="flashcard ${sp.colorClass} ${isRevealed ? "revealed" : ""}" data-flashcard="${card.id}" tabindex="0" role="button" aria-expanded="${isRevealed}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="badge badge-speaker ${sp.colorClass}">
              <span class="badge-dot"></span>${card.owner}
            </span>
            <span class="badge badge-mono flashcard-toggle-label">${isRevealed ? "Hide" : "Show"}</span>
          </div>
          <h4 class="flashcard-q">${card.q}</h4>
          <div class="flashcard-a">${card.a}</div>
        </article>
      `;
    }).join("");

    return `
      <section class="timer-console">
        <div class="timer-top-row">
          <div class="timer-clock-box">
            <span id="liveClock" class="timer-main-clock" style="color:${isOvertime ? "#fb7185" : activeSpeaker.colorHex};">${fmtTime(timerSec)}</span>
            <span class="timer-total-label">/ 6:00 • Left in slide: <strong>${fmtTime(secLeftInBlock)}</strong></span>
          </div>
          <div class="timer-controls">
            <button id="timerStartPauseBtn" class="btn btn-primary" type="button">${timerRunning ? "Pause" : (timerSec > 0 ? "Resume" : "Start")}</button>
            <button id="timerResetBtn" class="btn" type="button">Reset</button>
          </div>
        </div>

        <div class="handoff-alert-banner ${activeSpeaker.colorClass} ${alertClass}">
          <strong>${alertText}</strong>
          <span class="badge badge-mono">${activeSlide.timeRange}</span>
        </div>

        <div class="timer-segments" aria-label="Jump to slide block">
          ${segmentsHtml}
        </div>
      </section>

      <section>
        <div class="flashcards-header">
          <h2 style="margin:0;font-size:1.1rem;font-weight:800;">Top 4 Q&amp;A Flashcards</h2>
          <div style="display:flex;gap:8px;">
            <button id="revealAllBtn" class="btn btn-sm" type="button">Show All</button>
            <button id="hideAllBtn" class="btn btn-sm" type="button">Hide All</button>
          </div>
        </div>
        <div class="flashcards-grid">
          ${cardsHtml}
        </div>
      </section>
    `;
  }

  function updateMiniTimerBar() {
    const show = timerRunning || timerSec > 0;
    miniTimerBar.classList.toggle("visible", show);
    if (!show) return;

    const slide = getSlideAtTime(timerSec);
    const sp = SPEAKERS[slide.speaker];
    const secLeft = Math.max(0, slide.endSec - timerSec);
    const nextSlide = slide.num < 7 ? SLIDES[slide.num] : null;

    miniTimerDot.classList.toggle("paused", !timerRunning);
    miniTimerDot.style.background = sp.colorHex;
    miniTimerClock.textContent = `${fmtTime(timerSec)} / 6:00`;
    miniTimerClock.style.color = sp.colorHex;
    miniTimerSpeaker.textContent = `Slide ${slide.num}: ${sp.shortName}`;
    miniTimerSpeaker.style.borderColor = sp.colorHex;
    miniToggleBtn.textContent = timerRunning ? "Pause" : "Resume";

    if (timerSec >= TOTAL_SECONDS) {
      miniTimerAlert.textContent = "6:00 Done — Q&A";
      miniTimerAlert.style.color = "#fb7185";
    } else if (secLeft <= 10 && nextSlide) {
      miniTimerAlert.textContent = `Next: ${SPEAKERS[nextSlide.speaker].shortName} in ${secLeft}s`;
      miniTimerAlert.style.color = "#fbbf24";
    } else {
      miniTimerAlert.textContent = `${secLeft}s left`;
      miniTimerAlert.style.color = "var(--text-secondary)";
    }
  }

  function renderActiveTab() {
    let html = "";
    if (activeTab === "master") html = renderMasterTab();
    else if (activeTab === "qa") html = renderQaTimerTab();
    else if (SPEAKERS[activeTab]) html = renderSpeakerTab(activeTab);

    tabContentEl.innerHTML = html;

    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.tab === activeTab;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    updateMiniTimerBar();
  }

  function switchTab(tabId) {
    if (!tabId) return;
    activeTab = tabId;
    if (window.location.hash !== `#${tabId}`) {
      history.replaceState(null, "", `#${tabId}`);
    }
    renderActiveTab();
  }

  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    timerInterval = window.setInterval(() => {
      timerSec += 1;
      if (activeTab === "qa") renderActiveTab();
      else updateMiniTimerBar();
    }, 1000);
    if (activeTab === "qa") renderActiveTab();
    else updateMiniTimerBar();
  }

  function pauseTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (activeTab === "qa") renderActiveTab();
    else updateMiniTimerBar();
  }

  function resetTimer() {
    pauseTimer();
    timerSec = 0;
    if (activeTab === "qa") renderActiveTab();
    updateMiniTimerBar();
  }

  function copyNotecardText(speakerId, btnEl) {
    const sp = SPEAKERS[speakerId];
    if (!sp) return;
    const text = [
      `${sp.name.toUpperCase()} (${sp.slidesLabel} | ${sp.timeRange})`,
      ...sp.notecard.map((line) => `* ${stripHtml(line)}`)
    ].join("\n");

    const markCopied = () => {
      if (!btnEl) return;
      btnEl.textContent = "Copied!";
      btnEl.classList.add("copied");
      window.setTimeout(() => {
        btnEl.textContent = "Copy Notecard";
        btnEl.classList.remove("copied");
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        fallbackCopy(text);
        markCopied();
      });
    } else {
      fallbackCopy(text);
      markCopied();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore clipboard failure
    }
    document.body.removeChild(ta);
  }

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.jumpTab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  miniToggleBtn.addEventListener("click", () => {
    if (timerRunning) pauseTimer();
    else startTimer();
  });

  miniJumpTimerBtn.addEventListener("click", () => {
    switchTab("qa");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  tabContentEl.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-notecard]");
    if (copyBtn) {
      copyNotecardText(copyBtn.dataset.copyNotecard, copyBtn);
      return;
    }

    const scrollBtn = e.target.closest("[data-scroll-slide]");
    if (scrollBtn) {
      const target = document.getElementById(`slide-card-${scrollBtn.dataset.scrollSlide}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const jumpTabEl = e.target.closest("[data-jump-tab]");
    if (jumpTabEl) {
      switchTab(jumpTabEl.dataset.jumpTab);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const jumpTimerEl = e.target.closest("[data-jump-timer]");
    if (jumpTimerEl) {
      timerSec = Number(jumpTimerEl.dataset.jumpTimer) || 0;
      switchTab("qa");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const zoomEl = e.target.closest("[data-zoom-src]");
    if (zoomEl) {
      openLightbox(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomTitle || "Plot Preview");
      return;
    }

    if (e.target.id === "timerStartPauseBtn") {
      if (timerRunning) pauseTimer();
      else startTimer();
      return;
    }

    if (e.target.id === "timerResetBtn") {
      resetTimer();
      return;
    }

    if (e.target.id === "revealAllBtn") {
      QNA_FLASHCARDS.forEach((c) => revealedFlashcards.add(c.id));
      renderActiveTab();
      return;
    }

    if (e.target.id === "hideAllBtn") {
      revealedFlashcards.clear();
      renderActiveTab();
      return;
    }

    const flashcardEl = e.target.closest("[data-flashcard]");
    if (flashcardEl) {
      const id = flashcardEl.dataset.flashcard;
      if (revealedFlashcards.has(id)) revealedFlashcards.delete(id);
      else revealedFlashcards.add(id);
      const isNowRevealed = revealedFlashcards.has(id);
      flashcardEl.classList.toggle("revealed", isNowRevealed);
      flashcardEl.setAttribute("aria-expanded", String(isNowRevealed));
      const hintBadge = flashcardEl.querySelector(".flashcard-toggle-label");
      if (hintBadge) hintBadge.textContent = isNowRevealed ? "Hide" : "Show";
    }
  });

  tabContentEl.addEventListener("keydown", (e) => {
    const flashcardEl = e.target.closest("[data-flashcard]");
    if (flashcardEl && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      flashcardEl.click();
    }
  });

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash === "master" || initialHash === "qa" || SPEAKERS[initialHash]) {
    activeTab = initialHash;
  }

  renderActiveTab();
})();
