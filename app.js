/* ==========================================================================
   GHU-2 Presentation Prep Hub — Purdue ENGR 13100 Team 29
   All presentation timeline, speaker prep, and live rehearsal logic.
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
      codeFiles: "hardware.py, heater.py",
      totalTime: "1:40 (100s)",
      tabTitle: "1. Thomas (Problem & Design)",
      roleTitle: "Problem Framing, Hardware Mass & WDM Winner",
      feynman: [
        {
          title: "Why GHU-1 Died (In Plain English)",
          body: "GHU-1's primary K30 CO2 sensor froze at 430 ppm. Because 430 is way below the 800–1000 ppm target, GHU-1 kept pumping CO2 into a sealed cabin with no vent, pushing CO2 past the 5,000 ppm crew-toxicity limit for over 5,600 minutes. When the K30 finally unfroze, the software crashed, the heater shut off, and the -70 °C Martian night froze the cabin to -50 °C (below 5 °C for 2 hours), killing the lettuce."
        },
        {
          title: "Why Our Hardware Beats Brute Force",
          body: "Instead of burning battery mass on a heavy 3000 W heater behind leaky twin-wall plastic, we wrapped GHU-2 in high-insulation Aerogel glazing (cutting night heat loss in half) paired with the lighter 2000 W heater. Less heat escaping through the walls means a smaller battery and 41.49 kg of launch mass saved."
        }
      ],
      metrics: [
        { value: "4.80 vs 2.75", label: "Weighted Decision Matrix", detail: "Candidate 1 (Aerogel + 2000 W PI) = 4.80/5.00 vs. Candidate 2 (Twin-Wall + 3000 W PID) = 2.75/5.00." },
        { value: "558.51 kg", label: "Total Launch Mass", detail: "41.49 kg safety margin below the 600.0 kg hard ceiling; saves $2.07M at $50,000/kg." },
        { value: "345.60 kg", label: "Aerogel Glazing Mass", detail: "U = 0.3 W/m²K, 50% light transmittance, 8.0 kg/m² × 43.2 m²." },
        { value: "6.00 kg", label: "Standard Electric Heater", detail: "2000 W capacity; cold-night demand at -70 °C is ~1,140 W (43% spare capacity)." },
        { value: "206.91 kg", label: "Dust-Storm Battery", detail: "Sized from actual worst-sol energy 20.691 kWh on Seed 7 Sol 10 / (0.80 × 125 Wh/kg)." },
        { value: "5,600+ min", label: "GHU-1 Toxicity Failure", detail: "CO2 > 5,000 ppm; then crashed & plunged below 5 °C for 2 hrs (-50 °C cabin)." }
      ],
      tuningStory: {
        title: "Lowered CO2 Disagreement Threshold (diff_limit)",
        before: "diff_limit = 200 ppm in co2.py — CO2 time-in-band was 85.9% (Seed 42), 88.3% (Seed 7), 80.6% (Seed 1234).",
        change: "Lowered diff_limit from 200 ppm to 150 ppm so sensor divergence is caught faster.",
        after: "Raised CO2 time-in-band to 91.1% (Seed 42), 92.9% (Seed 7), and 85.5% (Seed 1234).",
        verdict: "Keep",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "Why did you pick the 2000 W heater instead of the 3000 W heater for safety margin?",
          a: "With Aerogel glazing (U = 0.3 W/m²K), peak night heat loss at -70 °C outside is only ~1,140 W, so 2000 W still gives us 43% spare capacity while saving weight and avoiding oversized-actuator oscillation."
        },
        {
          q: "How did you verify the 206.91 kg battery mass wasn't an underestimate?",
          a: "We sized it directly from the worst simulated sol across all seeds — 20.691 kWh on Seed 7 Sol 10 during a dust storm — divided by 0.80 depth-of-discharge and 125 Wh/kg specific energy, leaving 41.49 kg margin under 600 kg."
        },
        {
          q: "Why does Slide 2 show only the final WDM scores instead of the full table?",
          a: "ENGR 13100 presentation guidance asks for the final WDM outcome clearly without cluttering the slide; Candidate 1 scored 4.80/5.00 versus 2.75/5.00 for Candidate 2."
        }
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
      codeFiles: "co2.py",
      totalTime: "1:50 (110s)",
      tabTitle: "2. Andres (Code & CO2 Faults)",
      roleTitle: "60s Control Architecture & CO2 Sensor Arbitration",
      feynman: [
        {
          title: "Every 60 Seconds, Four Independent Loops + Memory",
          body: "Every 60-second tick, our controller reads the sensors, arbitrates which CO2 sensor is telling the truth, runs four clean Python functions (heater.py, leds.py, co2.py, pump.py), and stores 5 memory keys in a shared state dictionary so every mission run is 100% deterministic."
        },
        {
          title: "Proudest Design Decision: Freeze vs. Drift Arbitration",
          body: "In Milestone 3 we assumed the backup SCD41 sensor never failed. The Milestone 4 Commissioning Report proved the SCD41 drifts up to 400 ppm off for hours (9 drift windows), while the primary K30 freezes flat (2 freeze windows: 1209.8 ppm and 408.9 ppm). Checking BOTH |K30 - SCD41| > 150 ppm AND whether K30 == k30_prev for ≥ 2 ticks lets us trust SCD41 only when K30 is truly frozen, and trust K30 whenever SCD41 is drifting."
        }
      ],
      metrics: [
        { value: "Kp_T = 15 %/°C", label: "Heater Proportional Gain", detail: "With Ki_T = 0.025 %/(°C·s), conditional-integration anti-windup, and 5% failsafe if e_T > 0.5 °C." },
        { value: "900 / 980 ppm", label: "CO2 Target & Hard Cutoff", detail: "One-way PI (Kp_co2 = 0.25 %/ppm, Ki_co2 = 0.001 %/(ppm·s), I_MAX = 100); hard 0% valve shutoff at ≥ 980 ppm." },
        { value: "90.00% / 93.39% / 81.50%", label: "CO2 In-Band Across Seeds", detail: "Seed 42 (90.00%), Seed 7 (93.39%), Seed 1234 (81.50%) — all well above the ≥ 65% requirement." },
        { value: "0 events", label: "Crew Toxicity Events", detail: "Zero ticks ≥ 5,000 ppm for 30 min across all 3 seeds despite 1,698 min K30 freezes & 33,227 min SCD41 drifts." },
        { value: "5 State Keys", label: "Deterministic Tick Memory", detail: "temp_integral, low_light_accum_min, k30_prev, k30_stuck_count, co2_integral." }
      ],
      tuningStory: {
        title: "Reduced Heater Proportional Gain (Kp_T)",
        before: "Kp_T = 20 %/°C in heater.py — simulator mean temperature error was 0.18 °C.",
        change: "Reduced Kp_T from 20 to 15 %/°C to dampen DHT22 sensor noise amplification.",
        after: "Reduced simulator mean temperature error from 0.18 °C to 0.15 °C across all seeds.",
        verdict: "Keep",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "What if the K30 freezes inside the normal range instead of below 450 ppm?",
          a: "Because our rule checks |K30 - SCD41| > 150 ppm AND K30 unchanged for ≥ 2 ticks, as soon as real cabin CO2 moves more than 150 ppm away from the frozen K30 value, we switch to SCD41."
        },
        {
          q: "Why did you add a hard 0% cutoff at 980 ppm if your target is 900 ppm?",
          a: "GHU-2 has no CO2 vent — you can only inject CO2, never pump it out. Closing the valve completely at ≥ 980 ppm gives a safety buffer before the upper 1,000 ppm band edge and prevents integral overshoot."
        },
        {
          q: "How do you prevent heater integral windup overnight or during saturation?",
          a: "We compute a candidate integral first, check the raw PI output, and only save temp_integral to state when raw output is strictly inside [0, 100]% (conditional-integration anti-windup)."
        }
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
      codeFiles: "leds.py",
      totalTime: "0:55 (55s)",
      tabTitle: "3. Nick (Evidence & Storm Temp)",
      roleTitle: "Multi-Seed Acceptance & Dust-Storm Stability",
      feynman: [
        {
          title: "What the Multi-Seed Evidence Proves",
          body: "Across three 30-sol missions with randomized dust storms (97% sunlight blocked for 2–5 sols) and simultaneous CO2 sensor faults, our controller passed 11 out of 11 acceptance checks on every single seed and kept 100% of the lettuce alive (30/30 sols)."
        },
        {
          title: "How Light and Temperature Cooperate in a Storm",
          body: "Aerogel blocks 50% of sunlight and a dust storm blocks up to 97% of what remains, so leds.py uses proportional control (0.8 × (250 - PAR)) to hold canopy light above the 150 µmol/(m²·s) survival floor. Meanwhile, our anti-windup PI heater tracks 23 °C day / 18 °C night cleanly, and a 30% LED cap above 28 °C keeps LED waste heat from overheating the insulated cabin."
        }
      ],
      metrics: [
        { value: "11 / 11 PASS", label: "Acceptance Scoreboard", detail: "Every acceptance check passed on Seeds 42, 7, and 1234." },
        { value: "30 / 30 sols", label: "Crop Survival", detail: "100% survival across all 3 seeds (requirement: ≥ 28 / 30 sols)." },
        { value: "0.188–0.191 °C", label: "Per-Sol Mean Temp Error", detail: "~0.15 °C simulator MAE vs. < 2.5 °C limit; 99.77% of all ticks stayed within ±2 °C of setpoint." },
        { value: "250 µmol/m²·s", label: "LED Daytime PAR Target", detail: "Kp_led = 0.8; 30% cap if T_air > 28 °C while low_light_accum_min < 1440 min; 0 low-PAR sols." }
      ],
      tuningStory: {
        title: "Faster K30 Freeze Detection (stuck_count_limit)",
        before: "stuck_count_limit = 3 ticks in co2.py — waited 3 minutes before declaring K30 frozen.",
        change: "Lowered stuck_count_limit from 3 ticks to 2 ticks.",
        after: "Isolated frozen K30 readings 1 minute faster and raised CO2 time-in-band to 91.1% (Seed 42), 93.0% (Seed 7), and 85.9% (Seed 1234).",
        verdict: "Keep",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "What happens if T_air > 28 °C occurs right in the middle of a dust storm?",
          a: "The 30% LED cap only activates while low_light_accum_min < 1,440 minutes (24 hours of cumulative low-PAR buffer). If the crop approaches its low-light threshold, light protection takes priority."
        },
        {
          q: "Why is there a slight difference between 0.19 °C and 0.15 °C MAE?",
          a: "0.188–0.191 °C comes from the per-sol CSV average across all 30 sols including storm transitions, while the simulator summary reports ~0.15 °C overall MAE — both are over 12× better than the < 2.50 °C limit."
        }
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
      codeFiles: "pump.py",
      totalTime: "1:35 (95s)",
      tabTitle: "4. Connor (Humidity & Takeaways)",
      roleTitle: "Humidity Reality Check & Engineering Lessons",
      feynman: [
        {
          title: "The Humidity Reality Check (Why 100% In-Band is Physically Impossible)",
          body: "Dr. Okafor's crop table listed 40–60% RH, but GHU-2 has NO dehumidifier and NO vent — and watering the roots automatically pushes cabin humidity up. With an additive-only system, you cannot hold 40–60% RH continuously. Our pump.py balances hydration against humidity by locking out irrigation whenever RH > 62% unless soil hits a < 0.16 VWC drought emergency."
        },
        {
          title: "Two Big Lessons: Coupled Physics & Multi-Seed Verification",
          body: "On the problem side, subsystem coupling (LED waste heat warming the cabin, irrigation spiking RH) and dual-mode sensor faults matter way more than steady-state gain tuning. On the process side, testing one parameter at a time across multiple seeds caught bad intuition fast — like reverting Kp_T = 25 immediately when it amplified sensor noise."
        }
      ],
      metrics: [
        { value: "~49.6% RH", label: "Time Inside 40–60% Band", detail: "Nearly double the ≥ 25% acceptance-test threshold without a dehumidifier." },
        { value: "VWC < 0.16 → 80%", label: "Drought Emergency Override", detail: "Overrides the 62% RH lockout so lettuce never dies of thirst." },
        { value: "VWC < 0.25 & RH ≤ 62%", label: "Normal Watering → 40%", detail: "Moderate 40% pump pulse when soil needs water and cabin air isn't saturated." },
        { value: "VWC ≥ 0.25 or RH > 62%", label: "Humidity Lockout → 0%", detail: "Stops unnecessary evaporation from pushing cabin RH further above 60%." }
      ],
      tuningStory: {
        title: "Tested Higher Heater Gain (Kp_T = 25) — Caught Noise Amplification",
        before: "Kp_T = 20 %/°C in heater.py — mean temperature error was 0.18 °C.",
        change: "Tested increasing Kp_T from 20 to 25 %/°C expecting tighter setpoint tracking.",
        after: "Mean temperature error worsened from 0.18 °C to 0.23 °C because higher proportional gain amplified DHT22 sensor noise.",
        verdict: "Reverted",
        verdictClass: "verdict-reverted"
      },
      qa: [
        {
          q: "What would it take to meet Dr. Okafor's original 40–60% RH continuously?",
          a: "GHU-2 would require adding an active condensing or desiccant dehumidifier subsystem, which increases launch mass near the 600 kg cap and adds continuous power draw to the dust-storm battery."
        },
        {
          q: "Does locking out the pump above 62% RH ever risk drying out the roots?",
          a: "No — the first check in pump.py is `if soil_vwc < 0.16: return 80%`, which unconditionally overrides the 62% RH lockout before wilting occurs, yielding zero drought events across all seeds."
        }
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
      timeRange: "0:00 – 0:50",
      rubric: "01 • The Problem",
      title: "The Problem: GHU-1 Failure vs. GHU-2",
      cues: [
        "GHU-1 failed from a cascading sensor fault: the K30 CO2 sensor froze at 430 ppm, tricking the controller into pumping CO2 past 5,000 ppm for over 5,600 minutes.",
        "When the K30 finally unfroze, the software crashed, shut off the heater during a -70 °C Martian night, and froze the cabin to -50 °C — killing the lettuce crop.",
        "GHU-2 solves both root causes: dual-sensor freeze-vs-drift arbitration with a 980 ppm cutoff, plus Aerogel insulation and an anti-windup PI heater."
      ],
      handoff: "To see how we selected the physical hardware behind that reliability, I'll walk through our design trade-off and Weighted Decision Matrix result."
    },
    {
      num: 2,
      speaker: "thomas",
      startSec: 50,
      endSec: 100,
      durationSec: 50,
      timeRange: "0:50 – 1:40",
      rubric: "02 • Your Design (Hardware & WDM)",
      title: "Hardware Selection & WDM Result",
      cues: [
        "In our Weighted Decision Matrix, Candidate 1 — Aerogel glazing plus a 2000 W PI heater — scored 4.80 out of 5.00, beating Candidate 2 (Twin-Wall + 3000 W PID) at 2.75.",
        "Aerogel cuts night heat loss in half so the 2000 W heater handles -70 °C nights with ~1,140 W demand (43% spare capacity) and zero PID derivative noise chatter.",
        "Total launch mass is 558.51 kg (345.60 kg Aerogel + 6.00 kg heater + 206.91 kg battery sized to the worst 20.691 kWh storm sol), leaving a 41.49 kg margin and saving $2.07M."
      ],
      handoff: "Now I'll hand it off to Andres to explain how our software orchestrates all four actuators every 60-second control tick."
    },
    {
      num: 3,
      speaker: "andres",
      startSec: 100,
      endSec: 155,
      durationSec: 55,
      timeRange: "1:40 – 2:35",
      rubric: "02 • Your Design (Control Architecture)",
      title: "60s Control-Tick Architecture & Flowchart",
      cues: [
        "Every 60 seconds, main.py runs four modular actuator loops — CO2 arbitration, grow LEDs, anti-windup heater PI, and humidity-aware irrigation — sharing 5 state keys for 100% deterministic runs.",
        "Our proudest design choice is freeze-vs-drift CO2 arbitration: in M4 we learned the backup SCD41 drifts up to 400 ppm off (9 windows), while the primary K30 freezes flat (2 windows).",
        "By checking BOTH |K30 - SCD41| > 150 ppm AND K30 stuck ≥ 2 ticks, we isolate K30 freezes to SCD41 while trusting K30 whenever SCD41 drifts."
      ],
      handoff: "Next, Nick will show our multi-seed acceptance results and how temperature held steady right through a 97% Martian dust storm."
    },
    {
      num: 4,
      speaker: "nick",
      startSec: 155,
      endSec: 210,
      durationSec: 55,
      timeRange: "2:35 – 3:30",
      rubric: "03 • The Evidence (Acceptance & Storm Temp)",
      title: "Multi-Seed Acceptance Results & Dust-Storm Temp",
      cues: [
        "Across three randomized 30-sol missions (Seeds 42, 7, and 1234), GHU-2 passed 11 out of 11 acceptance checks with 30/30 sol crop survival.",
        "Even during 97% dust storms where Aerogel + dust block sunlight, leds.py supplements PAR toward 250 µmol/(m²·s) while a 30% cap above 28 °C prevents LED overheating.",
        "Our conditional-integration PI heater held 23 °C day / 18 °C night with 0.188–0.191 °C per-sol mean error and 99.77% of all ticks inside the ±2 °C band."
      ],
      handoff: "Back to Andres to walk through our second major evidence plot: how CO2 arbitration rejected thousands of minutes of sensor faults."
    },
    {
      num: 5,
      speaker: "andres",
      startSec: 210,
      endSec: 265,
      durationSec: 55,
      timeRange: "3:30 – 4:25",
      rubric: "03 • The Evidence (CO2 Fault Rejection)",
      title: "CO2 Sensor-Fault Rejection Evidence",
      cues: [
        "This plot overlays true cabin CO2 against K30 freeze windows (cyan) and SCD41 drift windows (red) — across three missions we rejected 1,698 minutes of K30 freezes and 33,227 minutes of SCD41 drifts.",
        "Because our one-way PI controller pairs dual arbitration with a hard 0% valve cutoff at 980 ppm, we achieved 90.00% (Seed 42), 93.39% (Seed 7), and 81.50% (Seed 1234) in-band time vs. the 65% requirement.",
        "Most importantly, we recorded zero crew-toxicity events (≥ 5,000 ppm for 30 min) — eliminating the exact failure that destroyed GHU-1."
      ],
      handoff: "Now Connor will address the one specification where physics forced a trade-off — relative humidity — and share our team's key takeaways."
    },
    {
      num: 6,
      speaker: "connor",
      startSec: 265,
      endSec: 315,
      durationSec: 50,
      timeRange: "4:25 – 5:15",
      rubric: "04 • Humidity Recommendation",
      title: "The Humidity Recommendation",
      cues: [
        "Dr. Okafor's crop table listed 40–60% RH, but GHU-2 has no dehumidifier and no vent — watering the roots naturally pushes humidity upward in an additive-only cabin.",
        "In pump.py, we lock out normal irrigation whenever RH exceeds 62%, while keeping an unconditional 80% drought override below 0.16 VWC so roots never dry out.",
        "That delivers ~49.6% of ticks inside 40–60% RH — nearly double the ≥ 25% benchmark — so we recommend keeping ≥ 25% unless a dedicated dehumidifier is added."
      ],
      handoff: "To wrap up, here are our two biggest engineering takeaways from the problem and our team's verification process."
    },
    {
      num: 7,
      speaker: "connor",
      startSec: 315,
      endSec: 360,
      durationSec: 45,
      timeRange: "5:15 – 6:00",
      rubric: "05 • What We Learned",
      title: "What We Learned: Problem & Process",
      cues: [
        "Problem takeaway: coupled physics (LED waste heat inside aerogel, irrigation raising RH) and dual-mode sensor faults are far more dangerous than steady-state tracking error.",
        "Process takeaway: testing one parameter at a time across multiple random seeds with per_sol_metrics.csv protected us from bad intuition.",
        "For example, raising Kp_T from 20 to 25 looked sharper on paper, but multi-seed telemetry proved it worsened MAE from 0.18 °C to 0.23 °C via DHT22 noise — so we reverted it right away."
      ],
      handoff: "Thank you — Team 29 is ready for your questions."
    }
  ];

  const QNA_FLASHCARDS = [
    {
      id: "Q1",
      speaker: "andres",
      owner: "Andres / Nick",
      q: "Q1: How does your controller decide which CO2 sensor to trust when one freezes and the other drifts?",
      a: "It checks two conditions together: |K30 - SCD41| > 150 ppm AND whether K30 has been identical (K30 == k30_prev) for ≥ 2 consecutive ticks. If both are true, K30 is frozen so we trust SCD41. If they disagree by > 150 ppm while K30 is still moving, SCD41 is drifting so we trust K30. Otherwise we average both."
    },
    {
      id: "Q2",
      speaker: "andres",
      owner: "Andres / Thomas",
      q: "Q2: Why did you choose a PI heater instead of PID, and how do you stop integral windup?",
      a: "DHT22 temperature readings carry sensor noise; a derivative (D) term amplifies that noise into heater chatter (which is why Candidate 2's 3000 W PID lost in the WDM). We use PI (Kp_T = 15 %/°C, Ki_T = 0.025 %/(°C·s)) with conditional-integration anti-windup: temp_integral only updates when the raw command is inside [0, 100]%."
    },
    {
      id: "Q3",
      speaker: "thomas",
      owner: "Thomas",
      q: "Q3: How did you calculate your 558.51 kg launch mass and battery size?",
      a: "Aerogel glazing is 8.0 kg/m² × 43.2 m² = 345.60 kg; the 2000 W electric heater is 6.00 kg; and the battery is sized from the actual worst simulated sol (20.691 kWh on Seed 7 Sol 10) / (0.80 DoD × 125 Wh/kg) = 206.91 kg. Total = 558.51 kg, leaving 41.49 kg margin below the 600.0 kg cap ($2.07M launch savings)."
    },
    {
      id: "Q4",
      speaker: "connor",
      owner: "Connor",
      q: "Q4: Why couldn't your controller keep relative humidity in 40–60% all the time?",
      a: "GHU-2 has no dehumidifier and no vent to exhaust moist air, and irrigation plus plant transpiration continuously add moisture. Our pump.py locks out watering above 62% RH (unless VWC < 0.16 drought emergency), achieving ~49.6% time in band — nearly double the ≥ 25% acceptance threshold."
    },
    {
      id: "Q5",
      speaker: "nick",
      owner: "Nick",
      q: "Q5: What happens during a 5-sol 97% dust storm—do the plants starve for light or overheat from the LEDs?",
      a: "Neither. leds.py supplements PAR proportionally toward 250 µmol/(m²·s) (Kp_led = 0.8), keeping 0 low-PAR sols and 30/30 crop survival. If cabin temperature rises above 28 °C while low_light_accum_min < 1440 min, LED output caps at 30% to avoid thermal overheating inside Aerogel insulation."
    },
    {
      id: "Q6",
      speaker: "connor",
      owner: "Connor / All",
      q: "Q6: Give an example of a tuning change that failed and how you caught it.",
      a: "Connor tested raising heater Kp_T from 20 to 25 %/°C. On paper it looked like faster recovery, but multi-seed telemetry immediately showed mean temperature error worsened from 0.18 °C to 0.23 °C due to DHT22 noise amplification — so we reverted it, and Andres later tuned Kp_T down to 15 (0.15 °C MAE)."
    }
  ];

  // App State
  let activeTab = "master";
  let timerSec = 0;
  let timerRunning = false;
  let timerInterval = null;
  const revealedFlashcards = new Set();

  // DOM References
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

  function renderSlideMockup(slideNum) {
    switch (slideNum) {
      case 1:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">01 • THE PROBLEM</div>
              <h4 class="mock-title">GHU-1 Failure &amp; GHU-2 Upgrade</h4>
            </div>
            <div class="mock-two-col">
              <div class="mock-col">
                <div class="mock-col-h bad">GHU-1 Mission Failure</div>
                <ul class="mock-list">
                  <li><strong>K30 Freeze:</strong> Stuck at 430 ppm low reading.</li>
                  <li><strong>CO2 Toxicity:</strong> &gt; 5,000 ppm for 5,600+ min.</li>
                  <li><strong>Code Crash:</strong> Unfreeze halted heater.</li>
                  <li><strong>Crop Death:</strong> Cabin froze to -50 °C (&lt; 5 °C for 2 hr).</li>
                </ul>
              </div>
              <div class="mock-col">
                <div class="mock-col-h good">GHU-2 System Improvements</div>
                <ul class="mock-list">
                  <li><strong>Dual Arbitration:</strong> Isolates K30 freezes from SCD41 drift.</li>
                  <li><strong>Safety Cutoff:</strong> One-way valve locks at 980 ppm.</li>
                  <li><strong>Aerogel Glazing:</strong> Cuts cold-night heat loss 50%.</li>
                  <li><strong>Anti-Windup PI:</strong> Eliminates post-night overshoot.</li>
                </ul>
              </div>
            </div>
          </div>`;

      case 2:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">02 • YOUR DESIGN — ARCHITECTURE &amp; WDM</div>
              <h4 class="mock-title">Selected Hardware &amp; WDM Result</h4>
            </div>
            <div class="mock-kpi-row">
              <div class="mock-kpi">
                <div class="mock-kpi-num accent">4.80</div>
                <div class="mock-kpi-lbl">WDM Score</div>
                <div class="mock-kpi-sub">vs 2.75 runner-up</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">558.51 kg</div>
                <div class="mock-kpi-lbl">Launch Mass</div>
                <div class="mock-kpi-sub">41.49 kg &lt; 600 kg cap</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">0.30</div>
                <div class="mock-kpi-lbl">Aerogel U (W/m²K)</div>
                <div class="mock-kpi-sub">345.60 kg + 206.91 kg batt</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">2000 W</div>
                <div class="mock-kpi-lbl">Heater PI</div>
                <div class="mock-kpi-sub">~1,140 W night load</div>
              </div>
            </div>
            <div class="mock-banner">
              Key Decision: Aerogel glazing + 2000 W PI heater saves 41.49 kg ($2.07M) while avoiding 3000 W PID sensor-noise oscillation.
            </div>
          </div>`;

      case 3:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">02 • YOUR DESIGN — 60s CONTROL FLOW</div>
              <h4 class="mock-title">60-Second Deterministic Control Tick (Flowchart Schematic)</h4>
            </div>
            <div class="mock-flow-row">
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 01</div>
                <div class="mock-step-name">CO2 Arbitration</div>
                <div class="mock-step-desc">Freeze vs. drift check; 980 ppm cutoff.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 02</div>
                <div class="mock-step-name">Grow LEDs</div>
                <div class="mock-step-desc">PAR → 250; 30% cap if T &gt; 28 °C.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 03</div>
                <div class="mock-step-name">Heater PI Loop</div>
                <div class="mock-step-desc">Anti-windup PI tracking 23/18 °C.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 04</div>
                <div class="mock-step-name">Irrigation Pump</div>
                <div class="mock-step-desc">VWC &lt; 0.25 below 62% RH; &lt; 0.16 override.</div>
              </div>
            </div>
            <div class="mock-banner">
              CO2 Rule: |K30 - SCD41| &gt; 150 ppm + K30 stuck ≥ 2 ticks → SCD41; moving K30 → K30.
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
              <div class="mock-eyebrow">03 • THE EVIDENCE — ACCEPTANCE &amp; THERMAL</div>
              <h4 class="mock-title">11/11 Acceptance &amp; Temperature Tracking Through Storm</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot1_temperature_tracking.png" data-zoom-title="Plot 1: Greenhouse Temperature Tracking vs. Sol (Seed 42)">
              <img src="./plot1_temperature_tracking.png" alt="Greenhouse temperature tracking across 30 sols showing 23C day and 18C night with dust storm band" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>11 / 11</strong><span>All 3 Seeds</span></div>
              <div class="mock-score-pill"><strong>30 / 30</strong><span>Sols Survived</span></div>
              <div class="mock-score-pill"><strong>0.19 °C</strong><span>Mean Error</span></div>
              <div class="mock-score-pill"><strong>99.77%</strong><span>Within ±2 °C</span></div>
            </div>
          </div>`;

      case 5:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">03 • THE EVIDENCE — CO2 FAULT REJECTION</div>
              <h4 class="mock-title">CO2 Sensor-Fault Rejection Across 30 Sols</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot2_co2_sensor_faults.png" data-zoom-title="Plot 2: CO2 Concentration and Sensor Fault Windows vs. Sol (Seed 42)">
              <img src="./plot2_co2_sensor_faults.png" alt="CO2 concentration tracking showing K30 freeze windows and SCD41 drift windows rejected" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>90.00%</strong><span>Seed 42 In-Band</span></div>
              <div class="mock-score-pill"><strong>93.39%</strong><span>Seed 7 In-Band</span></div>
              <div class="mock-score-pill"><strong>81.50%</strong><span>Seed 1234 In-Band</span></div>
              <div class="mock-score-pill"><strong>0 Events</strong><span>Toxicity (≥5000)</span></div>
            </div>
          </div>`;

      case 6:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">04 • HUMIDITY RECOMMENDATION</div>
              <h4 class="mock-title">Relative Humidity Target Revision</h4>
            </div>
            <div class="mock-three-col">
              <div class="mock-tri-card">
                <h5 style="color:#1e3a5f;">Client Request</h5>
                <p>40–60% RH continuously from Dr. Okafor's initial crop table.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#c2410c;">Hardware Constraint</h5>
                <p>No dehumidifier or vent installed; watering adds moisture.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#0f766e;">Team Recommendation</h5>
                <p>Retain ≥ 25% benchmark; 62% RH pump lockout (+ 0.16 VWC override).</p>
              </div>
            </div>
            <div class="mock-banner">
              Outcome: Locking irrigation above 62% RH (unless VWC &lt; 0.16) achieves ~49.6% time in 40–60% RH with zero drought events.
            </div>
          </div>`;

      case 7:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">05 • WHAT WE LEARNED</div>
              <h4 class="mock-title">Key Engineering Takeaways: Problem &amp; Process</h4>
            </div>
            <div class="mock-takeaway-list">
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-problem">PROBLEM</span>
                <span><strong>Coupled Physics &amp; Faults:</strong> LED waste heat in Aerogel, watering raising RH, and dual-mode CO2 faults matter more than steady-state error.</span>
              </div>
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-process">PROCESS</span>
                <span><strong>Multi-Seed Quantitative Tuning:</strong> Testing one parameter at a time in <code>per_sol_metrics.csv</code> caught Kp_T = 25 amplifying DHT22 noise (0.18 → 0.23 °C MAE), so we reverted it.</span>
              </div>
            </div>
          </div>`;
      default:
        return "";
    }
  }

  function renderSlideCard(slide, compactForSpeaker = false) {
    const sp = SPEAKERS[slide.speaker];
    return `
      <article id="slide-card-${slide.num}" class="slide-card ${sp.colorClass}">
        <div class="slide-card-header">
          <div class="slide-card-badges">
            <span class="order-badge">SLIDE #${slide.num}</span>
            <button class="badge badge-speaker ${sp.colorClass}" type="button" data-jump-tab="${sp.id}" title="Open ${sp.shortName}'s prep tab">
              <span class="badge-dot"></span>
              <span>${sp.name.toUpperCase()}</span>
            </button>
            <span class="badge badge-mono">${slide.timeRange} (${slide.durationSec}s)</span>
            <span class="badge">${slide.rubric}</span>
          </div>
          ${compactForSpeaker ? "" : `<button class="btn btn-sm" type="button" data-jump-timer="${slide.startSec}">Practice from ${fmtTime(slide.startSec)}</button>`}
        </div>

        <h3 class="slide-card-title" style="margin-bottom:14px;">${slide.title}</h3>

        <div class="slide-card-grid">
          <div class="slide-preview-wrap">
            <div class="preview-label">
              <span>What the Slide Looks Like</span>
              ${(slide.num === 4 || slide.num === 5) ? "<span>Click plot to enlarge</span>" : ""}
            </div>
            ${renderSlideMockup(slide.num)}
          </div>

          <div class="slide-notes-col">
            <div class="cues-box">
              <div class="cues-label">Say This (Plain-English Bullet Cues — Do NOT Read Slide)</div>
              <ul class="cues-list">
                ${slide.cues.map((c) => `<li>${c}</li>`).join("")}
              </ul>
            </div>

            <div class="handoff-box">
              <div class="handoff-label">Handoff Cue → ${slide.num < 7 ? `Next: ${SPEAKERS[SLIDES[slide.num].speaker].shortName}` : "End of Deck"}</div>
              <p class="handoff-text">“${slide.handoff}”</p>
            </div>
          </div>
        </div>
      </article>
    `;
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
          title="Jump to Slide ${s.num} (${sp.shortName})"
        >
          <div>
            <div class="timeline-block-top">
              <span class="timeline-slide-num">SLIDE ${s.num}</span>
              <span class="timeline-dur">${s.durationSec}s</span>
            </div>
            <div class="timeline-speaker">${sp.shortName.toUpperCase()}</div>
            <div class="timeline-topic">${s.title.replace(/^The Problem:\s*/, "")}</div>
          </div>
          <div class="timeline-time">${s.timeRange}</div>
        </button>
      `;
    }).join("");

    const slidesHtml = SLIDES.map((s) => renderSlideCard(s)).join("");

    return `
      <section class="card timeline-card">
        <div class="timeline-meta">
          <div>
            <h2 class="card-title" style="margin-bottom:4px;">Proportional 6-Minute Presentation Flow (360 Seconds)</h2>
            <div class="timeline-sub">Click any block to jump directly to its Slide Card &amp; speaking cues below.</div>
          </div>
          <button class="btn btn-primary btn-sm" type="button" data-jump-tab="qa">Launch Live 6:00 Rehearsal Timer →</button>
        </div>

        <div class="timeline-bar" role="region" aria-label="6-minute speaker timeline">
          ${timelineBlocksHtml}
        </div>

        <div class="handoff-strip">
          <span class="handoff-chip"><strong>0:00–1:40</strong> Thomas (Slides 1–2)</span>
          <span class="handoff-chip"><strong>1:40</strong> → Andres (Slide 3)</span>
          <span class="handoff-chip"><strong>2:35</strong> → Nick (Slide 4)</span>
          <span class="handoff-chip"><strong>3:30</strong> → Andres (Slide 5)</span>
          <span class="handoff-chip"><strong>4:25–6:00</strong> → Connor (Slides 6–7)</span>
        </div>
      </section>

      <div class="section-heading">
        <span>Ordered Slide Sequence (ENGR 13100 Section 20.4)</span>
        <span style="font-size:0.85rem;color:var(--text-secondary);font-weight:500;">Slides 1 → 7 • Color-coded by owner</span>
      </div>

      <div class="slides-stack">
        ${slidesHtml}
      </div>
    `;
  }

  function renderSpeakerTab(speakerId) {
    const sp = SPEAKERS[speakerId];
    const ownedSlides = SLIDES.filter((s) => s.speaker === speakerId);

    const feynmanHtml = sp.feynman.map((item) => `
      <div class="feynman-item ${sp.colorClass}">
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      </div>
    `).join("");

    const metricsHtml = sp.metrics.map((m) => `
      <div class="metric-card ${sp.colorClass}">
        <div class="metric-value">${m.value}</div>
        <div class="metric-label">${m.label}</div>
        <div class="metric-detail">${m.detail}</div>
      </div>
    `).join("");

    const slidesHtml = ownedSlides.map((s) => renderSlideCard(s, true)).join("");

    const qaHtml = sp.qa.map((item, idx) => `
      <div class="qa-item ${sp.colorClass} ${idx === 0 ? "open" : ""}">
        <button class="qa-trigger" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${item.q}</span>
          <span class="qa-chevron">+</span>
        </button>
        <div class="qa-body">${item.a}</div>
      </div>
    `).join("");

    return `
      <!-- Header Banner -->
      <section class="speaker-banner ${sp.colorClass}">
        <div>
          <span class="badge badge-speaker ${sp.colorClass}">
            <span class="badge-dot"></span>Speaker ${sp.order} of 4
          </span>
          <h2 class="speaker-banner-title">${sp.name}</h2>
          <div style="color:var(--text-secondary);font-size:0.92rem;">${sp.roleTitle}</div>
        </div>
        <div class="speaker-banner-meta">
          <div class="banner-stat">
            <div class="banner-stat-k">Speaking Order</div>
            <div class="banner-stat-v">#${sp.order}</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-k">Slides Owned</div>
            <div class="banner-stat-v">${sp.slidesLabel}</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-k">Code File(s)</div>
            <div class="banner-stat-v">${sp.codeFiles}</div>
          </div>
          <div class="banner-stat">
            <div class="banner-stat-k">Total Time</div>
            <div class="banner-stat-v">${sp.totalTime}</div>
          </div>
        </div>
      </section>

      <!-- Your Role in Plain English -->
      <section class="card speaker-section">
        <h3 class="card-title">Your Role in Plain English</h3>
        <div class="feynman-grid">${feynmanHtml}</div>
      </section>

      <!-- Your Slides & Talking Points -->
      <section class="speaker-section">
        <div class="section-heading">
          <span>Your Slides &amp; Talking Points</span>
          <button class="btn btn-sm" type="button" data-jump-timer="${ownedSlides[0].startSec}">Practice from ${fmtTime(ownedSlides[0].startSec)}</button>
        </div>
        <div class="slides-stack">${slidesHtml}</div>
      </section>

      <!-- Exact Numbers You Must Memorize -->
      <section class="card speaker-section">
        <h3 class="card-title">Exact Numbers You Must Memorize</h3>
        <div class="metrics-grid">${metricsHtml}</div>
      </section>

      <!-- Your M4 Tuning Cycle Story -->
      <section class="card tuning-card ${sp.colorClass} speaker-section">
        <div class="section-heading" style="margin-bottom:6px;">
          <span>Your M4 Tuning Cycle Story: ${sp.tuningStory.title}</span>
          <span class="verdict-badge ${sp.tuningStory.verdictClass}">Verdict: ${sp.tuningStory.verdict}</span>
        </div>
        <div class="tuning-flow">
          <div class="tuning-step">
            <div class="tuning-step-lbl">Before</div>
            <div class="tuning-step-body">${sp.tuningStory.before}</div>
          </div>
          <div class="tuning-step">
            <div class="tuning-step-lbl">Parameter Change</div>
            <div class="tuning-step-body">${sp.tuningStory.change}</div>
          </div>
          <div class="tuning-step">
            <div class="tuning-step-lbl">Verified Result</div>
            <div class="tuning-step-body">${sp.tuningStory.after}</div>
          </div>
        </div>
      </section>

      <!-- Q&A Likely Aimed at You -->
      <section class="card speaker-section">
        <h3 class="card-title">Q&amp;A Questions Likely Aimed at You</h3>
        <div class="qa-accordion">${qaHtml}</div>
      </section>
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
    let alertHeadline = `Active: Slide ${activeSlide.num} — ${activeSpeaker.name}`;
    let alertDetail = nextSlide
      ? `Next handoff to ${SPEAKERS[nextSlide.speaker].shortName} (Slide ${nextSlide.num}) in ${secLeftInBlock}s`
      : `Final slide — wrap up in ${secLeftInBlock}s`;

    if (isOvertime) {
      alertClass = "handoff-now";
      alertHeadline = "6:00 PRESENTATION COMPLETE — INVITE Q&A";
      alertDetail = `Overtime by +${fmtTime(timerSec - TOTAL_SECONDS)}`;
    } else if (isHandoffNow && nextSlide) {
      alertClass = "handoff-now";
      alertHeadline = `HANDOFF NOW → ${SPEAKERS[nextSlide.speaker].name.toUpperCase()} (SLIDE ${nextSlide.num})`;
      alertDetail = `Say: “${activeSlide.handoff}”`;
    } else if (isHandoffWarn && nextSlide) {
      alertClass = "warning";
      alertHeadline = `HANDOFF WARNING (${secLeftInBlock}s left) → PREP ${SPEAKERS[nextSlide.speaker].shortName.toUpperCase()}`;
      alertDetail = `Finish final point and transition to Slide ${nextSlide.num}.`;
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
          <div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:800;color:var(--sp-color);">S${s.num} • ${s.timeRange}</div>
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
            <span class="badge badge-mono flashcard-toggle-label">${isRevealed ? "Click to Hide" : "Click to Reveal"}</span>
          </div>
          <h4 class="flashcard-q">${card.q}</h4>
          <div class="flashcard-prompt">Tap card to check your verbal answer against verified team telemetry.</div>
          <div class="flashcard-a">${card.a}</div>
        </article>
      `;
    }).join("");

    return `
      <!-- 6-Minute Live Rehearsal Timer -->
      <section class="timer-console">
        <div class="timer-top-row">
          <div class="timer-clock-box">
            <span id="liveClock" class="timer-main-clock" style="color:${isOvertime ? "#fb7185" : activeSpeaker.colorHex};">${fmtTime(timerSec)}</span>
            <span class="timer-total-label">/ 6:00 (360s) • Block remaining: <strong id="blockRemaining">${fmtTime(secLeftInBlock)}</strong></span>
          </div>
          <div class="timer-controls">
            <button id="timerStartPauseBtn" class="btn btn-primary" type="button">${timerRunning ? "Pause Timer" : (timerSec > 0 ? "Resume Timer" : "Start 6:00 Timer")}</button>
            <button id="timerResetBtn" class="btn" type="button">Reset to 0:00</button>
          </div>
        </div>

        <div id="handoffBanner" class="handoff-alert-banner ${activeSpeaker.colorClass} ${alertClass}">
          <div>
            <div style="font-weight:800;font-size:0.98rem;">${alertHeadline}</div>
            <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:2px;">${alertDetail}</div>
          </div>
          <span class="badge badge-mono">${activeSlide.timeRange}</span>
        </div>

        <div class="timer-progress-wrap">
          <div class="timer-segments" aria-label="Click any slide block to jump timer">
            ${segmentsHtml}
          </div>
        </div>

        <div class="timer-live-panel">
          <div class="cues-box ${activeSpeaker.colorClass}">
            <div class="cues-label">Active Slide #${activeSlide.num} Cues (${activeSpeaker.shortName})</div>
            <ul class="cues-list">
              ${activeSlide.cues.map((c) => `<li>${c}</li>`).join("")}
            </ul>
          </div>
          <div class="handoff-box ${activeSpeaker.colorClass}">
            <div class="handoff-label">Exact Handoff Line</div>
            <p class="handoff-text">“${activeSlide.handoff}”</p>
            <div style="margin-top:12px;">
              <button class="btn btn-sm" type="button" data-jump-tab="${activeSpeaker.id}">Open ${activeSpeaker.shortName}'s Full Tab</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Instructor Q&A Flashcards -->
      <section>
        <div class="flashcards-header">
          <div>
            <h2 class="section-heading" style="margin-bottom:2px;">Mission Control Q&amp;A Flashcards (Top 6 Instructor Questions)</h2>
            <div style="font-size:0.88rem;color:var(--text-secondary);">Click any card to test your recall before revealing the exact data-backed answer.</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button id="revealAllBtn" class="btn btn-sm" type="button">Reveal All</button>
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
      miniTimerAlert.textContent = "6:00 Done — Q&A!";
      miniTimerAlert.style.color = "#fb7185";
    } else if (secLeft <= 10 && nextSlide) {
      miniTimerAlert.textContent = `Handoff → ${SPEAKERS[nextSlide.speaker].shortName} in ${secLeft}s!`;
      miniTimerAlert.style.color = "#fbbf24";
    } else {
      miniTimerAlert.textContent = `${secLeft}s left in block`;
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

  // Event Listeners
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

  // Delegated clicks inside dynamic #tabContent
  tabContentEl.addEventListener("click", (e) => {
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

    const qaBtn = e.target.closest(".qa-trigger");
    if (qaBtn) {
      const item = qaBtn.closest(".qa-item");
      const open = item.classList.toggle("open");
      qaBtn.setAttribute("aria-expanded", String(open));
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
      if (hintBadge) hintBadge.textContent = isNowRevealed ? "Click to Hide" : "Click to Reveal";
    }
  });

  // Keyboard support for flashcards
  tabContentEl.addEventListener("keydown", (e) => {
    const flashcardEl = e.target.closest("[data-flashcard]");
    if (flashcardEl && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      flashcardEl.click();
    }
  });

  // Initial load from URL hash if valid
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash === "master" || initialHash === "qa" || SPEAKERS[initialHash]) {
    activeTab = initialHash;
  }

  renderActiveTab();
})();
