/* ==========================================================================
   GHU-2 Presentation Hub — Purdue ENGR 13100 Team 29
   Speaker order: Andres (S1) -> Thomas (S2,3,5) -> Nick (S4) -> Connor (S6,7)
   ========================================================================== */

(() => {
  "use strict";

  const TOTAL_SECONDS = 360;

  const SPEAKERS = {
    andres: {
      id: "andres",
      order: 1,
      name: "Andres Caillaux",
      shortName: "Andres",
      colorClass: "speaker-andres",
      colorHex: "#10B981",
      slidesLabel: "Slide 1",
      timeRange: "0:00 – 0:50",
      parts: [
        {
          label: "Slide 1: The Problem (0:00 – 0:50)",
          mainIdea: "Introduce our team, explain how a frozen CO2 sensor crashed the first greenhouse (GHU-1), and show how GHU-2 fixes it.",
          slideNums: [1]
        }
      ],
      notecard: [
        "<strong>GHU-1 freeze value:</strong> K30 stuck at <code>430 ppm</code> (below <code>800–1000 ppm</code> target).",
        "<strong>CO2 spike:</strong> <code>&gt; 5,000 ppm</code> crew toxicity limit for <code>5,600+ minutes</code>.",
        "<strong>Thermal crash:</strong> Cabin dropped to <code>-50 °C</code> (below <code>5 °C</code> lethal limit for <code>2 hours</code>).",
        "<strong>Handoff to Thomas:</strong> “Next, Thomas will walk through our hardware choice and how our code works.”"
      ]
    },
    thomas: {
      id: "thomas",
      order: 2,
      name: "Thomas Czerwinski",
      shortName: "Thomas",
      colorClass: "speaker-thomas",
      colorHex: "#3B82F6",
      slidesLabel: "Slides 2, 3 & 5",
      timeRange: "0:50 – 2:35 & 3:30 – 4:20",
      parts: [
        {
          label: "Part 1 — Slides 2 & 3 (0:50 – 2:35)",
          mainIdea: "Explain why we picked Aerogel walls + the 2000 W heater (Slide 2), and walk through how our 4 Python files run every 60 seconds (Slide 3).",
          slideNums: [2, 3]
        },
        {
          label: "Part 2 — Slide 5 (3:30 – 4:20)",
          mainIdea: "Explain how our code tells a frozen sensor apart from a drifting sensor, keeping CO2 safe and inside 800–1000 ppm.",
          slideNums: [5]
        }
      ],
      notecard: [
        "<strong>WDM Score:</strong> <code>4.80</code> vs. <code>2.75</code> (show final scores only, not the whole table).",
        "<strong>Total Launch Mass:</strong> <code>558.51 kg / 600.0 kg max</code> (<code>345.60 kg</code> Aerogel + <code>6.00 kg</code> heater + <code>206.91 kg</code> storm battery sized from <code>20.691 kWh</code> worst storm sol on Seed 7 Sol 10).",
        "<strong>Heater PI (<code>heater.py</code>):</strong> <code>Kp_T = 15</code>, <code>Ki_T = 0.025</code>, <code>~1,140 W</code> night demand (<code>43%</code> spare capacity on <code>2000 W</code> heater).",
        "<strong>CO2 Trust Rule (<code>co2.py</code> — top Q&amp;A question):</strong>",
        "sub:If gap <code>&gt; 150 ppm</code> AND K30 is unchanged for <code>&ge; 2 min</code> &rarr; K30 is frozen &rarr; use SCD41.",
        "sub:If gap <code>&gt; 150 ppm</code> while K30 is changing &rarr; SCD41 is drifting &rarr; use K30.",
        "sub:Otherwise &rarr; average both sensors.",
        "<strong>CO2 Results:</strong> Caught <code>2</code> K30 freezes (<code>1209.8</code> &amp; <code>408.9 ppm</code>) + <code>9</code> SCD41 drifts (up to <code>400 ppm</code> off); kept CO2 in <code>800–1000 ppm</code> for <code>81.5%–93.4%</code> of mission (needed <code>&ge; 65%</code>); <code>0</code> toxicity events (<code>&ge; 5000 ppm</code>).",
        "<strong>Your M4 tunes:</strong> Lowered CO2 gap limit (<code>diff_limit</code>) <code>200 &rarr; 150 ppm</code>, and Andres lowered heater <code>Kp_T</code> <code>20 &rarr; 15</code> (cutting temp error to <code>~0.15 °C</code>)."
      ]
    },
    nick: {
      id: "nick",
      order: 3,
      name: "Nicholas (Nick) Roesset",
      shortName: "Nick",
      colorClass: "speaker-nick",
      colorHex: "#F59E0B",
      slidesLabel: "Slide 4",
      timeRange: "2:35 – 3:30",
      parts: [
        {
          label: "Slide 4: Acceptance Results & Storm Temperature (2:35 – 3:30)",
          mainIdea: "Show that we passed all 11 acceptance tests and point to the temperature graph proving the room stayed warm during the dust storm.",
          slideNums: [4]
        }
      ],
      notecard: [
        "<strong>Scoreboard:</strong> <code>11/11</code> checks passed | <code>30/30</code> sols survived (needed <code>&ge; 28/30</code>).",
        "<strong>Temperature Accuracy:</strong> <code>~0.15 °C</code> simulator MAE (<code>&lt; 2.5 °C</code> limit) | <code>99.77%</code> of ticks within <code>±2 °C</code> of target.",
        "<strong>Grow LEDs (<code>leds.py</code>):</strong> Daytime boost <code>0.8 * (250 - PAR)</code>, <code>0%</code> at night, capped at <code>30%</code> if temp <code>&gt; 28 °C</code> so lights don't overheat the cabin; <code>0</code> low-light sols.",
        "<strong>Your M4 tune:</strong> Cut K30 freeze wait time (<code>stuck_count_limit</code>) from <code>3</code> ticks down to <code>2</code> ticks &rarr; caught freezes 1 minute faster (<code>85.9%–93.0%</code> CO2 in-band)."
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
      timeRange: "4:20 – 6:00",
      parts: [
        {
          label: "Slides 6 & 7: Humidity & What We Learned (4:20 – 6:00)",
          mainIdea: "Explain why humidity couldn't stay at 40–60% full-time without a dehumidifier (Slide 6), and share one problem lesson and one process lesson (Slide 7).",
          slideNums: [6, 7]
        }
      ],
      notecard: [
        "<strong>Humidity:</strong> <code>~49.6%</code> of ticks in <code>40–60% RH</code> (needed <code>&ge; 25%</code>). Recommendation: keep <code>&ge; 25%</code> target unless Mission Control adds a dehumidifier.",
        "<strong>Pump Rules (<code>pump.py</code>):</strong> <code>80%</code> pump if soil <code>&lt; 0.16</code> (drought protection), <code>40%</code> if soil <code>&lt; 0.25</code> AND RH <code>&le; 62%</code>, <code>0%</code> otherwise.",
        "<strong>Your M4 tune (great Q&amp;A story):</strong> Tested raising heater <code>Kp_T</code> from <code>20</code> to <code>25</code> &rarr; sensor noise made temp error worse (<code>0.18 °C &rarr; 0.23 °C</code>), so we reverted it back to <code>20</code>."
      ]
    }
  };

  const SLIDES = [
    {
      num: 1,
      speaker: "andres",
      startSec: 0,
      endSec: 50,
      durationSec: 50,
      timeRange: "0:00–0:50",
      shortTitle: "The Problem (Intro)",
      title: "Slide 1 — The Problem",
      cues: [
        "Introduce Team 29 and GHU-2 on Mars.",
        "GHU-1's K30 froze at 430 ppm, pumping CO2 past 5,000 ppm until it crashed and froze at -50 °C.",
        "GHU-2 pairs better insulation with Python fault-checking code."
      ],
      transcript: "Hi everyone, we're Team 29, and we designed the control system for GHU-2 on Mars. Before building anything, we looked at why the first greenhouse, GHU-1, failed. Its main CO2 sensor froze at a low reading of 430 ppm, which tricked the system into pumping CO2 non-stop into a sealed room. Once CO2 passed the 5,000 ppm safety limit, the software crashed, the heater shut off, and the cabin dropped to minus 50 degrees—freezing the lettuce. To fix this on GHU-2, we paired better wall insulation with smart Python code that catches broken sensors and keeps the crop alive through dust storms. Next, Thomas will walk through our hardware choice and how our code works.",
      handoff: "Next, Thomas will walk through our hardware choice and how our code works."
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
        "Aerogel walls (cuts heat loss in half) + lighter 2000 W heater beat the heavy 3000 W option.",
        "Won Weighted Decision Matrix 4.80 to 2.75 at 558.5 kg (41+ kg under 600 kg limit)."
      ],
      transcript: "For our hardware, we had to keep the greenhouse warm on freezing Martian nights without going over the 600-kilogram launch weight limit. Instead of using a heavy 3,000-watt heater, we picked Aerogel wall insulation—which cuts heat loss in half—paired with a lighter 2,000-watt heater. In our Weighted Decision Matrix, this design beat the heavier option 4.80 to 2.75 and kept our total launch mass at 558.5 kilograms, giving us over 41 kilograms of safety margin.",
      handoff: "Next, I'll show how our code controls all four machines every 60 seconds."
    },
    {
      num: 3,
      speaker: "thomas",
      startSec: 100,
      endSec: 155,
      durationSec: 55,
      timeRange: "1:40–2:35",
      shortTitle: "How the Code Works",
      title: "Slide 3 — How the Code Works",
      cues: [
        "Every 60 seconds, reads sensors and runs 4 Python files (co2, leds, heater, pump) with 5 saved state values.",
        "Heater uses PI control that pauses memory at 100% power and skips derivative control to avoid noise jitter."
      ],
      transcript: "For our software, every 60 seconds the controller reads the sensors and runs four separate Python files for the CO2 valve, grow lights, heater, and water pump. It saves five values in a state dictionary so every run behaves the exact same way. Two design choices we're really proud of are in the heater and CO2 loops: our heater uses PI control that pauses its memory whenever it hits 100% power so it doesn't overheat the room at sunrise, and we left out derivative control so noisy temperature readings don't make the heater jitter. Now Nick will show our overall test results and how the system handled a dust storm.",
      handoff: "Now Nick will show our overall test results and how the system handled a dust storm."
    },
    {
      num: 4,
      speaker: "nick",
      startSec: 155,
      endSec: 210,
      durationSec: 55,
      timeRange: "2:35–3:30",
      shortTitle: "Acceptance & Storm Temp",
      title: "Slide 4 — Acceptance Results & Storm Temperature",
      cues: [
        "Passed 11/11 checks across every test mission with 30/30 days crop survival.",
        "Orange 5-sol storm blocked 97% sunlight; LEDs stayed > 150 and heater held 23 °C day / 18 °C night (99.8% within ±2 °C)."
      ],
      transcript: "Our controller passed all 11 acceptance checks across every test mission and kept 100% of the lettuce alive for all 30 days. If you look at the temperature graph, the orange shaded area shows a 5-sol dust storm that blocked 97% of the sunlight. Even during the storm, our grow lights automatically boosted light above the 150 survival minimum, and our heater held the room steady at 23 degrees during the day and 18 degrees at night—staying within two degrees of our target 99.8% of the time. Now Thomas will explain how our code handled CO2 sensor failures.",
      handoff: "Now Thomas will explain how our code handled CO2 sensor failures."
    },
    {
      num: 5,
      speaker: "thomas",
      startSec: 210,
      endSec: 260,
      durationSec: 50,
      timeRange: "3:30–4:20",
      shortTitle: "CO2 Sensor-Fault Proof",
      title: "Slide 5 — CO2 Sensor-Fault Proof",
      cues: [
        "Gap > 150 ppm + K30 stuck 2 min -> use SCD41; K30 changing -> SCD41 drifting, trust K30.",
        "980 ppm hard shutoff kept actual CO2 (black line) in 800–1,000 ppm up to 93% of the mission with 0 unsafe spikes."
      ],
      transcript: "During commissioning and simulation tests, both CO2 sensors glitched—the main K30 sensor froze flat, while the backup SCD41 sensor drifted off by up to 400 ppm. To handle both problems, our code checks if the sensors disagree by more than 150 ppm. If the main sensor is stuck at the exact same number for two minutes, we know it's frozen and switch to the backup. If the main sensor is still changing while they disagree, we know the backup is drifting and trust the main sensor. Combined with a hard valve shutoff at 980 ppm, this kept actual CO2—shown by the black line—inside the 800 to 1,000 ppm target band up to 93% of the mission with zero unsafe spikes. Next, Connor will cover humidity and what we learned.",
      handoff: "Next, Connor will cover humidity and what we learned."
    },
    {
      num: 6,
      speaker: "connor",
      startSec: 260,
      endSec: 310,
      durationSec: 50,
      timeRange: "4:20–5:10",
      shortTitle: "Humidity Recommendation",
      title: "Slide 6 — Humidity Recommendation",
      cues: [
        "Client asked for 40–60% RH, but GHU-2 has no dehumidifier or vent and watering adds moisture.",
        "Pump pauses above 62% RH (unless soil < 0.16), hitting ~49.6% in-band — recommend keeping 25% benchmark."
      ],
      transcript: "The client originally asked for 40 to 60% relative humidity, but GHU-2 has no dehumidifier and no vent—and watering the plants naturally adds moisture to the air. Because we can't remove humidity, holding 40 to 60% all the time isn't physically possible with this hardware. Instead, our pump code pauses watering whenever humidity goes above 62%, unless the soil gets dangerously dry. That kept humidity in the target range nearly half the mission—almost double the 25% acceptance requirement—so we recommend keeping the 25% benchmark unless Mission Control adds a dehumidifier.",
      handoff: "Finally, here are our two biggest takeaways from the problem and our process."
    },
    {
      num: 7,
      speaker: "connor",
      startSec: 310,
      endSec: 360,
      durationSec: 50,
      timeRange: "5:10–6:00",
      shortTitle: "What We Learned",
      title: "Slide 7 — What We Learned",
      cues: [
        "Problem: machines in a sealed greenhouse affect each other (lights add heat, watering adds humidity).",
        "Process: testing one change across multiple random runs caught bad guesses early (reverted Kp_T = 25)."
      ],
      transcript: "Finally, we had two big takeaways from this project. On the engineering problem itself, we learned that subsystems in a sealed greenhouse affect each other—lights add extra heat, and watering adds humidity—so you can't tune each machine in isolation. On our team's process, we learned that testing one small change at a time across multiple random runs beats guessing. For example, when we raised our heater gain from 20 to 25, sensor noise actually made our temperature error worse, so we caught it immediately and reverted it. Thank you, and we're happy to take any questions.",
      handoff: "Thank you, and we're happy to take any questions."
    }
  ];

  const QNA_FLASHCARDS = [
    {
      id: "Q1",
      speaker: "thomas",
      owner: "Thomas",
      q: "1. How does your controller pick which CO2 sensor to trust?",
      a: "If the sensors disagree by over 150 ppm AND the main K30 stays unchanged for 2+ minutes, K30 is frozen so we use the backup SCD41. If they disagree by over 150 ppm while K30 is moving, SCD41 is drifting so we trust K30 (otherwise we average both)."
    },
    {
      id: "Q2",
      speaker: "thomas",
      owner: "Thomas",
      q: "2. Why PI heater instead of PID, and how do you stop post-night overheating?",
      a: "Temperature readings have small sensor noise, and PID derivative control makes the heater jitter on that noise. Our PI heater pauses its integral memory whenever power hits 0% or 100%, so it doesn't overshoot after sunrise."
    },
    {
      id: "Q3",
      speaker: "thomas",
      owner: "Thomas",
      q: "3. How did you get 558.51 kg launch mass?",
      a: "345.60 kg Aerogel walls + 6.00 kg 2000 W heater + 206.91 kg storm battery sized from our worst storm day (20.691 kWh on Seed 7 Sol 10) = 558.51 kg, leaving 41.49 kg under the 600 kg limit."
    },
    {
      id: "Q4",
      speaker: "connor",
      owner: "Connor",
      q: "4. Why couldn't humidity stay in 40–60% all the time?",
      a: "GHU-2 has no dehumidifier and no air vent, and watering plants adds moisture into the cabin. Pausing the pump above 62% RH (unless soil < 0.16) keeps us in-band ~49.6% of the time, nearly double the 25% requirement."
    }
  ];

  let activeTab = "master";
  let timerSec = 0;
  let timerRunning = false;
  let timerInterval = null;
  const revealedFlashcards = new Set();

  const tabContentEl = document.getElementById("tabContent");
  const printableNotecardsEl = document.getElementById("printableNotecards");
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

  function getSlideByNum(num) {
    return SLIDES.find((s) => s.num === num);
  }

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").trim();
  }

  function renderBulletItems(items, subClass = "notecard-sublist") {
    let html = "";
    let i = 0;
    while (i < items.length) {
      const item = items[i];
      if (item.startsWith("sub:")) {
        i += 1;
        continue;
      }
      let subHtml = "";
      let j = i + 1;
      const subItems = [];
      while (j < items.length && items[j].startsWith("sub:")) {
        subItems.push(`<li>${items[j].slice(4)}</li>`);
        j += 1;
      }
      if (subItems.length > 0) {
        subHtml = `<ul class="${subClass}">${subItems.join("")}</ul>`;
      }
      html += `<li>${item}${subHtml}</li>`;
      i = j;
    }
    return html;
  }

  function renderPrintableNotecards() {
    const order = ["andres", "thomas", "nick", "connor"];
    const blocksHtml = order.map((id) => {
      const sp = SPEAKERS[id];
      const mainIdeasHtml = sp.parts.map((p) => `<li><strong>${p.label}:</strong> ${p.mainIdea}</li>`).join("");
      return `
        <div class="print-speaker-block">
          <h2 class="print-speaker-title" style="border-left-color:${sp.colorHex};">
            <span>#${sp.order} ${sp.name} — ${sp.slidesLabel}</span>
            <span>Time: ${sp.timeRange}</span>
          </h2>
          <div class="print-two-sides">
            <div class="print-card-side">
              <div class="print-side-hdr">MAIN IDEA</div>
              <ul>${mainIdeasHtml}</ul>
            </div>
            <div class="print-card-side">
              <div class="print-side-hdr">QUICK NUMBERS NOTECARD</div>
              <ul>${renderBulletItems(sp.notecard)}</ul>
            </div>
          </div>
        </div>
      `;
    }).join("");

    printableNotecardsEl.innerHTML = `
      <div class="print-sheet-header">
        <h1>Purdue ENGR 13100 Team 29 — GHU-2 Presentation Notecards</h1>
        <span>6:00 Total • Andres &rarr; Thomas &rarr; Nick &rarr; Thomas &rarr; Connor</span>
      </div>
      ${blocksHtml}
    `;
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
              Aerogel walls + 2000 W PI heater beat Twin-Wall + 3000 W PID (4.80 vs. 2.75).
            </div>
          </div>`;

      case 3:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">03 • CONTROL LOOP</div>
              <h4 class="mock-title">60-Second Control Flowchart</h4>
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
                <div class="mock-step-desc">PAR &rarr; 250; 30% cap &gt; 28 °C.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 3</div>
                <div class="mock-step-name">Heater PI</div>
                <div class="mock-step-desc">23 °C day / 18 °C night.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 4</div>
                <div class="mock-step-name">Water Pump</div>
                <div class="mock-step-desc">Dry soil &amp; RH &le; 62%.</div>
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
              <div class="mock-eyebrow">04 • SCOREBOARD &amp; STORM TEMP</div>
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
              <div class="mock-score-pill"><strong>99.8%</strong><span>Within ±2 °C</span></div>
            </div>
          </div>`;

      case 5:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">05 • CO2 FAULT PROOF</div>
              <h4 class="mock-title">CO2 Sensor-Fault Code &amp; Proof</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot2_co2_sensor_faults.png" data-zoom-title="Plot 2: CO2 Concentration and Sensor Fault Windows (Seed 42)">
              <img src="./plot2_co2_sensor_faults.png" alt="CO2 concentration showing K30 freeze windows and SCD41 drift windows ignored" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>2 Freezes</strong><span>K30 Ignored</span></div>
              <div class="mock-score-pill"><strong>9 Drifts</strong><span>SCD41 Ignored</span></div>
              <div class="mock-score-pill"><strong>81.5–93.4%</strong><span>In 800–1000</span></div>
              <div class="mock-score-pill"><strong>0 Events</strong><span>&ge; 5,000 ppm</span></div>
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
                <p>Keep &ge; 25% target; 62% RH pump pause.</p>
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
                <span>Subsystems in a sealed greenhouse affect each other — lights add extra heat, and watering adds humidity.</span>
              </div>
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-process">PROCESS</span>
                <span>Testing one small change at a time across multiple random runs caught bad guesses early (reverted <code>Kp_T = 25</code>).</span>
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

          <div class="transcript-box ${sp.colorClass}">
            <div class="transcript-label">What You Need To Say</div>
            <p class="transcript-quote">“${s.transcript}”</p>
          </div>
        </article>
      `;
    }).join("");

    return `
      <section class="card timeline-card">
        <div class="timeline-header">
          <h2 class="timeline-title">6-Minute Timeline (Andres &rarr; Thomas &rarr; Nick &rarr; Thomas &rarr; Connor)</h2>
          <button id="printNotecardsBtn" class="btn btn-sm" type="button">Print All 4 Notecards</button>
        </div>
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

    const partsHtml = sp.parts.map((part) => {
      const transcriptsHtml = part.slideNums.map((num) => {
        const slide = getSlideByNum(num);
        return `
          <div class="transcript-part">
            <div class="transcript-part-header">
              <span class="transcript-part-title">${slide.title}</span>
              <span class="badge badge-mono">${slide.timeRange} (${slide.durationSec}s)</span>
            </div>
            <p class="transcript-quote">“${slide.transcript}”</p>
          </div>
        `;
      }).join("");

      return `
        <div style="margin-bottom:14px;">
          ${sp.parts.length > 1 ? `<div style="font-size:0.84rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.05em;">${part.label}</div>` : ""}
          <div class="main-idea-callout">
            <strong>Main Idea:</strong> ${part.mainIdea}
          </div>
          <div class="transcript-parts">
            ${transcriptsHtml}
          </div>
        </div>
      `;
    }).join("");

    const previewsHtml = ownedSlides.map((s) => {
      const wideClass = ownedSlides.length === 3 && s.num === 5 ? "wide" : "";
      return `
        <div class="member-slide-item ${wideClass}">
          <div class="member-slide-cap">
            <span>${s.title}</span>
            <span class="badge badge-mono">${s.timeRange} (${s.durationSec}s)</span>
          </div>
          ${renderSlideMockup(s.num)}
        </div>
      `;
    }).join("");

    return `
      <div class="member-blocks ${sp.colorClass}">
        <!-- Block 1 (Featured): What You Need To Say -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">1</span>
              <span>What You Need To Say</span>
            </h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-copy" type="button" data-copy-transcript="${sp.id}">Copy Transcript</button>
              <button class="btn btn-sm" type="button" data-jump-timer="${ownedSlides[0].startSec}">Practice from ${fmtTime(ownedSlides[0].startSec)}</button>
            </div>
          </div>
          <div class="member-meta-row">
            <span class="badge badge-speaker ${sp.colorClass}"><span class="badge-dot"></span>${sp.name}</span>
            <span class="badge">${sp.slidesLabel}</span>
            <span class="badge badge-mono">${sp.timeRange}</span>
          </div>
          ${partsHtml}
        </section>

        <!-- Block 2: Quick Numbers Notecard -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">2</span>
              <span>Quick Numbers Notecard</span>
            </h2>
            <button class="btn btn-sm btn-copy" type="button" data-copy-notecard="${sp.id}">Copy Notecard</button>
          </div>
          <ul class="notecard-list">
            ${renderBulletItems(sp.notecard)}
          </ul>
        </section>

        <!-- Block 3: Your Slides & Timing -->
        <section class="member-block">
          <div class="block-header">
            <h2 class="block-title">
              <span class="block-num">3</span>
              <span>Your Slides &amp; Timing</span>
            </h2>
          </div>
          <div class="${gridClass}">
            ${previewsHtml}
          </div>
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

        <div class="transcript-box ${activeSpeaker.colorClass}">
          <div class="transcript-label">What You Need To Say — ${activeSlide.title} (${activeSpeaker.shortName})</div>
          <p class="transcript-quote">“${activeSlide.transcript}”</p>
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

  function writeClipboard(text, btnEl, resetLabel) {
    const markCopied = () => {
      if (!btnEl) return;
      btnEl.textContent = "Copied!";
      btnEl.classList.add("copied");
      window.setTimeout(() => {
        btnEl.textContent = resetLabel;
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

  function copyTranscriptText(speakerId, btnEl) {
    const sp = SPEAKERS[speakerId];
    if (!sp) return;
    const lines = [`${sp.name.toUpperCase()} — WHAT YOU NEED TO SAY (${sp.slidesLabel} | ${sp.timeRange})`];
    sp.parts.forEach((part) => {
      lines.push("", part.label, `Main Idea: ${part.mainIdea}`);
      part.slideNums.forEach((num) => {
        const s = getSlideByNum(num);
        lines.push(`${s.title} (${s.timeRange}): "${s.transcript}"`);
      });
    });
    writeClipboard(lines.join("\n"), btnEl, "Copy Transcript");
  }

  function copyNotecardText(speakerId, btnEl) {
    const sp = SPEAKERS[speakerId];
    if (!sp) return;
    const text = [
      `${sp.name.toUpperCase()} (${sp.slidesLabel} | ${sp.timeRange})`,
      ...sp.notecard.map((line) =>
        line.startsWith("sub:") ? `  - ${stripHtml(line.slice(4))}` : `* ${stripHtml(line)}`
      )
    ].join("\n");
    writeClipboard(text, btnEl, "Copy Notecard");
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
    if (e.target.id === "printNotecardsBtn") {
      window.print();
      return;
    }

    const copyTranscriptBtn = e.target.closest("[data-copy-transcript]");
    if (copyTranscriptBtn) {
      copyTranscriptText(copyTranscriptBtn.dataset.copyTranscript, copyTranscriptBtn);
      return;
    }

    const copyNotecardBtn = e.target.closest("[data-copy-notecard]");
    if (copyNotecardBtn) {
      copyNotecardText(copyNotecardBtn.dataset.copyNotecard, copyNotecardBtn);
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

  renderPrintableNotecards();

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash === "master" || initialHash === "qa" || SPEAKERS[initialHash]) {
    activeTab = initialHash;
  }

  renderActiveTab();
})();
