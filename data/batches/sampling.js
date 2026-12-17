export const SAMPLING_QUESTIONS = [
  {
    "id": 15,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Methods vs Methodology",
    "lectureRef": "L9, Slide 17",
    "difficulty": "recall",
    "question": "A reviewer notes that a student's Methodology chapter lists instrument models and SPSS steps but omits why stratified sampling was chosen. Under Lecture 9 definitions, which element is missing?",
    "options": [
      "The research strategy and design rationale",
      "The specific tools used to collect field readings",
      "The raw SPSS output tables from assumption checks",
      "The reference list of peer-reviewed field manuals"
    ],
    "answerIndex": 0,
    "explanation": "Lecture 9 distinguishes Methods (the tools used to collect and analyze data) from Methodology (the overall research strategy, rationale, and justification for employing those methods). Instrument tools belong to Methods; SPSS outputs belong in the Appendix; references belong in the Reference list."
  },
  {
    "id": 16,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Simple random sampling prerequisite",
    "lectureRef": "L3, Slides 71-73; L9, Slide 24",
    "difficulty": "recall",
    "question": "Before drawing a simple random sample of 60 households in Sha Tin without replacement, what must the researcher first obtain?",
    "options": [
      "A map grouping blocks into naturally occurring clusters",
      "A breakdown of households into equal income brackets",
      "A complete sampling frame listing eligible households",
      "A fixed interval K separating adjacent housing blocks"
    ],
    "answerIndex": 2,
    "explanation": "Simple random sampling requires a complete sampling frame so every eligible household has a known, equal, non-zero probability of selection. Grouping into natural clusters belongs to cluster sampling; income brackets belong to stratified sampling; a fixed interval K belongs to systematic sampling."
  },
  {
    "id": 17,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Validity vs Reliability",
    "lectureRef": "L3, Slides 88-92",
    "difficulty": "recall",
    "question": "A dissolved oxygen probe dipped repeatedly into a 6.0 mg/L calibration standard reads 8.0, 8.0, 8.1, and 8.0 mg/L. How is this instrument classified?",
    "options": [
      "High validity and high reliability",
      "High validity and low reliability",
      "Low validity and low reliability",
      "Low validity and high reliability"
    ],
    "answerIndex": 3,
    "explanation": "Reliability reflects consistency on repeated measurements (tight spread around 8.0 mg/L), whereas validity reflects hitting the true target value (6.0 mg/L). Because the readings are consistent yet systematically offset by +2.0 mg/L, the probe has low validity and high reliability."
  },
  {
    "id": 18,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Cluster vs Stratified sampling",
    "lectureRef": "L3, Slides 76-79; L9, Slide 24",
    "difficulty": "apply",
    "question": "Two researchers design separate surveys of Hong Kong secondary students as summarized below. Which pair correctly identifies their sampling methods?",
    "table": {
      "caption": "Comparison of Two Student Survey Plans",
      "headers": ["Plan", "Population Grouping", "Selection Rule"],
      "rows": [
        ["Plan 1", "All 450 secondary schools", "Randomly pick 8 schools; survey all students inside those 8 schools"],
        ["Plan 2", "6 grade levels (S1 to S6)", "Randomly pick 40 students from each of the 6 grade levels"]
      ]
    },
    "options": [
      "Plan 1: Stratified random; Plan 2: Cluster",
      "Plan 1: Cluster; Plan 2: Stratified random",
      "Plan 1: Systematic; Plan 2: Stratified random",
      "Plan 1: Cluster; Plan 2: Simple random"
    ],
    "answerIndex": 1,
    "explanation": "Plan 1 randomly selects naturally occurring groups (schools) and surveys every member inside them, which is cluster sampling. Plan 2 divides the population by a shared characteristic (grade level) and draws random samples from every stratum, which is stratified random sampling."
  },
  {
    "id": 19,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Quasi-experimental study design",
    "lectureRef": "L3, Slides 48-51; L9, Slides 19-23",
    "difficulty": "apply",
    "question": "An NGO runs a recycling workshop. Residents who sign up form the workshop group, while older non-volunteers from a nearby estate serve as the comparison group. Which study design is this?",
    "options": [
      "Quasi-experimental study",
      "True experimental field trial",
      "Non-experimental field survey",
      "Cross-sectional census survey"
    ],
    "answerIndex": 0,
    "explanation": "There is an intervention and a comparison group, but assignment to groups is non-random (based on self-selection and age), which defines a quasi-experimental (semi-experimental) study. True experiments require random assignment; non-experimental studies lack a controlled intervention comparison; a census measures the entire population."
  },
  {
    "id": 20,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Two-step sampling plan size calculation",
    "lectureRef": "L9, Slides 27-28",
    "difficulty": "apply",
    "question": "A restaurant study divides each day into three meal periods (morning, noon, afternoon) and draws 12 random diners per period over 4 days. Six forms were returned blank and discarded. What is the design and usable sample size?",
    "table": {
      "caption": "Field Collection Log",
      "headers": ["Stratum", "Target per Day", "Days", "Blank Forms"],
      "rows": [
        ["Morning", "12", "4", "2"],
        ["Noon", "12", "4", "3"],
        ["Afternoon", "12", "4", "1"]
      ]
    },
    "options": [
      "Stratified random; usable N = 144",
      "Stratified random; usable N = 108",
      "Stratified random; usable N = 138",
      "Stratified random; usable N = 132"
    ],
    "answerIndex": 2,
    "explanation": "Target sample = 12 diners x 3 periods x 4 days = 144. Subtracting the 6 blank forms (2 + 3 + 1) leaves usable N = 138. Distractor 144 ignores the discarded blank forms; 108 uses 3 days instead of 4; 132 subtracts 12 instead of 6."
  },
  {
    "id": 21,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Systematic sampling periodic bias",
    "lectureRef": "L3, Slides 74-75; L9, Slide 24",
    "difficulty": "apply",
    "question": "Along a 100 m rocky shore where rock ridges and tidal pools alternate roughly every 5 m, an ecologist picks a random starting mark and places a quadrat every 5 m. Which bias threatens this plan?",
    "options": [
      "Self-selection bias from visible shore features",
      "Conditioning bias from repeated transect visits",
      "Non-response bias from inaccessible rock pools",
      "Periodic bias matching the shore's spatial cycle"
    ],
    "answerIndex": 3,
    "explanation": "When the fixed interval K (5 m) coincides with a cyclical pattern in the habitat (ridges/pools every 5 m), systematic sampling can repeatedly hit only ridges or only pools, creating periodic bias. Self-selection and non-response apply to human surveys; conditioning applies to repeated longitudinal questioning."
  },
  {
    "id": 22,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Longitudinal design & conditioning effect",
    "lectureRef": "L3, Slides 43-47",
    "difficulty": "apply",
    "question": "A team interviews the exact same 80 country-park hikers four times over two years to track shifts in conservation attitudes. Which design and respondent artifact apply?",
    "options": [
      "Cross-sectional; recall bias",
      "Longitudinal; conditioning effect",
      "Before-and-after; self-selection",
      "Retrospective; non-sampling error"
    ],
    "answerIndex": 1,
    "explanation": "Three or more contacts with the same study population define a longitudinal study, whose key drawback in Lecture 3 is the conditioning effect (repeated questioning alters how respondents think and answer). Cross-sectional has 1 contact; before-and-after has 2 contacts; retrospective looks backward at past events."
  },
  {
    "id": 23,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Non-probability sampling for hidden populations",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "apply",
    "question": "A conservation researcher needs to interview unlicensed wildlife traders in a city where no public registry or directory exists. Which sampling approach is most appropriate?",
    "options": [
      "Snowball sampling",
      "Voluntary sampling",
      "Convenience sampling",
      "Systematic sampling"
    ],
    "answerIndex": 0,
    "explanation": "Snowball sampling uses initial contacts to refer other eligible respondents in their network, making it suited for hard-to-reach or hidden populations without a sampling frame. Voluntary and convenience sampling fail to reach hidden groups; systematic sampling requires an ordered frame."
  },
  {
    "id": 24,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Cronbach's alpha reliability thresholds",
    "lectureRef": "L3, Slides 93-95",
    "difficulty": "apply",
    "question": "Four multi-item pilot scales were tested before a household energy survey. Under Lecture 3 thresholds, which scale requires item revision due to poor internal consistency?",
    "table": {
      "caption": "Pilot Questionnaire Internal Consistency",
      "headers": ["Scale", "Items", "Cronbach's Alpha"],
      "rows": [
        ["Scale A", "6", "0.86"],
        ["Scale B", "5", "0.68"],
        ["Scale C", "5", "0.44"],
        ["Scale D", "4", "0.77"]
      ]
    },
    "options": [
      "Scale A (0.86): too high, implying redundant items",
      "Scale B (0.68): below the 0.80 very good cutoff",
      "Scale C (0.44): below the 0.50 unreliable cutoff",
      "Scale D (0.77): too few items for valid scoring"
    ],
    "answerIndex": 2,
    "explanation": "In ENVM7015 Lecture 3, Cronbach's alpha > 0.80 indicates very good reliability (Scale A), while values < 0.50 indicate a very unreliable scale needing revision (Scale C = 0.44). Scales B (0.68) and D (0.77) are moderate to acceptable rather than very unreliable."
  },
  {
    "id": 25,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Proportionate stratified allocation",
    "lectureRef": "L3, Slide 79",
    "difficulty": "apply",
    "question": "A park expects 1,000 visitors distributed across three age groups as shown below. For a proportionate stratified random sample of N = 80 visitors, how many should be sampled from each age group?",
    "table": {
      "caption": "Expected Park Visitor Population (Total = 1,000)",
      "headers": ["Age Group", "Population Count", "Share"],
      "rows": [
        ["18-30", "400", "40%"],
        ["31-55", "350", "35%"],
        ["56+", "250", "25%"]
      ]
    },
    "options": [
      "27, 27, and 26 visitors",
      "40, 35, and 25 visitors",
      "30, 30, and 20 visitors",
      "32, 28, and 20 visitors"
    ],
    "answerIndex": 3,
    "explanation": "Multiply N = 80 by each stratum's share: 40% of 80 = 32, 35% of 80 = 28, and 25% of 80 = 20 (sum = 80). Distractor (27, 27, 26) uses equal allocation instead of proportionate; (40, 35, 25) forgets to scale from 100 to 80; (30, 30, 20) miscalculates 40% and 35%."
  },
  {
    "id": 26,
    "type": "tf",
    "topic": "sampling",
    "subtopic": "Sample size vs selection bias",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "apply",
    "question": "True or False: Increasing the sample size reduces sampling error, yet it does not remove systematic self-selection bias built into a convenience sample.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. Larger sample sizes reduce random sampling error, but if the sampling mechanism itself is biased (such as convenience or voluntary sampling), collecting more responses repeats the same selection bias."
  },
  {
    "id": 27,
    "type": "tf",
    "topic": "sampling",
    "subtopic": "Causation in non-experimental studies",
    "lectureRef": "L3, Slides 48-51; L9, Slide 23",
    "difficulty": "apply",
    "question": "True or False: A non-experimental field survey with N = 1,000 respondents and a statistically significant association (P < 0.001) establishes a true cause-and-effect relationship without a control group.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Lecture 9 (Slide 23) notes that non-experimental studies lack a comparison/control group and have many confounding externalities, so even with large N and P < 0.001 they cannot demonstrate true cause-and-effect."
  },
  {
    "id": 28,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Comparing observational vs experimental plans",
    "lectureRef": "L9, Slides 28-33",
    "difficulty": "exam",
    "question": "Two teams propose plans to evaluate bio-degradable straws at a cafe, summarized below. Which statement accurately contrasts Plan A and Plan B?",
    "table": {
      "caption": "Proposed Research Plans for Cafe Straw Trial",
      "headers": ["Plan", "Protocol", "Variables Recorded"],
      "rows": [
        ["Plan A", "Give all diners bio-degradable straws; survey 10 diners per meal period over 3 days", "Diner age; 1-5 ease-of-use rating"],
        ["Plan B", "Randomly assign 30 diners to plastic straws and 30 diners to bio-degradable straws", "Straw type; 1-5 ease-of-use rating"]
      ]
    },
    "options": [
      "Plan A is experimental; diner age is the response.",
      "Plan B is experimental; straw type is explanatory.",
      "Plan A is quasi-experimental; meal period is response.",
      "Plan B is non-experimental; rating is explanatory."
    ],
    "answerIndex": 1,
    "explanation": "Plan B randomly assigns diners to treatment (bio-degradable) vs control (plastic), making it an experimental design with straw type as the explanatory variable and ease-of-use rating as the response. Plan A has no control treatment (non-experimental), and diner age is an explanatory variable, not a response."
  },
  {
    "id": 29,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Reference period classification",
    "lectureRef": "L3, Slides 43-47",
    "difficulty": "exam",
    "question": "A researcher retrieves archived harbor water data from 2018-2023 and continues sampling the same stations from 2026-2028 after a sewage upgrade. She calls it a 'cross-sectional retrospective study'. Which Kumar (2011) label is accurate?",
    "options": [
      "Retrospective-prospective study",
      "Cross-sectional retrospective study",
      "Prospective experimental study",
      "Before-and-after cross-sectional"
    ],
    "answerIndex": 0,
    "explanation": "Combining past records (2018-2023, retrospective) with ongoing future data collection (2026-2028, prospective) defines a retrospective-prospective study under Kumar (2011). It is not cross-sectional (which takes a single time snapshot) and not experimental (no randomized control stations)."
  },
  {
    "id": 30,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Voluntary response bias diagnosis",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "exam",
    "question": "An agency posts an optional QR code at a trailhead asking hikers to rate a new visitor quota (1 = strongly oppose, 5 = strongly support). Based on the distribution below, which sampling method and bias best explain the pattern?",
    "table": {
      "caption": "QR Survey Responses (N = 250)",
      "headers": ["Score 1", "Score 2", "Score 3", "Score 4", "Score 5"],
      "rows": [
        ["38%", "11%", "8%", "13%", "30%"]
      ]
    },
    "options": [
      "Cluster sampling; periodic interval bias",
      "Stratified sampling; non-response bias",
      "Voluntary response; strong-opinion bias",
      "Snowball sampling; network referral bias"
    ],
    "answerIndex": 2,
    "explanation": "Posting an open QR code lets hikers opt in themselves (voluntary response sampling), which disproportionately attracts people with strong positive or negative feelings (68% at scores 1 and 5 vs 8% neutral). Cluster, stratified, and snowball sampling do not produce this opt-in bimodal pattern."
  },
  {
    "id": 31,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Replication checklist for methodology",
    "lectureRef": "L9, Slides 16-18",
    "difficulty": "exam",
    "question": "A student group submits the Stage 1 methodology summary below so the instructor can simulate a dataset. Which required specification from Lecture 9 is still missing?",
    "table": {
      "caption": "Stage 1 Methodology Summary (Robin's Nest Country Park)",
      "headers": ["Component", "Submitted Specification"],
      "rows": [
        ["Target population", "Adult weekend hikers completing the main loop"],
        ["Sampling plan", "Stratified random across morning and afternoon"],
        ["Sample size", "n = 30 hikers per time slot (N = 60)"],
        ["Response variable", "Trail completion time (continuous, minutes)"]
      ]
    },
    "options": [
      "The Cronbach's alpha score of a pilot survey",
      "The exact SPSS tables from post-hoc checking",
      "The calculated sample mean and standard error",
      "The explanatory variables and their data types"
    ],
    "answerIndex": 3,
    "explanation": "Lecture 9 (Slide 18) lists five items required to reproduce a study or simulate data: sampling plan, response variables, explanatory variables, sample size, and data types. The table omits the explanatory variables (e.g., age, hiking experience) and their types. Cronbach's alpha applies only to multi-item Likert scales; post-hoc tables and sample mean/SE come after data collection."
  },
  {
    "id": 32,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Multi-stage vs single-stage cluster and stratified",
    "lectureRef": "L3, Slides 76-79",
    "difficulty": "exam",
    "question": "A team lists all 18 districts, picks 4 districts at random, and then randomly selects 25 households from a registry within each chosen district. Why is this neither single-stage cluster nor stratified sampling?",
    "options": [
      "It uses a registry, whereas neither method uses frames.",
      "It omits 14 districts and subsamples inside those 4.",
      "It selects 25 households, which violates equal probability.",
      "It samples districts first, which makes it non-probability."
    ],
    "answerIndex": 1,
    "explanation": "Stratified sampling samples from EVERY stratum (all 18 districts), whereas single-stage cluster sampling surveys ALL members inside each chosen cluster. Because this design omits 14 districts (not stratified) and only subsamples 25 households inside each chosen district (not single-stage cluster), it is two-stage cluster sampling."
  },
  {
    "id": 33,
    "type": "mc",
    "topic": "sampling",
    "subtopic": "Quantitative validity vs reliability comparison",
    "lectureRef": "L3, Slides 88-92",
    "difficulty": "exam",
    "question": "Three PM2.5 sensors are tested five times against a certified 50.0 ug/m3 reference chamber. Based on the summary below, how do Sensor Y and Sensor Z compare?",
    "table": {
      "caption": "Chamber Calibration Summary (True Value = 50.0 ug/m3, n = 5)",
      "headers": ["Sensor", "5 Readings (ug/m3)", "Mean", "SD"],
      "rows": [
        ["Sensor X", "49.8, 50.3, 49.9, 50.1, 50.0", "50.02", "0.19"],
        ["Sensor Y", "62.1, 61.9, 62.0, 62.2, 61.8", "62.00", "0.16"],
        ["Sensor Z", "38.0, 62.0, 44.0, 56.0, 50.0", "50.00", "9.38"]
      ]
    },
    "options": [
      "Y is more reliable than Z, but Y has systematic bias.",
      "Z is more reliable than Y, because its mean hits 50.0.",
      "Y has higher validity than Z, because its SD is smaller.",
      "Z has both high reliability and high validity overall."
    ],
    "answerIndex": 0,
    "explanation": "Sensor Y has the tightest repeatability (SD = 0.16 vs Z's SD = 9.38), so Y is far more reliable, but its mean of 62.00 shows a +12.0 ug/m3 systematic bias (low validity). Sensor Z averages 50.00 by cancelling wide random errors, meaning low reliability."
  },
  {
    "id": 34,
    "type": "tf",
    "topic": "sampling",
    "subtopic": "Adapting planned statistical analyses",
    "lectureRef": "L9, Slides 10 & 25",
    "difficulty": "exam",
    "question": "True or False: Once a parametric test is proposed in a Stage 1 methodology plan, the researcher must keep that exact test in Stage 2 even if the collected data fail normality and variance assumptions.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Lecture 9 (Slides 10 and 25) explicitly states that researchers can and should adjust their statistical approach after exploring the actual dataset obtained, because real data do not always meet initial assumptions."
  }
];
