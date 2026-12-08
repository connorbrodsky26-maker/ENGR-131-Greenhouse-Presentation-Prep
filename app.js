/* ==========================================================================
   GHU-2 Presentation Prep Hub — Purdue ENGR 13100 Team 29
   Plain-English prep hub with 3x5 Notecard Cheat Sheets & 6-min Timer.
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
      roleTitle: "Why GHU-1 Failed & Why Our Hardware Won",
      notecard: {
        summary: "Explain why the first greenhouse (GHU-1) failed, why our new Aerogel walls + 2000 W heater beat the heavier option, and show the final decision matrix scores (4.80 vs. 2.75).",
        front: [
          "GHU-1 failed because its main CO2 sensor froze at a low number (<code>430 ppm</code>), tricking it into pumping way too much CO2 until the code crashed and the plants froze.",
          "Our GHU-2 design uses Aerogel insulation (which cuts night heat loss in half) plus a lighter <code>2000 W</code> heater instead of a heavy <code>3000 W</code> heater.",
          "On our decision matrix, our design won <code>4.80</code> to <code>2.75</code> and stayed <code>41.5 kg</code> under the <code>600 kg</code> weight limit."
        ],
        back: [
          "<strong>GHU-1 crash:</strong> CO2 stuck at <code>430 ppm</code> &rarr; went over <code>5,000 ppm</code> for <code>5,600+ min</code> &rarr; temp dropped to <code>-50 °C</code> (<code>&lt; 5 °C</code> for <code>2 hrs</code>).",
          "<strong>Decision Matrix Winner:</strong> <code>4.80</code> vs. <code>2.75</code> (show final scores only, not the whole table).",
          "<strong>Total Weight:</strong> <code>558.51 kg</code> (limit is <code>600.0 kg</code>, saving <code>$2.07M</code> at <code>$50k/kg</code>):",
          "sub:Aerogel walls: <code>345.60 kg</code> (blocks <code>50%</code> of heat loss vs. twin-wall)",
          "sub:<code>2000 W</code> heater: <code>6.00 kg</code> (uses <code>~1,140 W</code> on a <code>-70 °C</code> night = <code>43%</code> spare power)",
          "sub:Storm battery: <code>206.91 kg</code> (sized from our worst dust-storm day: <code>20.691 kWh</code> on Seed 7 Sol 10)",
          "<strong>Your Code Tune:</strong> Lowered CO2 sensor gap limit (<code>diff_limit</code>) from <code>200</code> to <code>150 ppm</code> &rarr; caught sensor issues faster and raised CO2 in-band time to <code>91.1%</code> (Seed 42), <code>92.9%</code> (Seed 7), and <code>85.5%</code> (Seed 1234)."
        ]
      },
      feynman: [
        {
          title: "Why GHU-1 Died (In Everyday English)",
          body: "GHU-1's main K30 CO2 sensor froze at 430 ppm. Because 430 is way below the 800–1000 ppm target, GHU-1 kept pumping CO2 into a sealed room with no vent, pushing CO2 past the 5,000 ppm safety limit for over 5,600 minutes. When the K30 finally unfroze, the code crashed, the heater turned off, and the -70 °C Martian night froze the room to -50 °C (under 5 °C for 2 hours), killing the lettuce."
        },
        {
          title: "Why Our Hardware Beats Brute Force",
          body: "Instead of wasting battery weight on a heavy 3000 W heater behind leaky twin-wall plastic, we wrapped GHU-2 in Aerogel insulation (cutting night heat loss in half) and used the lighter 2000 W heater. Less heat leaking out means a smaller battery and 41.49 kg of launch weight saved."
        }
      ],
      metrics: [
        { value: "4.80 vs 2.75", label: "Decision Matrix Final Score", detail: "Aerogel + 2000 W PI (4.80/5.00) beat Twin-Wall + 3000 W PID (2.75/5.00)." },
        { value: "558.51 kg", label: "Total Launch Weight", detail: "41.49 kg below the 600.0 kg limit; saves $2.07M at $50,000/kg." },
        { value: "345.60 kg", label: "Aerogel Walls", detail: "U = 0.3 W/m²K, 50% light passes through, 8.0 kg/m² × 43.2 m²." },
        { value: "6.00 kg", label: "2000 W Electric Heater", detail: "Needs ~1,140 W on a -70 °C night, leaving 43% spare heating power." },
        { value: "206.91 kg", label: "Dust-Storm Battery", detail: "Sized from our worst storm day: 20.691 kWh on Seed 7 Sol 10 / (0.80 × 125 Wh/kg)." },
        { value: "5,600+ min", label: "GHU-1 High-CO2 Failure", detail: "CO2 > 5,000 ppm; then crashed and froze under 5 °C for 2 hrs (-50 °C cabin)." }
      ],
      tuningStory: {
        title: "Caught CO2 Sensor Disagreements Earlier (diff_limit)",
        before: "diff_limit = 200 ppm in co2.py — CO2 stayed in 800–1000 ppm for 85.9% (Seed 42), 88.3% (Seed 7), 80.6% (Seed 1234).",
        change: "Lowered diff_limit from 200 ppm to 150 ppm so the code flags bad sensor gaps sooner.",
        after: "Raised CO2 in-band time to 91.1% (Seed 42), 92.9% (Seed 7), and 85.5% (Seed 1234).",
        verdict: "Kept",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "Why did you pick the 2000 W heater instead of the bigger 3000 W heater?",
          a: "Because Aerogel walls hold heat so well, the coldest -70 °C night only needs ~1,140 W. A 2000 W heater still gives us 43% spare power while keeping launch weight low and avoiding temperature swings."
        },
        {
          q: "How do you know the 206.91 kg battery is big enough for a multi-day dust storm?",
          a: "We sized it from the hardest day across all test runs — 20.691 kWh on Seed 7 Sol 10 — divided by 0.80 usable charge and 125 Wh/kg. Even with that storm battery, total weight is 558.51 kg (41.49 kg under the 600 kg limit)."
        },
        {
          q: "Why does Slide 2 only show the final scores instead of the full decision table?",
          a: "Showing just 4.80 vs. 2.75 keeps the slide clean and easy to read in 50 seconds while highlighting why Aerogel + 2000 W PI won."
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
      roleTitle: "60-Second Control Loop & Honest CO2 Sensor Checks",
      notecard: {
        summary: "Walk through how our code checks sensors and runs the 4 machines every 60 seconds (Slide 3), then show our CO2 graph proving we ignored both broken sensors (Slide 5).",
        front: [
          "Every 60 seconds, our code checks which CO2 sensor is telling the truth, runs 4 separate Python files (<code>co2</code>, <code>leds</code>, <code>heater</code>, <code>pump</code>), and saves 5 numbers in memory so runs are repeatable.",
          "Our best feature is telling a frozen sensor apart from a drifting sensor—and shutting off the CO2 valve at <code>980 ppm</code> so it is never unsafe for astronauts.",
          "On Slide 5, the cyan bands are K30 freezes and the red bands are SCD41 drifts—our actual CO2 (black line) stayed right inside <code>800–1000 ppm</code>."
        ],
        back: [
          "<strong>How we pick the honest CO2 sensor (top Q&amp;A question):</strong>",
          "sub:If sensors disagree by <code>&gt; 150 ppm</code> AND main sensor (K30) is stuck at the exact same number for <code>&ge; 2</code> minutes &rarr; K30 is frozen &rarr; use backup (SCD41).",
          "sub:If sensors disagree by <code>&gt; 150 ppm</code> while K30 is still moving &rarr; backup (SCD41) is drifting &rarr; trust K30.",
          "sub:Otherwise &rarr; average both sensors.",
          "<strong>Faults caught in commissioning test:</strong> <code>2</code> K30 freezes (<code>1209.8</code> &amp; <code>408.9 ppm</code>) + <code>9</code> SCD41 drifts (up to <code>400 ppm</code> off).",
          "<strong>CO2 Results:</strong> Target <code>900 ppm</code> | Hard shutoff at <code>&ge; 980 ppm</code> | Stayed in <code>800–1000 ppm</code> for <code>81.5%–93.4%</code> of the mission (needed <code>&ge; 65%</code>) | <code>0</code> unsafe events (<code>&ge; 5000 ppm</code>).",
          "<strong>Your Code Tune:</strong> Lowered heater gain <code>Kp_T</code> from <code>20</code> to <code>15</code> &rarr; smoothed out noisy temperature readings and cut average temp error from <code>0.18 °C</code> to <code>0.15 °C</code>."
        ]
      },
      feynman: [
        {
          title: "Every 60 Seconds, Same Exact Steps",
          body: "Every 60 seconds, the code checks the sensors and adjusts the machines the exact same way every time. It runs 4 clean Python files (co2.py, leds.py, heater.py, pump.py) and saves 5 numbers in a shared state dictionary so every test run repeats identically."
        },
        {
          title: "How We Tell a Frozen Sensor from a Drifting Sensor",
          body: "In Milestone 3 we assumed the backup SCD41 sensor never broke. Milestone 4 tests proved the SCD41 drifts up to 400 ppm off for hours (9 times), while the main K30 freezes flat (2 times: 1209.8 and 408.9 ppm). So our code checks whether the main CO2 sensor is frozen flat or the backup sensor is drifting off, so it always picks the honest sensor."
        }
      ],
      metrics: [
        { value: "Kp_T = 15", label: "Heater Gain (Smooth & Safe)", detail: "Stops adding to the heater's memory when it is already at 100%, so it doesn't overheat the room after sunrise (plus 5% failsafe)." },
        { value: "900 / 980 ppm", label: "CO2 Target & Hard Shutoff", detail: "Aims for 900 ppm; locks the CO2 valve at 0% whenever CO2 reaches ≥ 980 ppm." },
        { value: "81.5% – 93.4%", label: "CO2 In-Band Across Seeds", detail: "Seed 42 (90.00%), Seed 7 (93.39%), Seed 1234 (81.50%) — well above the ≥ 65% target." },
        { value: "0 unsafe events", label: "Crew Safety Record", detail: "Ignored 1,698 min of K30 freezes and 33,227 min of SCD41 drifts across 3 runs with zero spikes ≥ 5,000 ppm." },
        { value: "5 Saved Numbers", label: "Repeatable Run Memory", detail: "temp_integral, low_light_accum_min, k30_prev, k30_stuck_count, co2_integral." }
      ],
      tuningStory: {
        title: "Smoothed Out Heater Noise (Kp_T = 20 → 15)",
        before: "Kp_T = 20 in heater.py — average temperature error was 0.18 °C.",
        change: "Lowered heater gain Kp_T from 20 to 15 so the heater doesn't overreact to noisy temperature sensor readings.",
        after: "Cut average temperature error from 0.18 °C to 0.15 °C across all test runs.",
        verdict: "Kept",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "What if the K30 freezes at a normal-looking number like 880 ppm instead of 430 ppm?",
          a: "As soon as real cabin CO2 moves more than 150 ppm away from that stuck number, our rule sees |K30 - SCD41| > 150 AND K30 unchanged for ≥ 2 minutes, so it switches to the backup SCD41."
        },
        {
          q: "Why shut off the CO2 valve at 980 ppm if the goal is 900 ppm?",
          a: "GHU-2 has no CO2 vent — you can add CO2, not pump it out. Closing the valve early at 980 ppm leaves a safety cushion before the 1,000 ppm upper limit."
        },
        {
          q: "How do you stop the heater from overheating the room when morning arrives?",
          a: "Our heater code stops adding to the heater's memory whenever the heater is already maxed out at 100% (or off at 0%), so built-up error doesn't dump extra heat after sunrise."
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
      roleTitle: "11/11 Pass Scoreboard & Dust-Storm Temperature Graph",
      notecard: {
        summary: "Show our final pass/fail scoreboard (11/11 passed) and point to our temperature graph to show the greenhouse stayed warm right through the dust storm.",
        front: [
          "Our controller passed all <code>11</code> acceptance checks across every test mission and kept all the lettuce alive for all <code>30</code> days.",
          "Point to the orange dust-storm bar on the temperature graph (Sols 17–19): even when a storm blocked <code>97%</code> of sunlight, inside temperature stayed locked on <code>23 °C</code> day and <code>18 °C</code> night.",
          "Our LED code automatically boosted light during the storm so plants stayed above the <code>150</code> light minimum without overheating the room."
        ],
        back: [
          "<strong>Scoreboard:</strong> <code>11/11</code> checks passed | <code>30/30</code> days survived (needed <code>&ge; 28/30</code>).",
          "<strong>Temperature Accuracy:</strong> Average error <code>0.188–0.191 °C</code> per sol (<code>~0.15 °C</code> overall vs. <code>&lt; 2.5 °C</code> limit) | Stayed within <code>±2 °C</code> of target <code>99.77%</code> of the time.",
          "<strong>LED Rules (<code>leds.py</code>):</strong> Daytime light boost <code>0.8 * (250 - PAR)</code>, <code>0%</code> at night | Caps LEDs at <code>30%</code> if room temp goes over <code>28 °C</code> (unless low-light time hits <code>1440 min</code>) | <code>0</code> low-light days.",
          "<strong>Your Code Tune:</strong> Cut K30 freeze wait time (<code>stuck_count_limit</code>) from <code>3</code> ticks down to <code>2</code> ticks &rarr; spotted frozen sensors 1 minute faster (<code>91.1%</code> / <code>93.0%</code> / <code>85.9%</code> CO2 in-band)."
        ]
      },
      feynman: [
        {
          title: "What Our Test Results Prove",
          body: "We tested our code on three different 30-day missions with random dust storms (blocking 97% of sunlight for 2–5 days) and broken CO2 sensors at the same time. It passed 11 out of 11 checks on every mission and kept 100% of the lettuce alive (30/30 days)."
        },
        {
          title: "How Lights and Heat Work Together in a Storm",
          body: "Aerogel blocks half of outside sunlight, and a dust storm blocks up to 97% of the rest. So leds.py works by automatically turning up the grow lights during a dust storm so the lettuce still gets enough light above the 150 floor — and caps LEDs at 30% if the room ever gets warmer than 28 °C."
        }
      ],
      metrics: [
        { value: "11 / 11 PASS", label: "Acceptance Scoreboard", detail: "Passed every single requirement on Seeds 42, 7, and 1234." },
        { value: "30 / 30 days", label: "Crop Survival", detail: "100% lettuce survival on every run (needed ≥ 28 / 30 days)." },
        { value: "0.188–0.191 °C", label: "Average Temp Error", detail: "~0.15 °C overall vs. < 2.5 °C limit; 99.77% of all ticks stayed within ±2 °C." },
        { value: "250 light target", label: "LED Storm Boost", detail: "0.8 × (250 - PAR) during daytime, 30% cap if temp > 28 °C, 0 low-light days." }
      ],
      tuningStory: {
        title: "Spotted Frozen CO2 Sensors Faster (stuck_count_limit = 3 → 2)",
        before: "stuck_count_limit = 3 ticks in co2.py — waited 3 minutes before calling the K30 frozen.",
        change: "Cut the wait time from 3 ticks down to 2 ticks.",
        after: "Caught frozen K30 readings 1 minute sooner and raised CO2 in-band time to 91.1% (Seed 42), 93.0% (Seed 7), and 85.9% (Seed 1234).",
        verdict: "Kept",
        verdictClass: "verdict-keep"
      },
      qa: [
        {
          q: "What if the room hits 28 °C during a dust storm — do the plants lose light?",
          a: "The 30% LED cap only runs while total low-light time is under 1,440 minutes (24 hours). If the plants get close to their low-light limit, keeping the lights bright wins."
        },
        {
          q: "Why does one place say 0.19 °C temp error and another say 0.15 °C?",
          a: "0.188–0.191 °C is the daily average from our CSV log across all 30 sols, and ~0.15 °C is the simulator's overall summary — both are more than 12 times better than the 2.50 °C limit."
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
      roleTitle: "Humidity Reality Check & Team Takeaways",
      notecard: {
        summary: "Explain why humidity couldn't stay in 40–60% all the time without a dehumidifier (Slide 6), then wrap up with one lesson about the problem and one lesson about how our team worked (Slide 7).",
        front: [
          "The client asked for <code>40–60%</code> humidity, but GHU-2 has no dehumidifier and no vent—and watering the plants naturally pushes humidity up.",
          "Our pump code pauses watering whenever humidity goes above <code>62%</code> (unless the soil gets dangerously dry), hitting nearly double the <code>25%</code> acceptance target.",
          "What we learned: (1) machines affect each other (lights add heat, water adds humidity), and (2) testing changes across multiple random runs caught bad ideas before they hurt our score."
        ],
        back: [
          "<strong>Humidity Results:</strong> Stayed inside <code>40–60%</code> RH for <code>~49.6%</code> of the mission (almost double the <code>&ge; 25%</code> requirement).",
          "<strong>Water Pump Rules (<code>pump.py</code>):</strong>",
          "sub:Emergency watering (<code>80%</code> pump) if soil moisture <code>&lt; 0.16</code> (prevents drought).",
          "sub:Normal watering (<code>40%</code> pump) if soil <code>&lt; 0.25</code> AND humidity <code>&le; 62%</code>.",
          "sub:Off (<code>0%</code> pump) if soil <code>&ge; 0.25</code> OR humidity <code>&gt; 62%</code>.",
          "<strong>Recommendation:</strong> Keep the <code>&ge; 25%</code> humidity target for GHU-2; holding <code>40–60%</code> full-time would require adding a dehumidifier (extra weight and storm battery power).",
          "<strong>Your Code Tune (Great Q&amp;A story of a failed test):</strong> Tested raising heater gain <code>Kp_T</code> from <code>20</code> to <code>25</code> &rarr; sensor noise made temp error worse (<code>0.18 °C</code> &rarr; <code>0.23 °C</code>), so we changed it back to <code>20</code>."
        ]
      },
      feynman: [
        {
          title: "Why 40–60% Humidity Full-Time Isn't Possible Here",
          body: "Dr. Okafor's table asked for 40–60% humidity, but GHU-2 has no dehumidifier and no air vent — and watering the lettuce naturally pushes humidity up. With no way to remove moisture, our pump.py pauses normal watering whenever humidity goes over 62% (unless soil drops below 0.16 in a drought emergency)."
        },
        {
          title: "Two Big Lessons We Learned",
          body: "First, turning on one machine affects the others (for example, grow lights add extra heat, and watering the plants raises humidity), and broken sensors matter way more than small gain tweaks. Second, testing one change at a time across multiple random runs protected us from bad guesses — like undoing Kp_T = 25 right away when it made temperature error worse."
        }
      ],
      metrics: [
        { value: "~49.6% RH", label: "Time Inside 40–60% Band", detail: "Almost double the ≥ 25% test requirement without any dehumidifier." },
        { value: "Soil < 0.16 → 80%", label: "Emergency Drought Watering", detail: "Ignores the 62% humidity pause so plants never dry out." },
        { value: "Soil < 0.25 & RH ≤ 62%", label: "Normal Watering (40%)", detail: "Waters steadily when soil needs moisture and air isn't too humid." },
        { value: "Soil ≥ 0.25 or RH > 62%", label: "Humidity Pause (0%)", detail: "Shuts off the pump so evaporation doesn't push humidity higher." }
      ],
      tuningStory: {
        title: "Caught a Bad Heater Tune Before Shipping (Kp_T = 20 → 25 → Back to 20)",
        before: "Kp_T = 20 in heater.py — average temperature error was 0.18 °C.",
        change: "Tested raising Kp_T from 20 to 25 expecting faster heat-up.",
        after: "Sensor noise made average temperature error worse (0.18 °C → 0.23 °C), so we changed it right back to 20.",
        verdict: "Reverted",
        verdictClass: "verdict-reverted"
      },
      qa: [
        {
          q: "What would GHU-2 need to stay inside 40–60% humidity all the time?",
          a: "It would need a dedicated dehumidifier to pull water vapor out of the air, which adds launch weight near the 600 kg cap and uses extra battery power during dust storms."
        },
        {
          q: "Could pausing the pump above 62% humidity ever dry out the lettuce?",
          a: "No — the very first rule in pump.py turns the pump on at 80% whenever soil moisture drops below 0.16, so plants always get emergency water before wilting."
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
        "GHU-1 failed because its main CO2 sensor froze at 430 ppm, tricking it into pumping CO2 past 5,000 ppm for over 5,600 minutes.",
        "When that sensor finally unfroze, the code crashed, turned off the heater during a -70 °C night, and froze the lettuce at -50 °C.",
        "GHU-2 fixes both problems: it checks whether the main or backup CO2 sensor is telling the truth, cuts off CO2 at 980 ppm, and wraps the room in Aerogel."
      ],
      handoff: "Next, I'll show the hardware we picked and how our design scored on the decision matrix."
    },
    {
      num: 2,
      speaker: "thomas",
      startSec: 50,
      endSec: 100,
      durationSec: 50,
      timeRange: "0:50 – 1:40",
      rubric: "02 • Your Design (Hardware & Decision Matrix)",
      title: "Hardware Selection & Decision Matrix Score",
      cues: [
        "Our winning setup — Aerogel walls plus a 2000 W PI heater — scored 4.80 out of 5.00, beating the heavy Twin-Wall + 3000 W PID option at 2.75.",
        "Aerogel cuts night heat loss in half, so the 2000 W heater easily handles -70 °C nights (~1,140 W needed = 43% spare power) without noisy temperature swings.",
        "Total weight is 558.51 kg (345.60 kg Aerogel + 6.00 kg heater + 206.91 kg storm battery), staying 41.49 kg under the 600 kg limit and saving $2.07M."
      ],
      handoff: "Now I'll pass it to Andres to walk through how our code runs every 60 seconds."
    },
    {
      num: 3,
      speaker: "andres",
      startSec: 100,
      endSec: 155,
      durationSec: 55,
      timeRange: "1:40 – 2:35",
      rubric: "02 • Your Design (Control Flowchart)",
      title: "60-Second Control Loop & Flowchart",
      cues: [
        "Every 60 seconds, the code checks the sensors and adjusts the machines the exact same way every time across 4 Python files (co2, leds, heater, pump) using 5 saved memory numbers.",
        "Our best design choice checks whether the main CO2 sensor is frozen flat or the backup sensor is drifting off, so it always picks the honest sensor.",
        "If the two sensors disagree by > 150 ppm and K30 is stuck at the same number for ≥ 2 minutes, we trust SCD41; if K30 is moving, SCD41 is drifting so we trust K30."
      ],
      handoff: "Next, Nick will show our test scoreboard and how the greenhouse stayed warm during a 97% dust storm."
    },
    {
      num: 4,
      speaker: "nick",
      startSec: 155,
      endSec: 210,
      durationSec: 55,
      timeRange: "2:35 – 3:30",
      rubric: "03 • The Evidence (Scoreboard & Storm Temp)",
      title: "Multi-Seed Test Results & Dust-Storm Temp",
      cues: [
        "Across three 30-day test runs (Seeds 42, 7, and 1234), our code passed 11 out of 11 checks and kept all the lettuce alive for all 30 days.",
        "During the orange 97% dust-storm window (Sols 17–19), leds.py works by automatically turning up the grow lights during a dust storm so the lettuce still gets enough light (with a 30% cap above 28 °C).",
        "Meanwhile, our heater held 23 °C day and 18 °C night with ~0.19 °C average daily error and stayed within ±2 °C for 99.77% of the entire mission."
      ],
      handoff: "Back to Andres to show our second evidence graph: how our code ignored thousands of minutes of broken CO2 sensors."
    },
    {
      num: 5,
      speaker: "andres",
      startSec: 210,
      endSec: 265,
      durationSec: 55,
      timeRange: "3:30 – 4:25",
      rubric: "03 • The Evidence (CO2 Sensor Faults)",
      title: "CO2 Sensor-Fault Graph & Results",
      cues: [
        "On this graph, cyan bands show main sensor (K30) freezes and red bands show backup sensor (SCD41) drifts — our code safely ignored 1,698 min of freezes and 33,227 min of drifts.",
        "With our honest-sensor check plus a hard 0% valve shutoff at 980 ppm, the black line (real CO2) stayed inside 800–1000 ppm for 81.5%–93.4% of the mission (we only needed ≥ 65%).",
        "Most importantly, we had zero unsafe CO2 spikes (≥ 5,000 ppm) across every single test run."
      ],
      handoff: "Now Connor will explain our humidity recommendation and wrap up with what our team learned."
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
        "The client asked for 40–60% humidity, but GHU-2 has no dehumidifier and no vent — and watering the plants naturally raises humidity.",
        "Our pump code pauses watering whenever humidity goes above 62%, while still running an 80% emergency watering override if soil drops below 0.16.",
        "That keeps humidity in 40–60% for ~49.6% of the mission (nearly double the ≥ 25% target), so we recommend keeping ≥ 25% unless a dehumidifier is added."
      ],
      handoff: "To finish up, here are the two biggest takeaways from the problem and how our team worked together."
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
        "About the problem: turning on one machine affects the others (for example, grow lights add extra heat, and watering the plants raises humidity), and broken sensors are the biggest risk.",
        "About our process: changing one setting at a time and checking results across multiple random runs caught bad ideas early.",
        "For instance, raising heater gain Kp_T from 20 to 25 sounded faster, but multi-run data showed sensor noise made temp error worse (0.18 → 0.23 °C), so we changed it back."
      ],
      handoff: "Thank you — Team 29 is ready for your questions."
    }
  ];

  const QNA_FLASHCARDS = [
    {
      id: "Q1",
      speaker: "andres",
      owner: "Andres / Nick",
      q: "Q1: How does your code decide which CO2 sensor to trust when one freezes and the other drifts?",
      a: "If the sensors disagree by over 150 ppm AND the main K30 sensor has been stuck at the exact same number for 2+ minutes, K30 is frozen so we use the backup SCD41. If they disagree by over 150 ppm while K30 is still moving, SCD41 is drifting so we trust K30 (otherwise we average both)."
    },
    {
      id: "Q2",
      speaker: "andres",
      owner: "Andres / Thomas",
      q: "Q2: Why did you choose a PI heater instead of PID, and how do you stop it from overheating after night?",
      a: "The temperature sensor has small random noise, and a PID 'D' term exaggerates that noise into messy heater chatter. Our PI heater (Kp_T = 15) stops adding to the heater's memory when the heater is already at 100%, so it doesn't overheat the room after sunrise."
    },
    {
      id: "Q3",
      speaker: "thomas",
      owner: "Thomas",
      q: "Q3: How did you calculate your 558.51 kg launch weight and battery size?",
      a: "Aerogel walls are 345.60 kg (8.0 kg/m² × 43.2 m²) and the 2000 W heater is 6.00 kg. We sized the 206.91 kg battery from our worst dust-storm day (20.691 kWh on Seed 7 Sol 10), keeping total weight 41.49 kg under the 600 kg limit and saving $2.07M."
    },
    {
      id: "Q4",
      speaker: "connor",
      owner: "Connor",
      q: "Q4: Why couldn't your code keep humidity inside 40–60% all the time?",
      a: "GHU-2 has no dehumidifier and no air vent, and watering the plants naturally adds moisture to the air. Pausing the pump above 62% humidity (unless soil drops below 0.16) keeps us in-band ~49.6% of the time — almost double the 25% requirement."
    },
    {
      id: "Q5",
      speaker: "nick",
      owner: "Nick",
      q: "Q5: What happens during a 5-day 97% dust storm—do the plants run out of light or overheat from the LEDs?",
      a: "Neither — leds.py automatically turns up the grow lights during a dust storm so the lettuce still gets enough light above the 150 floor, giving 0 low-light days. If the room ever gets warmer than 28 °C, the code caps LEDs at 30% so the plants don't overheat."
    },
    {
      id: "Q6",
      speaker: "connor",
      owner: "Connor / All",
      q: "Q6: Give an example of a code change that failed and how you caught it.",
      a: "Connor tested raising heater gain Kp_T from 20 to 25 expecting faster warm-ups, but multi-run logs immediately showed sensor noise made temperature error worse (0.18 °C to 0.23 °C). We changed it right back, and Andres later lowered Kp_T to 15 (0.15 °C error)."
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

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").trim();
  }

  function renderBulletItems(items) {
    let html = "";
    let i = 0;
    while (i < items.length) {
      const item = items[i];
      if (item.startsWith("sub:")) continue;
      let subHtml = "";
      let j = i + 1;
      const subItems = [];
      while (j < items.length && items[j].startsWith("sub:")) {
        subItems.push(`<li>${items[j].slice(4)}</li>`);
        j += 1;
      }
      if (subItems.length > 0) {
        subHtml = `<ul class="index-card-sublist">${subItems.join("")}</ul>`;
      }
      html += `<li>${item}${subHtml}</li>`;
      i = j;
    }
    return html;
  }

  function buildPlainTextNotecard(sp) {
    const lines = [
      `=== ${sp.name.toUpperCase()} — 3x5 NOTECARD (${sp.slidesLabel} | ${sp.totalTime}) ===`,
      `Summary: ${sp.notecard.summary}`,
      "",
      "--- FRONT OF NOTECARD (Talking Bullets) ---",
      ...sp.notecard.front.map((b) => `* ${stripHtml(b)}`),
      "",
      "--- BACK OF NOTECARD (Key Numbers & Q&A) ---",
      ...sp.notecard.back.map((b) =>
        b.startsWith("sub:") ? `   - ${stripHtml(b.slice(4))}` : `* ${stripHtml(b)}`
      )
    ];
    return lines.join("\n");
  }

  function renderPrintableNotecards() {
    const order = ["thomas", "andres", "nick", "connor"];
    const blocksHtml = order.map((id) => {
      const sp = SPEAKERS[id];
      return `
        <div class="print-speaker-block ${sp.colorClass}">
          <h2 class="print-speaker-title" style="border-left-color:${sp.colorHex};">
            <span>#${sp.order} ${sp.name} — ${sp.slidesLabel}</span>
            <span>Time: ${sp.totalTime} | Files: ${sp.codeFiles}</span>
          </h2>
          <div class="print-two-sides">
            <div class="print-card-side">
              <div class="print-side-hdr">FRONT OF NOTECARD (Talking Bullets)</div>
              <ul>${renderBulletItems(sp.notecard.front)}</ul>
            </div>
            <div class="print-card-side">
              <div class="print-side-hdr">BACK OF NOTECARD (Numbers &amp; Q&amp;A)</div>
              <ul>${renderBulletItems(sp.notecard.back)}</ul>
            </div>
          </div>
        </div>
      `;
    }).join("");

    printableNotecardsEl.innerHTML = `
      <div class="print-sheet-header">
        <h1>Purdue ENGR 13100 Team 29 — GHU-2 Presentation 3x5 Notecards</h1>
        <span>6:00 Total • Talk naturally from your bullet points</span>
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
              <h4 class="mock-title">GHU-1 Failure &amp; GHU-2 Upgrade</h4>
            </div>
            <div class="mock-two-col">
              <div class="mock-col">
                <div class="mock-col-h bad">Why GHU-1 Failed</div>
                <ul class="mock-list">
                  <li><strong>Sensor Stuck:</strong> K30 froze at 430 ppm.</li>
                  <li><strong>Too Much CO2:</strong> &gt; 5,000 ppm for 5,600+ min.</li>
                  <li><strong>Code Crash:</strong> Unfreezing shut off heater.</li>
                  <li><strong>Crop Froze:</strong> Cabin hit -50 °C (&lt; 5 °C for 2 hr).</li>
                </ul>
              </div>
              <div class="mock-col">
                <div class="mock-col-h good">How GHU-2 Fixes It</div>
                <ul class="mock-list">
                  <li><strong>Honest-Sensor Check:</strong> Spots K30 freeze vs. SCD41 drift.</li>
                  <li><strong>Safety Shutoff:</strong> Valve locks at 980 ppm.</li>
                  <li><strong>Aerogel Walls:</strong> Cuts night heat loss 50%.</li>
                  <li><strong>Smart PI Heater:</strong> Stops memory at 100% so no overshoot.</li>
                </ul>
              </div>
            </div>
          </div>`;

      case 2:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">02 • YOUR DESIGN — HARDWARE &amp; DECISION MATRIX</div>
              <h4 class="mock-title">Selected Hardware &amp; Final Matrix Score</h4>
            </div>
            <div class="mock-kpi-row">
              <div class="mock-kpi">
                <div class="mock-kpi-num accent">4.80</div>
                <div class="mock-kpi-lbl">Matrix Winner</div>
                <div class="mock-kpi-sub">vs 2.75 runner-up</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">558.51 kg</div>
                <div class="mock-kpi-lbl">Total Weight</div>
                <div class="mock-kpi-sub">41.49 kg &lt; 600 kg limit</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">0.30</div>
                <div class="mock-kpi-lbl">Aerogel U-Value</div>
                <div class="mock-kpi-sub">345.60 kg + 206.91 kg batt</div>
              </div>
              <div class="mock-kpi">
                <div class="mock-kpi-num">2000 W</div>
                <div class="mock-kpi-lbl">PI Heater</div>
                <div class="mock-kpi-sub">~1,140 W night load</div>
              </div>
            </div>
            <div class="mock-banner">
              Bottom Line: Aerogel walls + 2000 W PI heater saves 41.49 kg ($2.07M) and avoids 3000 W PID sensor-noise swings.
            </div>
          </div>`;

      case 3:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">02 • YOUR DESIGN — 60-SECOND LOOP</div>
              <h4 class="mock-title">Every 60 Seconds: Sensors &rarr; 4 Machines (Flowchart)</h4>
            </div>
            <div class="mock-flow-row">
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 01</div>
                <div class="mock-step-name">CO2 Check</div>
                <div class="mock-step-desc">Freeze vs. drift check; 980 ppm shutoff.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 02</div>
                <div class="mock-step-name">Grow Lights</div>
                <div class="mock-step-desc">Boost in storm; 30% cap if T &gt; 28 °C.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 03</div>
                <div class="mock-step-name">Heater PI</div>
                <div class="mock-step-desc">Tracks 23 °C day / 18 °C night cleanly.</div>
              </div>
              <div class="mock-flow-step">
                <div class="mock-step-tag">STEP 04</div>
                <div class="mock-step-name">Water Pump</div>
                <div class="mock-step-desc">Waters dry soil below 62% humidity.</div>
              </div>
            </div>
            <div class="mock-banner">
              Honest-Sensor Rule: |K30 - SCD41| &gt; 150 ppm + K30 stuck &ge; 2 min &rarr; SCD41; moving K30 &rarr; K30.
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
              <div class="mock-eyebrow">03 • THE EVIDENCE — SCOREBOARD &amp; STORM TEMP</div>
              <h4 class="mock-title">11/11 Checks Passed &amp; Temperature Through Dust Storm</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot1_temperature_tracking.png" data-zoom-title="Plot 1: Greenhouse Temperature Tracking vs. Sol (Seed 42)">
              <img src="./plot1_temperature_tracking.png" alt="Greenhouse temperature tracking across 30 sols showing 23C day and 18C night with dust storm band" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>11 / 11</strong><span>All 3 Runs</span></div>
              <div class="mock-score-pill"><strong>30 / 30</strong><span>Days Alive</span></div>
              <div class="mock-score-pill"><strong>0.19 °C</strong><span>Avg Error</span></div>
              <div class="mock-score-pill"><strong>99.77%</strong><span>Within ±2 °C</span></div>
            </div>
          </div>`;

      case 5:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">03 • THE EVIDENCE — BROKEN CO2 SENSORS IGNORED</div>
              <h4 class="mock-title">CO2 Stayed Safe Despite Sensor Freezes &amp; Drifts</h4>
            </div>
            <div class="mock-plot-box" data-zoom-src="./plot2_co2_sensor_faults.png" data-zoom-title="Plot 2: CO2 Concentration and Sensor Fault Windows vs. Sol (Seed 42)">
              <img src="./plot2_co2_sensor_faults.png" alt="CO2 concentration tracking showing K30 freeze windows and SCD41 drift windows ignored" loading="lazy" />
              <span class="zoom-hint">Click to Zoom</span>
            </div>
            <div class="mock-scoreboard">
              <div class="mock-score-pill"><strong>90.00%</strong><span>Seed 42 In-Band</span></div>
              <div class="mock-score-pill"><strong>93.39%</strong><span>Seed 7 In-Band</span></div>
              <div class="mock-score-pill"><strong>81.50%</strong><span>Seed 1234 In-Band</span></div>
              <div class="mock-score-pill"><strong>0 Events</strong><span>Unsafe (≥5000)</span></div>
            </div>
          </div>`;

      case 6:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">04 • HUMIDITY RECOMMENDATION</div>
              <h4 class="mock-title">Why We Recommend Keeping ≥ 25% Humidity Target</h4>
            </div>
            <div class="mock-three-col">
              <div class="mock-tri-card">
                <h5 style="color:#1e3a5f;">Client Asked For</h5>
                <p>40–60% humidity all the time from Dr. Okafor's crop chart.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#c2410c;">Hardware Limit</h5>
                <p>No dehumidifier or vent installed; watering raises humidity.</p>
              </div>
              <div class="mock-tri-card">
                <h5 style="color:#0f766e;">Our Recommendation</h5>
                <p>Keep ≥ 25% goal; pause pump over 62% RH (unless soil &lt; 0.16).</p>
              </div>
            </div>
            <div class="mock-banner">
              Result: Pausing watering over 62% humidity keeps us in 40–60% for ~49.6% of the mission with zero drought days.
            </div>
          </div>`;

      case 7:
        return `
          <div class="slide-mockup">
            <div>
              <div class="mock-eyebrow">05 • WHAT WE LEARNED</div>
              <h4 class="mock-title">Key Lessons: The Problem &amp; Our Team Process</h4>
            </div>
            <div class="mock-takeaway-list">
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-problem">PROBLEM</span>
                <span><strong>Machines Affect Each Other:</strong> Grow lights add extra heat, watering raises humidity, and broken sensors are far riskier than small gain tweaks.</span>
              </div>
              <div class="mock-takeaway-item">
                <span class="mock-takeaway-tag tag-process">PROCESS</span>
                <span><strong>Multi-Run Testing Caught Bad Guesses:</strong> Testing one change at a time in <code>per_sol_metrics.csv</code> showed Kp_T = 25 made temp error worse (0.18 &rarr; 0.23 °C), so we undid it.</span>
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
              <div class="cues-label">Say This in Your Own Words (Don't Read the Slide)</div>
              <ul class="cues-list">
                ${slide.cues.map((c) => `<li>${c}</li>`).join("")}
              </ul>
            </div>

            <div class="handoff-box">
              <div class="handoff-label">Handoff Line &rarr; ${slide.num < 7 ? `Next: ${SPEAKERS[SLIDES[slide.num].speaker].shortName}` : "End of Slides"}</div>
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
            <h2 class="card-title" style="margin-bottom:4px;">6-Minute Presentation Order (360 Seconds)</h2>
            <div class="timeline-sub">Click any colored block to jump straight to its Slide Card &amp; talking cues below.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="printNotecardsBtn" class="btn btn-sm" type="button">Print All 4 Notecards</button>
            <button class="btn btn-primary btn-sm" type="button" data-jump-tab="qa">Open 6:00 Practice Timer &rarr;</button>
          </div>
        </div>

        <div class="timeline-bar" role="region" aria-label="6-minute speaker timeline">
          ${timelineBlocksHtml}
        </div>

        <div class="handoff-strip">
          <span class="handoff-chip"><strong>0:00–1:40</strong> Thomas (Slides 1–2)</span>
          <span class="handoff-chip"><strong>1:40</strong> &rarr; Andres (Slide 3)</span>
          <span class="handoff-chip"><strong>2:35</strong> &rarr; Nick (Slide 4)</span>
          <span class="handoff-chip"><strong>3:30</strong> &rarr; Andres (Slide 5)</span>
          <span class="handoff-chip"><strong>4:25–6:00</strong> &rarr; Connor (Slides 6–7)</span>
        </div>
      </section>

      <div class="section-heading">
        <span>Slide-by-Slide Order (ENGR 13100 Section 20.4)</span>
        <span style="font-size:0.85rem;color:var(--text-secondary);font-weight:500;">Slides 1 &rarr; 7 • Color-coded by speaker</span>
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

      <!-- 3x5 Notecard Cheat Sheet (Front & Back) -->
      <section class="notecard-section ${sp.colorClass}">
        <div class="notecard-header">
          <div>
            <h3 class="card-title" style="margin-bottom:4px;">Your 3x5 Notecard Cheat Sheet (Front &amp; Back)</h3>
            <div style="font-size:0.86rem;color:var(--text-secondary);">Copy or print this onto an index card — zero need to keep numbers in your head.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-copy" type="button" data-copy-notecard="${sp.id}">Copy Notecard Text</button>
            <button class="btn btn-sm" type="button" data-print-notecards="1">Print All 4 Notecards</button>
          </div>
        </div>

        <div class="notecard-summary">
          <strong>Simple Summary of Your Part:</strong> ${sp.notecard.summary}
        </div>

        <div class="notecard-grid">
          <div class="index-card ${sp.colorClass}">
            <div class="index-card-top">
              <span class="index-card-side">FRONT OF NOTECARD</span>
              <span class="index-card-sub">Short Bullet Cues</span>
            </div>
            <div class="index-card-body">
              <ul class="index-card-list">
                ${renderBulletItems(sp.notecard.front)}
              </ul>
            </div>
          </div>

          <div class="index-card ${sp.colorClass}">
            <div class="index-card-top">
              <span class="index-card-side">BACK OF NOTECARD</span>
              <span class="index-card-sub">Numbers &amp; Q&amp;A Backup</span>
            </div>
            <div class="index-card-body">
              <ul class="index-card-list">
                ${renderBulletItems(sp.notecard.back)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Your Role in Plain English -->
      <section class="card speaker-section">
        <h3 class="card-title">Your Part in Everyday English</h3>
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

      <!-- Numbers to Put on Your Notecard -->
      <section class="card speaker-section">
        <h3 class="card-title">Numbers to Put on Your Notecard</h3>
        <div class="metrics-grid">${metricsHtml}</div>
      </section>

      <!-- Your M4 Code Tune Story -->
      <section class="card tuning-card ${sp.colorClass} speaker-section">
        <div class="section-heading" style="margin-bottom:6px;">
          <span>Your M4 Code Tune Story: ${sp.tuningStory.title}</span>
          <span class="verdict-badge ${sp.tuningStory.verdictClass}">Result: ${sp.tuningStory.verdict}</span>
        </div>
        <div class="tuning-flow">
          <div class="tuning-step">
            <div class="tuning-step-lbl">Before</div>
            <div class="tuning-step-body">${sp.tuningStory.before}</div>
          </div>
          <div class="tuning-step">
            <div class="tuning-step-lbl">What You Changed</div>
            <div class="tuning-step-body">${sp.tuningStory.change}</div>
          </div>
          <div class="tuning-step">
            <div class="tuning-step-lbl">What Happened</div>
            <div class="tuning-step-body">${sp.tuningStory.after}</div>
          </div>
        </div>
      </section>

      <!-- Q&A Likely Aimed at You -->
      <section class="card speaker-section">
        <h3 class="card-title">Questions Instructors Might Ask You</h3>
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
    let alertHeadline = `Speaking Now: Slide ${activeSlide.num} — ${activeSpeaker.name}`;
    let alertDetail = nextSlide
      ? `Pass the mic to ${SPEAKERS[nextSlide.speaker].shortName} (Slide ${nextSlide.num}) in ${secLeftInBlock}s`
      : `Last slide — wrap up in ${secLeftInBlock}s`;

    if (isOvertime) {
      alertClass = "handoff-now";
      alertHeadline = "6:00 TIME IS UP — OPEN FOR Q&A";
      alertDetail = `Over 6:00 by +${fmtTime(timerSec - TOTAL_SECONDS)}`;
    } else if (isHandoffNow && nextSlide) {
      alertClass = "handoff-now";
      alertHeadline = `PASS THE MIC NOW &rarr; ${SPEAKERS[nextSlide.speaker].name.toUpperCase()} (SLIDE ${nextSlide.num})`;
      alertDetail = `Say: “${activeSlide.handoff}”`;
    } else if (isHandoffWarn && nextSlide) {
      alertClass = "warning";
      alertHeadline = `HEADS UP (${secLeftInBlock}s left) &rarr; ${SPEAKERS[nextSlide.speaker].shortName.toUpperCase()} IS NEXT`;
      alertDetail = `Finish your last point and transition to Slide ${nextSlide.num}.`;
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
            <span class="badge badge-mono flashcard-toggle-label">${isRevealed ? "Click to Hide" : "Click to Show"}</span>
          </div>
          <h4 class="flashcard-q">${card.q}</h4>
          <div class="flashcard-prompt">Tap to show a quick 2-sentence answer you can read right off this card.</div>
          <div class="flashcard-a">${card.a}</div>
        </article>
      `;
    }).join("");

    return `
      <!-- 6-Minute Live Practice Timer -->
      <section class="timer-console">
        <div class="timer-top-row">
          <div class="timer-clock-box">
            <span id="liveClock" class="timer-main-clock" style="color:${isOvertime ? "#fb7185" : activeSpeaker.colorHex};">${fmtTime(timerSec)}</span>
            <span class="timer-total-label">/ 6:00 (360s) • Time left in slide: <strong id="blockRemaining">${fmtTime(secLeftInBlock)}</strong></span>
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
            <div class="cues-label">Slide #${activeSlide.num} Talking Bullets (${activeSpeaker.shortName})</div>
            <ul class="cues-list">
              ${activeSlide.cues.map((c) => `<li>${c}</li>`).join("")}
            </ul>
          </div>
          <div class="handoff-box ${activeSpeaker.colorClass}">
            <div class="handoff-label">Handoff Line</div>
            <p class="handoff-text">“${activeSlide.handoff}”</p>
            <div style="margin-top:12px;">
              <button class="btn btn-sm" type="button" data-jump-tab="${activeSpeaker.id}">Open ${activeSpeaker.shortName}'s Notecard</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Simple Q&A Cards -->
      <section>
        <div class="flashcards-header">
          <div>
            <h2 class="section-heading" style="margin-bottom:2px;">Quick Q&amp;A Cheat Cards (Top 6 Instructor Questions)</h2>
            <div style="font-size:0.88rem;color:var(--text-secondary);">Short 2-sentence answers in everyday English — click any card to view or read aloud during Q&amp;A.</div>
          </div>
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
      miniTimerAlert.textContent = "6:00 Done — Q&A!";
      miniTimerAlert.style.color = "#fb7185";
    } else if (secLeft <= 10 && nextSlide) {
      miniTimerAlert.textContent = `Pass mic → ${SPEAKERS[nextSlide.speaker].shortName} in ${secLeft}s!`;
      miniTimerAlert.style.color = "#fbbf24";
    } else {
      miniTimerAlert.textContent = `${secLeft}s left in slide`;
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
    const text = buildPlainTextNotecard(sp);

    const markCopied = () => {
      if (!btnEl) return;
      const orig = "Copy Notecard Text";
      btnEl.textContent = "Copied!";
      btnEl.classList.add("copied");
      window.setTimeout(() => {
        btnEl.textContent = orig;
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
      // Ignore if clipboard blocked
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
    if (e.target.id === "printNotecardsBtn" || e.target.closest("[data-print-notecards]")) {
      window.print();
      return;
    }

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
      if (hintBadge) hintBadge.textContent = isNowRevealed ? "Click to Hide" : "Click to Show";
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

  // Initial load
  renderPrintableNotecards();
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash === "master" || initialHash === "qa" || SPEAKERS[initialHash]) {
    activeTab = initialHash;
  }

  renderActiveTab();
})();
