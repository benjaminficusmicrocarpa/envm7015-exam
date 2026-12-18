export const CASES_PART3_QUESTIONS = [
  // =========================================================================
  // CASE 11: Seawater Nitrate Across Two Shores (IDs 151-155)
  // =========================================================================
  {
    "id": 151,
    "type": "mc",
    "caseId": "case11",
    "caseTitle": "Seawater Nitrate Concentrations Across Two Rocky Shores",
    "caseStem": "A coastal water team compares dissolved nitrate concentration (mg/L, continuous ratio) between an urbanized shore (Shore 1, n = 15) and a rural shore (Shore 2, n = 15; total N = 30). Due to boat scheduling, Shore 1 was sampled during an outgoing ebb tide while Shore 2 was sampled six hours later during an incoming flood tide. Two Shore 1 stations near a stormwater drain showed extreme spikes (28.5 and 34.0 mg/L), making Shore 1 strongly right-skewed. The team checks normality before choosing between an independent t-test and a non-parametric alternative.",
    "topic": "sampling",
    "subtopic": "Confounding variation from mismatched tidal timing",
    "lectureRef": "L4, Slides 8-12",
    "difficulty": "apply",
    "question": "Sampling Shore 1 at ebb tide and Shore 2 at flood tide introduces which source of variation into the shore comparison?",
    "options": [
      "Random sampling error that shrinks as n rises.",
      "Explainable confounding variation tied to tidal phase.",
      "Non-sampling error caused by the nitrate probe.",
      "Natural biological variation among coastal organisms."
    ],
    "answerIndex": 1,
    "explanation": "Because tidal phase (ebb vs flood) systematically shifts coastal dilution and differs completely between the two shores, it is explainable/confounding variation across time. Option A describes chance sample-to-sample variability; Option C describes measurement/instrument error; Option D describes inherent biological differences."
  },
  {
    "id": 152,
    "type": "mc",
    "caseId": "case11",
    "caseTitle": "Seawater Nitrate Concentrations Across Two Rocky Shores",
    "caseStem": "A coastal water team compares dissolved nitrate concentration (mg/L, continuous ratio) between an urbanized shore (Shore 1, n = 15) and a rural shore (Shore 2, n = 15; total N = 30). Due to boat scheduling, Shore 1 was sampled during an outgoing ebb tide while Shore 2 was sampled six hours later during an incoming flood tide. Two Shore 1 stations near a stormwater drain showed extreme spikes (28.5 and 34.0 mg/L), making Shore 1 strongly right-skewed. The team checks normality before choosing between an independent t-test and a non-parametric alternative.",
    "topic": "descriptive",
    "subtopic": "Choosing Median/IQR over Mean/SD for skewed shore data",
    "lectureRef": "L4, Slides 24-39",
    "difficulty": "apply",
    "question": "From the Descriptives table below, why is Median + IQR more representative than Mean + SD for summarizing Shore 1?",
    "table": {
      "caption": "Descriptives: Seawater Nitrate (mg/L), N = 30",
      "headers": ["Shore", "N", "Mean", "SD", "Median", "IQR"],
      "rows": [
        ["Shore 1 (Urban)", "15", "8.40", "9.80", "4.10", "2.60"],
        ["Shore 2 (Rural)", "15", "2.15", "0.65", "2.10", "0.85"]
      ]
    },
    "options": [
      "SD (9.80) exceeds Mean (8.40), which makes SD undefined.",
      "Median (4.10) equals the arithmetic mean after ranking.",
      "IQR (2.60) is computed by dividing SD by sqrt(15).",
      "Two spikes inflate Mean (8.40) and SD (9.80) sharply."
    ],
    "answerIndex": 3,
    "explanation": "The two extreme drain spikes pull Shore 1's Mean (8.40) to more than double its Median (4.10) and inflate SD to 9.80, whereas Median and IQR remain robust. Option A is false (SD > Mean is mathematically valid for skewed data); Option B is false; Option C confuses IQR with SE."
  },
  {
    "id": 153,
    "type": "mc",
    "caseId": "case11",
    "caseTitle": "Seawater Nitrate Concentrations Across Two Rocky Shores",
    "caseStem": "A coastal water team compares dissolved nitrate concentration (mg/L, continuous ratio) between an urbanized shore (Shore 1, n = 15) and a rural shore (Shore 2, n = 15; total N = 30). Due to boat scheduling, Shore 1 was sampled during an outgoing ebb tide while Shore 2 was sampled six hours later during an incoming flood tide. Two Shore 1 stations near a stormwater drain showed extreme spikes (28.5 and 34.0 mg/L), making Shore 1 strongly right-skewed. The team checks normality before choosing between an independent t-test and a non-parametric alternative.",
    "topic": "inferential",
    "subtopic": "Shapiro-Wilk failure in one of two independent groups",
    "lectureRef": "L5, Slides 24-28, 76-78",
    "difficulty": "exam",
    "question": "Based on the SPSS Tests of Normality table below, which test should replace the standard independent-samples t-test if no transformation is used?",
    "table": {
      "caption": "Tests of Normality (Shapiro-Wilk)",
      "headers": ["Shore", "Statistic (W)", "df", "Sig."],
      "rows": [
        ["Shore 1 (Urban)", ".784", "15", ".002"],
        ["Shore 2 (Rural)", ".945", "15", ".448"]
      ]
    },
    "options": [
      "Mann-Whitney U test, since Shore 1 fails normality (.002).",
      "Paired-samples t-test, since both shores have n = 15.",
      "Kruskal-Wallis test, since Shore 2 passes normality (.448).",
      "Standard independent t-test, since Shore 2 passes normality."
    ],
    "answerIndex": 0,
    "explanation": "Because Shore 1 violates normality (Shapiro-Wilk Sig. = .002 <= 0.05), the standard independent t-test assumption fails; without transformation or GzLM, the non-parametric counterpart for 2 independent groups is the Mann-Whitney U test. Option B wrongly uses a paired test; Option C is for >2 groups; Option D ignores Shore 1's violation."
  },
  {
    "id": 154,
    "type": "mc",
    "caseId": "case11",
    "caseTitle": "Seawater Nitrate Concentrations Across Two Rocky Shores",
    "caseStem": "A coastal water team compares dissolved nitrate concentration (mg/L, continuous ratio) between an urbanized shore (Shore 1, n = 15) and a rural shore (Shore 2, n = 15; total N = 30). Due to boat scheduling, Shore 1 was sampled during an outgoing ebb tide while Shore 2 was sampled six hours later during an incoming flood tide. Two Shore 1 stations near a stormwater drain showed extreme spikes (28.5 and 34.0 mg/L), making Shore 1 strongly right-skewed. The team checks normality before choosing between an independent t-test and a non-parametric alternative.",
    "topic": "inferential",
    "subtopic": "Reading SPSS Mann-Whitney U output and rank trade-off",
    "lectureRef": "L5, Slides 76-78",
    "difficulty": "exam",
    "question": "From the SPSS Mann-Whitney U output below, which interpretation is accurate?",
    "table": {
      "caption": "Mann-Whitney U Ranks & Test Statistics (U = 42.0, Z = -2.92, Asymp. Sig. = .003)",
      "headers": ["Shore", "N", "Mean Rank", "Sum of Ranks"],
      "rows": [
        ["Shore 1 (Urban)", "15", "20.20", "303.0"],
        ["Shore 2 (Rural)", "15", "10.80", "162.0"]
      ]
    },
    "options": [
      "Shore 1 averages 20.20 mg/L nitrate vs 10.80 mg/L on Shore 2.",
      "Shore 2 is significantly higher because Z = -2.92 is negative.",
      "Shore 1 ranks significantly higher than Shore 2 (P = 0.003).",
      "No difference exists because U = 42.0 exceeds total N = 30."
    ],
    "answerIndex": 2,
    "explanation": "Shore 1 has the higher Mean Rank (20.20 vs 10.80) and Asymp. Sig. = .003 (<= 0.05), confirming significantly higher nitrate on Shore 1 (comparing ranked distributions/medians). Option A confuses Mean Rank with raw mg/L; Option B misreads the sign of Z; Option D invents a U > N rule."
  },
  {
    "id": 155,
    "type": "mc",
    "caseId": "case11",
    "caseTitle": "Seawater Nitrate Concentrations Across Two Rocky Shores",
    "caseStem": "A coastal water team compares dissolved nitrate concentration (mg/L, continuous ratio) between an urbanized shore (Shore 1, n = 15) and a rural shore (Shore 2, n = 15; total N = 30). Due to boat scheduling, Shore 1 was sampled during an outgoing ebb tide while Shore 2 was sampled six hours later during an incoming flood tide. Two Shore 1 stations near a stormwater drain showed extreme spikes (28.5 and 34.0 mg/L), making Shore 1 strongly right-skewed. The team checks normality before choosing between an independent t-test and a non-parametric alternative.",
    "topic": "concepts",
    "subtopic": "SE vs SD error bars in scientific figures",
    "lectureRef": "L5, Slides 33-38; L12, Slides 20-35",
    "difficulty": "exam",
    "question": "A teammate switches the Shore 2 bar chart error bars from +/- SD (0.65) to +/- SE (0.17) to make the data look cleaner. What do SE error bars actually represent?",
    "options": [
      "The spread of individual water samples around the mean.",
      "The precision of the sample mean (SD / sqrt(n)).",
      "The interquartile range spanning the middle 50% of data.",
      "The exact minimum and maximum readings on Shore 2."
    ],
    "answerIndex": 1,
    "explanation": "SE = SD / sqrt(n) quantifies the precision of the estimated sample mean (and shrinks as n grows), whereas SD describes the spread of individual observations. Option A describes SD; Option C describes IQR; Option D describes the range."
  },

  // =========================================================================
  // CASE 12: Questionnaire Scale Reliability (IDs 156-160)
  // =========================================================================
  {
    "id": 156,
    "type": "mc",
    "caseId": "case12",
    "caseTitle": "Pilot Questionnaire Reliability for Green-Energy Support",
    "caseStem": "A postgraduate student designs a 5-item questionnaire to measure Hong Kong residents' 'willingness to pay for renewable electricity', with each statement rated from 1 (strongly disagree) to 5 (strongly agree). She pilots the 5 items on N = 50 randomly sampled respondents and sums the 5 item scores into a composite scale score (range 5 to 25). Unknown to her, Item 4 was phrased negatively ('Renewable energy tariffs are too expensive for my household') but left un-reversed when entering data into SPSS, causing a sharp drop in internal consistency.",
    "topic": "concepts",
    "subtopic": "Likert item vs composite Likert scale",
    "lectureRef": "L3, Slide 45",
    "difficulty": "apply",
    "question": "Under ENVM7015 Lecture 3 conventions, how is the summed 5-to-25 composite score classified compared to a single 1-to-5 statement?",
    "options": [
      "Composite score is Nominal; single statement is Ratio.",
      "Composite score is Ratio; single statement is Nominal.",
      "Composite score is a Likert scale (Interval); one item is a Likert item.",
      "Composite score is Ordinal; single statement is Interval."
    ],
    "answerIndex": 2,
    "explanation": "Lecture 3 (Slide 45) distinguishes a single statement (Likert item) from the summed total of multiple Likert items measuring a latent construct (Likert scale), classifying the Likert scale as Interval data. Options A, B, and D scramble the NOIR scales."
  },
  {
    "id": 157,
    "type": "mc",
    "caseId": "case12",
    "caseTitle": "Pilot Questionnaire Reliability for Green-Energy Support",
    "caseStem": "A postgraduate student designs a 5-item questionnaire to measure Hong Kong residents' 'willingness to pay for renewable electricity', with each statement rated from 1 (strongly disagree) to 5 (strongly agree). She pilots the 5 items on N = 50 randomly sampled respondents and sums the 5 item scores into a composite scale score (range 5 to 25). Unknown to her, Item 4 was phrased negatively ('Renewable energy tariffs are too expensive for my household') but left un-reversed when entering data into SPSS, causing a sharp drop in internal consistency.",
    "topic": "sampling",
    "subtopic": "Interpreting Cronbach's alpha threshold (< 0.50)",
    "lectureRef": "L3, Slides 93-95",
    "difficulty": "exam",
    "question": "Based on the SPSS Reliability Statistics output below, how should the 5-item pilot scale be judged under Lecture 3 thresholds?",
    "table": {
      "caption": "Reliability Statistics (Pilot Survey, N = 50)",
      "headers": ["Cronbach's Alpha", "N of Items"],
      "rows": [
        [".460", "5"]
      ]
    },
    "options": [
      "Very unreliable (< 0.50); revise items before deployment.",
      "Acceptable reliability; values above 0.40 pass pilot checks.",
      "Statistically significant, since 0.460 exceeds alpha = 0.05.",
      "High validity, since 46% of residents agreed with Item 1."
    ],
    "answerIndex": 0,
    "explanation": "In Lecture 3, Cronbach's alpha < 0.50 indicates a very unreliable scale requiring revision before full deployment (> 0.80 is very good). Option B invents a 0.40 threshold; Option C confuses Cronbach's alpha with a P-value; Option D confuses reliability with agreement percentage."
  },
  {
    "id": 158,
    "type": "mc",
    "caseId": "case12",
    "caseTitle": "Pilot Questionnaire Reliability for Green-Energy Support",
    "caseStem": "A postgraduate student designs a 5-item questionnaire to measure Hong Kong residents' 'willingness to pay for renewable electricity', with each statement rated from 1 (strongly disagree) to 5 (strongly agree). She pilots the 5 items on N = 50 randomly sampled respondents and sums the 5 item scores into a composite scale score (range 5 to 25). Unknown to her, Item 4 was phrased negatively ('Renewable energy tariffs are too expensive for my household') but left un-reversed when entering data into SPSS, causing a sharp drop in internal consistency.",
    "topic": "descriptive",
    "subtopic": "Reading SPSS Item-Total Statistics (Alpha if Item Deleted)",
    "lectureRef": "L3, Slides 93-95",
    "difficulty": "exam",
    "question": "Examine the SPSS Item-Total Statistics table below. What does the 'Cronbach's Alpha if Item Deleted' column reveal?",
    "table": {
      "caption": "Item-Total Statistics (Overall Cronbach's Alpha = .460)",
      "headers": ["Item", "Corrected Item-Total Correlation", "Cronbach's Alpha if Item Deleted"],
      "rows": [
        ["Item 1", ".520", ".310"],
        ["Item 2", ".495", ".325"],
        ["Item 3", ".540", ".298"],
        ["Item 4", "-.412", ".840"],
        ["Item 5", ".510", ".318"]
      ]
    },
    "options": [
      "Deleting Item 3 produces the highest reliability (.298).",
      "All five items correlate positively with the total score.",
      "Deleting Item 1 raises reliability above the 0.80 cutoff.",
      "Item 4 is misaligned; removing it lifts score to .840."
    ],
    "answerIndex": 3,
    "explanation": "Item 4 has a negative item-total correlation (-.412) because it was reverse-worded without reverse-coding, and deleting (or reverse-coding) it raises Cronbach's alpha from .460 to .840 (> 0.80, very good). Options A, B, and C misread the table."
  },
  {
    "id": 159,
    "type": "mc",
    "caseId": "case12",
    "caseTitle": "Pilot Questionnaire Reliability for Green-Energy Support",
    "caseStem": "A postgraduate student designs a 5-item questionnaire to measure Hong Kong residents' 'willingness to pay for renewable electricity', with each statement rated from 1 (strongly disagree) to 5 (strongly agree). She pilots the 5 items on N = 50 randomly sampled respondents and sums the 5 item scores into a composite scale score (range 5 to 25). Unknown to her, Item 4 was phrased negatively ('Renewable energy tariffs are too expensive for my household') but left un-reversed when entering data into SPSS, causing a sharp drop in internal consistency.",
    "topic": "sampling",
    "subtopic": "High reliability does not guarantee validity",
    "lectureRef": "L3, Slides 88-95",
    "difficulty": "exam",
    "question": "After fixing Item 4 so Cronbach's alpha reaches 0.84, the student claims: 'Alpha = 0.84 proves my questionnaire has high validity.' What is wrong with this claim?",
    "options": [
      "Alpha must exceed 0.95 before validity is confirmed.",
      "Alpha measures internal consistency, not true target validity.",
      "Alpha measures sample representativeness, not wording quality.",
      "Alpha applies to nominal Yes/No items, not Likert scales."
    ],
    "answerIndex": 1,
    "explanation": "Cronbach's alpha measures internal consistency (reliability), not validity. Respondents can answer consistently yet still misreport actual willingness to pay (social desirability bias). Option A invents a 0.95 rule; Option C confuses reliability with sampling; Option D misstates Likert use."
  },
  {
    "id": 160,
    "type": "mc",
    "caseId": "case12",
    "caseTitle": "Pilot Questionnaire Reliability for Green-Energy Support",
    "caseStem": "A postgraduate student designs a 5-item questionnaire to measure Hong Kong residents' 'willingness to pay for renewable electricity', with each statement rated from 1 (strongly disagree) to 5 (strongly agree). She pilots the 5 items on N = 50 randomly sampled respondents and sums the 5 item scores into a composite scale score (range 5 to 25). Unknown to her, Item 4 was phrased negatively ('Renewable energy tariffs are too expensive for my household') but left un-reversed when entering data into SPSS, causing a sharp drop in internal consistency.",
    "topic": "concepts",
    "subtopic": "Badly worded/coded questionnaire items as non-sampling error",
    "lectureRef": "L4, Slides 8-14",
    "difficulty": "apply",
    "question": "Under Lecture 4's four sources of variation, leaving a reverse-worded questionnaire item un-reversed during data entry is an example of what?",
    "options": [
      "Random sampling error from piloting N = 50 residents.",
      "Natural biological variation across households.",
      "Non-sampling error from survey coding flaws.",
      "Explainable confounding variation across districts."
    ],
    "answerIndex": 2,
    "explanation": "Badly written questions, instrument calibration errors, and data-coding mistakes are non-sampling errors (Lecture 4, Slide 12). Option A describes chance subset variability; Option B describes real population differences; Option D describes spatial/temporal confounders."
  },

  // =========================================================================
  // CASE 13: Fishermen Annual Revenue vs Daily Landings (IDs 161-165)
  // =========================================================================
  {
    "id": 161,
    "type": "mc",
    "caseId": "case13",
    "caseTitle": "Fishermen Annual Revenue and Daily Fish Landings",
    "caseStem": "A fisheries economist investigates whether commercial fishermen's annual revenue (thousand HKD, ratio) associates with their average daily fish landing (kg/day, ratio) across Hong Kong. Using the AFCD licensed vessel registry, she divides vessels by 5 major typhoon shelters and randomly selects 6 captains from each shelter (N = 30 pairs). Plotting revenue against landing shows a clear upward trend that bends and flattens out above 25 kg/day (monotonic, non-linear). She wants to test association without building a predictive equation.",
    "topic": "concepts",
    "subtopic": "Monotonic non-linear trend -> Spearman's correlation",
    "lectureRef": "L6, Slides 7-22",
    "difficulty": "apply",
    "question": "Why does the curved plateau in the scatterplot rule out Pearson's correlation in favor of Spearman's correlation?",
    "options": [
      "Pearson's r assumes linearity; Spearman tests monotonic rank trends.",
      "Pearson's r requires nominal variables; Spearman uses ratio data.",
      "Spearman's rho builds a curved equation to predict revenue.",
      "Pearson's r fails whenever sample size N equals 30 pairs."
    ],
    "answerIndex": 0,
    "explanation": "Pearson's r tests linear association and fails when the scatterplot is curved; Spearman's correlation converts both variables to ranks to test monotonic association (Lecture 6, Slides 8-22). Option B reverses measurement scales; Option C confuses correlation with regression; Option D invents an N = 30 failure."
  },
  {
    "id": 162,
    "type": "mc",
    "caseId": "case13",
    "caseTitle": "Fishermen Annual Revenue and Daily Fish Landings",
    "caseStem": "A fisheries economist investigates whether commercial fishermen's annual revenue (thousand HKD, ratio) associates with their average daily fish landing (kg/day, ratio) across Hong Kong. Using the AFCD licensed vessel registry, she divides vessels by 5 major typhoon shelters and randomly selects 6 captains from each shelter (N = 30 pairs). Plotting revenue against landing shows a clear upward trend that bends and flattens out above 25 kg/day (monotonic, non-linear). She wants to test association without building a predictive equation.",
    "topic": "descriptive",
    "subtopic": "Ranking each variable separately for Spearman's rho",
    "lectureRef": "L6, Slides 24-27",
    "difficulty": "exam",
    "question": "For the 4-boat subset below (ranked 1 = lowest to 4 = highest), what are the Spearman rank pairs (Rank_Rev, Rank_Land) for Boat 2?",
    "table": {
      "caption": "Subset of 4 Boats: Annual Revenue (k HKD) & Fish Landing (kg/day)",
      "headers": ["Boat", "Revenue (k HKD)", "Landing (kg/day)"],
      "rows": [
        ["Boat 1", "24.3", "2.0"],
        ["Boat 2", "90.8", "18.9"],
        ["Boat 3", "86.7", "22.7"],
        ["Boat 4", "108.3", "30.2"]
      ]
    },
    "options": [
      "(Rank 2, Rank 2)",
      "(Rank 3, Rank 2)",
      "(Rank 3, Rank 3)",
      "(Rank 2, Rank 3)"
    ],
    "answerIndex": 1,
    "explanation": "Each variable is ranked independently within its own column: Revenue sorted is 24.3 (1), 86.7 (2), 90.8 (3), 108.3 (4), so Boat 2 has Rank_Rev = 3. Landing sorted is 2.0 (1), 18.9 (2), 22.7 (3), 30.2 (4), so Boat 2 has Rank_Land = 2. Options A, C, and D misrank one or both columns."
  },
  {
    "id": 163,
    "type": "mc",
    "caseId": "case13",
    "caseTitle": "Fishermen Annual Revenue and Daily Fish Landings",
    "caseStem": "A fisheries economist investigates whether commercial fishermen's annual revenue (thousand HKD, ratio) associates with their average daily fish landing (kg/day, ratio) across Hong Kong. Using the AFCD licensed vessel registry, she divides vessels by 5 major typhoon shelters and randomly selects 6 captains from each shelter (N = 30 pairs). Plotting revenue against landing shows a clear upward trend that bends and flattens out above 25 kg/day (monotonic, non-linear). She wants to test association without building a predictive equation.",
    "topic": "inferential",
    "subtopic": "Reading SPSS Nonparametric Correlations (Spearman's rho)",
    "lectureRef": "L6, Slides 28-29",
    "difficulty": "exam",
    "question": "From the SPSS Spearman Correlations output below, which reporting sentence is accurate?",
    "table": {
      "caption": "Nonparametric Correlations (Spearman's rho, N = 30)",
      "headers": ["Variable", "Statistic", "revenue", "landing"],
      "rows": [
        ["revenue", "Correlation Coefficient", "1.000", ".772**"],
        ["revenue", "Sig. (2-tailed)", ".", ".000"],
        ["revenue", "N", "30", "30"]
      ]
    },
    "options": [
      "Revenue correlates linearly with landings (r = 0.77, P = 0.000).",
      "Landings explain 77.2% of revenue variance (rs = 0.77, n = 60).",
      "Revenue does not correlate with landings because Sig. is .000.",
      "Revenue correlates positively with landings (rs = 0.77, P < 0.001)."
    ],
    "answerIndex": 3,
    "explanation": "Spearman's rho = 0.772 with Sig. = .000 (reported as P < 0.001) confirms a significant positive monotonic correlation (n = 30 pairs). Option A mislabels it linear r and prints P = 0.000; Option B confuses rs with R^2 and doubles n; Option C misreads .000."
  },
  {
    "id": 164,
    "type": "mc",
    "caseId": "case13",
    "caseTitle": "Fishermen Annual Revenue and Daily Fish Landings",
    "caseStem": "A fisheries economist investigates whether commercial fishermen's annual revenue (thousand HKD, ratio) associates with their average daily fish landing (kg/day, ratio) across Hong Kong. Using the AFCD licensed vessel registry, she divides vessels by 5 major typhoon shelters and randomly selects 6 captains from each shelter (N = 30 pairs). Plotting revenue against landing shows a clear upward trend that bends and flattens out above 25 kg/day (monotonic, non-linear). She wants to test association without building a predictive equation.",
    "topic": "inferential",
    "subtopic": "Why Spearman's correlation cannot predict Y from X",
    "lectureRef": "L6, Slides 6, 27-29, 47",
    "difficulty": "exam",
    "question": "A manager asks the economist to predict a captain's exact HKD revenue at 25 kg/day directly from rs = 0.772. Why is that impossible with Spearman's test?",
    "options": [
      "Spearman's rs is negative whenever landings exceed 25 kg/day.",
      "Ranking turns revenue into nominal labels with no order.",
      "Correlation yields no slope or intercept equation for Y.",
      "Prediction requires at least 50 licensed vessels in SPSS."
    ],
    "answerIndex": 2,
    "explanation": "Both Pearson's and Spearman's correlations are symmetric association tests that estimate strength/direction (-1 to +1) without fitting a predictive equation Y = a + bX (Lecture 6, Slides 6 & 47). Option A is false; Option B misstates ordinal ranks; Option D invents an n = 50 rule."
  },
  {
    "id": 165,
    "type": "mc",
    "caseId": "case13",
    "caseTitle": "Fishermen Annual Revenue and Daily Fish Landings",
    "caseStem": "A fisheries economist investigates whether commercial fishermen's annual revenue (thousand HKD, ratio) associates with their average daily fish landing (kg/day, ratio) across Hong Kong. Using the AFCD licensed vessel registry, she divides vessels by 5 major typhoon shelters and randomly selects 6 captains from each shelter (N = 30 pairs). Plotting revenue against landing shows a clear upward trend that bends and flattens out above 25 kg/day (monotonic, non-linear). She wants to test association without building a predictive equation.",
    "topic": "sampling",
    "subtopic": "Identifying stratified random sampling across shelters",
    "lectureRef": "L3, Slides 76-79; L9, Slide 24",
    "difficulty": "apply",
    "question": "Dividing all licensed vessels by the 5 typhoon shelters and randomly selecting 6 captains from every shelter is an example of which method?",
    "options": [
      "Single-stage cluster sampling",
      "Stratified random sampling",
      "Systematic interval sampling",
      "Snowball referral sampling"
    ],
    "answerIndex": 1,
    "explanation": "Grouping the entire sampling frame into strata (all 5 typhoon shelters) and drawing a random sample from every stratum defines stratified random sampling. Cluster sampling would pick only a subset of shelters and survey every captain inside them."
  },

  // =========================================================================
  // CASE 14: Multiple Regression: GDP & Education -> Recycling % (IDs 166-170)
  // =========================================================================
  {
    "id": 166,
    "type": "mc",
    "caseId": "case14",
    "caseTitle": "Predicting City Recycling Rate from GDP and Environmental Education",
    "caseStem": "A policy analyst fits a multiple linear regression across N = 25 Asian cities to predict municipal recycling rate (%, continuous) from two continuous explanatory variables: GDP per capita (thousand USD, X1) and annual environmental education hours in secondary schools (hours/year, X2). Before finalizing the model, she checks the Model Summary (R Square vs Adjusted R Square), the ANOVA F-test, the Coefficients table, and a scatter plot of residuals against predicted recycling rates.",
    "topic": "sampling",
    "subtopic": "Cross-sectional non-experimental design in city study",
    "lectureRef": "L3, Slides 43-51; L9, Slide 23",
    "difficulty": "apply",
    "question": "Collecting one-year data across 25 cities without randomizing education policy is which study design, and what causal claim is valid?",
    "options": [
      "Experimental design; proves education raises recycling.",
      "Longitudinal design; tracks conditioning across cities.",
      "Quasi-experimental design; proves GDP drives recycling.",
      "Cross-sectional non-experimental; shows association only."
    ],
    "answerIndex": 3,
    "explanation": "Measuring 25 cities at a single time point without an experimental intervention or random assignment is a cross-sectional non-experimental study, which can show statistical association/prediction but cannot prove causation. Option A misclassifies it as experimental; Option B requires 3+ repeated waves; Option C misclassifies it as quasi-experimental."
  },
  {
    "id": 167,
    "type": "mc",
    "caseId": "case14",
    "caseTitle": "Predicting City Recycling Rate from GDP and Environmental Education",
    "caseStem": "A policy analyst fits a multiple linear regression across N = 25 Asian cities to predict municipal recycling rate (%, continuous) from two continuous explanatory variables: GDP per capita (thousand USD, X1) and annual environmental education hours in secondary schools (hours/year, X2). Before finalizing the model, she checks the Model Summary (R Square vs Adjusted R Square), the ANOVA F-test, the Coefficients table, and a scatter plot of residuals against predicted recycling rates.",
    "topic": "inferential",
    "subtopic": "R Square vs Adjusted R Square in multiple regression",
    "lectureRef": "L6, Slide 41; L12, Slides 56-62",
    "difficulty": "exam",
    "question": "From the SPSS Model Summary below, why is Adjusted R Square (.735) smaller than R Square (.757) and preferred when comparing models with different numbers of predictors?",
    "table": {
      "caption": "Model Summary (Predictors: Constant, GDP_kUSD, EnvEdu_Hours)",
      "headers": ["Model", "R", "R Square", "Adjusted R Square", "Std. Error of Estimate"],
      "rows": [
        ["1", ".870", ".757", ".735", "5.840"]
      ]
    },
    "options": [
      "Adjusted R2 penalizes adding extra terms to the model.",
      "Adjusted R2 drops the GDP predictor because R = .870.",
      "R Square (.757) is the P-value before Bonferroni adjustment.",
      "Adjusted R2 removes outliers whose residuals exceed 5.84."
    ],
    "answerIndex": 0,
    "explanation": "Adding any predictor automatically raises raw R Square even by chance; Adjusted R Square adjusts downward for the number of predictors so models of different complexity can be compared fairly. Options B, C, and D misstate what Adjusted R^2 computes."
  },
  {
    "id": 168,
    "type": "mc",
    "caseId": "case14",
    "caseTitle": "Predicting City Recycling Rate from GDP and Environmental Education",
    "caseStem": "A policy analyst fits a multiple linear regression across N = 25 Asian cities to predict municipal recycling rate (%, continuous) from two continuous explanatory variables: GDP per capita (thousand USD, X1) and annual environmental education hours in secondary schools (hours/year, X2). Before finalizing the model, she checks the Model Summary (R Square vs Adjusted R Square), the ANOVA F-test, the Coefficients table, and a scatter plot of residuals against predicted recycling rates.",
    "topic": "inferential",
    "subtopic": "Partial slope Delta-Y prediction in multiple regression",
    "lectureRef": "L6, Slide 48; L12, Slides 56-62",
    "difficulty": "exam",
    "question": "From the SPSS Coefficients table below, holding GDP per capita constant, if a city adds 4.0 hours/year of environmental education, how much is its recycling rate predicted to change?",
    "table": {
      "caption": "Coefficients (Dependent Variable: Recycling_Rate_Pct)",
      "headers": ["Model 1", "Unstandardized B", "Std. Error", "Beta", "t", "Sig."],
      "rows": [
        ["(Constant)", "10.500", "3.410", "", "3.079", ".005"],
        ["GDP_kUSD", "0.420", "0.105", ".582", "4.000", ".001"],
        ["EnvEdu_Hours", "1.150", "0.420", ".398", "2.738", ".012"]
      ]
    },
    "options": [
      "+3.45% recycling rate",
      "+5.75% recycling rate",
      "+4.60% recycling rate",
      "+2.30% recycling rate"
    ],
    "answerIndex": 2,
    "explanation": "Holding GDP constant, Delta-Y = B_edu x Delta-X2 = 1.150 x 4.0 = +4.60% (do not add the intercept 10.500 or use Standardized Beta .398). Options A, B, and D multiply 1.150 by 3, 5, or 2 hours instead of 4."
  },
  {
    "id": 169,
    "type": "mc",
    "caseId": "case14",
    "caseTitle": "Predicting City Recycling Rate from GDP and Environmental Education",
    "caseStem": "A policy analyst fits a multiple linear regression across N = 25 Asian cities to predict municipal recycling rate (%, continuous) from two continuous explanatory variables: GDP per capita (thousand USD, X1) and annual environmental education hours in secondary schools (hours/year, X2). Before finalizing the model, she checks the Model Summary (R Square vs Adjusted R Square), the ANOVA F-test, the Coefficients table, and a scatter plot of residuals against predicted recycling rates.",
    "topic": "inferential",
    "subtopic": "Reading multiple regression ANOVA output",
    "lectureRef": "L6, Slide 43; L12, Slides 56-62",
    "difficulty": "exam",
    "question": "From the SPSS ANOVA table below, how is the overall regression F-test reported?",
    "table": {
      "caption": "ANOVA (Dependent Variable: Recycling_Rate_Pct)",
      "headers": ["Model 1", "Sum of Squares", "df", "Mean Square", "F", "Sig."],
      "rows": [
        ["Regression", "2338.24", "2", "1169.12", "34.27", ".000"],
        ["Residual", "750.42", "22", "34.11", "", ""],
        ["Total", "3088.66", "24", "", "", ""]
      ]
    },
    "options": [
      "F2,24 = 34.27, P < 0.001, n = 25",
      "F2,22 = 34.27, P < 0.001, n = 25",
      "F2,22 = 34.27, P < 0.001, n = 24",
      "F1,22 = 34.27, P < 0.001, n = 25"
    ],
    "answerIndex": 1,
    "explanation": "Regression df1 = 2 and Residual df2 = 22 give F2,22 = 34.27, P < 0.001, and Total df = 24 confirms n = 25 cities. Option A uses Total df as df2; Option C confuses Total df with n; Option D uses df1 = 1 from simple regression."
  },
  {
    "id": 170,
    "type": "mc",
    "caseId": "case14",
    "caseTitle": "Predicting City Recycling Rate from GDP and Environmental Education",
    "caseStem": "A policy analyst fits a multiple linear regression across N = 25 Asian cities to predict municipal recycling rate (%, continuous) from two continuous explanatory variables: GDP per capita (thousand USD, X1) and annual environmental education hours in secondary schools (hours/year, X2). Before finalizing the model, she checks the Model Summary (R Square vs Adjusted R Square), the ANOVA F-test, the Coefficients table, and a scatter plot of residuals against predicted recycling rates.",
    "topic": "concepts",
    "subtopic": "Diagnosing funnel-shaped residual plots",
    "lectureRef": "L6, Slide 45; L12, Slides 66-71",
    "difficulty": "exam",
    "question": "If the residual plot shows points fanning out much wider at high predicted recycling rates (a funnel shape), which assumption is violated?",
    "options": [
      "Mutual exclusivity of categorical city labels",
      "Parallel lines across ordinal support thresholds",
      "Expected cell frequencies at least 5 per city",
      "Homogeneity of variance across fitted values"
    ],
    "answerIndex": 3,
    "explanation": "A funnel shape in residuals vs predicted values indicates heteroscedasticity (unequal vertical spread across the range), violating homogeneity of variance. Options A and C apply to Chi-squared tests; Option B applies to ordinal regression."
  },

  // =========================================================================
  // CASE 15: Urban PM2.5 Sensor Network Siting (IDs 171-175)
  // =========================================================================
  {
    "id": 171,
    "type": "mc",
    "caseId": "case15",
    "caseTitle": "Urban PM2.5 Sensor Network Siting Along a Major Boulevard",
    "caseStem": "An air-quality team plans to deploy 18 roadside PM2.5 sensors (ug/m3, continuous ratio) along a 3.6 km Kowloon boulevard. Initially, a junior engineer proposes picking a random starting point and mounting one sensor every 200 m; however, field maps show signalized bus stops are also spaced every 200 m along the road. Before field deployment, the team calibrates two sensor batches (Batch 1 and Batch 2) against a certified 50.0 ug/m3 chamber standard, and receives unpublished placement advice via email from EPD engineer K. Y. Ma.",
    "topic": "sampling",
    "subtopic": "Systematic sampling periodic bias along a road",
    "lectureRef": "L3, Slides 74-75; L9, Slide 24",
    "difficulty": "exam",
    "question": "What specific risk threatens the junior engineer's plan to mount a sensor every 200 m after a random start?",
    "options": [
      "Periodic bias matching the 200 m bus-stop spacing.",
      "Conditioning bias from repeated hourly measurements.",
      "Voluntary response bias from nearby shopkeepers.",
      "Snowball bias from referring adjacent road junctions."
    ],
    "answerIndex": 0,
    "explanation": "Systematic sampling every K = 200 m when bus stops also recur every 200 m risks placing all 18 sensors right beside idling buses (or all midway between them), creating periodic bias. Options B, C, and D apply to human survey designs."
  },
  {
    "id": 172,
    "type": "mc",
    "caseId": "case15",
    "caseTitle": "Urban PM2.5 Sensor Network Siting Along a Major Boulevard",
    "caseStem": "An air-quality team plans to deploy 18 roadside PM2.5 sensors (ug/m3, continuous ratio) along a 3.6 km Kowloon boulevard. Initially, a junior engineer proposes picking a random starting point and mounting one sensor every 200 m; however, field maps show signalized bus stops are also spaced every 200 m along the road. Before field deployment, the team calibrates two sensor batches (Batch 1 and Batch 2) against a certified 50.0 ug/m3 chamber standard, and receives unpublished placement advice via email from EPD engineer K. Y. Ma.",
    "topic": "sampling",
    "subtopic": "Stratified random redesign across land-use zones",
    "lectureRef": "L3, Slides 76-79; L9, Slide 24",
    "difficulty": "apply",
    "question": "To avoid periodic bias and represent all roadside environments, the team splits the boulevard into Commercial, Residential, and Park zones and randomly places 6 sensors in each zone. Which plan is this?",
    "options": [
      "Single-stage cluster design",
      "Simple random grid design",
      "Stratified random design",
      "Convenience corridor design"
    ],
    "answerIndex": 2,
    "explanation": "Dividing the corridor into distinct land-use strata (Commercial, Residential, Park) and drawing random sensor sites within every stratum defines stratified random sampling. Cluster sampling would omit some zones; simple random ignores strata; convenience lacks random siting."
  },
  {
    "id": 173,
    "type": "mc",
    "caseId": "case15",
    "caseTitle": "Urban PM2.5 Sensor Network Siting Along a Major Boulevard",
    "caseStem": "An air-quality team plans to deploy 18 roadside PM2.5 sensors (ug/m3, continuous ratio) along a 3.6 km Kowloon boulevard. Initially, a junior engineer proposes picking a random starting point and mounting one sensor every 200 m; however, field maps show signalized bus stops are also spaced every 200 m along the road. Before field deployment, the team calibrates two sensor batches (Batch 1 and Batch 2) against a certified 50.0 ug/m3 chamber standard, and receives unpublished placement advice via email from EPD engineer K. Y. Ma.",
    "topic": "descriptive",
    "subtopic": "Median and IQR calculation on sorted PM2.5 readings",
    "lectureRef": "L4, Slides 28-36",
    "difficulty": "exam",
    "question": "Nine daily PM2.5 averages (ug/m3) from the Commercial zone are sorted below. Using Position = k(N - 1)/100 + 1, what are the Median and IQR?",
    "table": {
      "caption": "Commercial Zone Sorted Daily PM2.5 (ug/m3), N = 9",
      "headers": ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
      "rows": [
        ["18", "22", "24", "28", "30", "34", "38", "42", "56"]
      ]
    },
    "options": [
      "Median 30, IQR 16",
      "Median 30, IQR 14",
      "Median 30, IQR 18",
      "Median 30, IQR 20"
    ],
    "answerIndex": 1,
    "explanation": "With N = 9: Median = 5th value (30); Q1 position = 25(8)/100 + 1 = 3rd value (24); Q3 position = 75(8)/100 + 1 = 7th value (38). Thus IQR = 38 - 24 = 14 ug/m3. Option A uses 38 - 22 = 16; Option C uses 42 - 24 = 18; Option D uses 42 - 22 = 20."
  },
  {
    "id": 174,
    "type": "mc",
    "caseId": "case15",
    "caseTitle": "Urban PM2.5 Sensor Network Siting Along a Major Boulevard",
    "caseStem": "An air-quality team plans to deploy 18 roadside PM2.5 sensors (ug/m3, continuous ratio) along a 3.6 km Kowloon boulevard. Initially, a junior engineer proposes picking a random starting point and mounting one sensor every 200 m; however, field maps show signalized bus stops are also spaced every 200 m along the road. Before field deployment, the team calibrates two sensor batches (Batch 1 and Batch 2) against a certified 50.0 ug/m3 chamber standard, and receives unpublished placement advice via email from EPD engineer K. Y. Ma.",
    "topic": "descriptive",
    "subtopic": "Validity vs reliability in chamber calibration",
    "lectureRef": "L3, Slides 88-92",
    "difficulty": "exam",
    "question": "Against the certified 50.0 ug/m3 chamber standard below, how does Batch 2 compare to Batch 1?",
    "table": {
      "caption": "Sensor Chamber Calibration (True Standard = 50.0 ug/m3, n = 6 each)",
      "headers": ["Batch", "Mean (ug/m3)", "SD (ug/m3)"],
      "rows": [
        ["Batch 1", "50.2", "0.40"],
        ["Batch 2", "58.0", "0.30"]
      ]
    },
    "options": [
      "Batch 2 has higher validity because its SD is smaller.",
      "Batch 2 has low reliability and high validity overall.",
      "Batch 1 has lower validity because its mean exceeds 50.0.",
      "Batch 2 is highly reliable (SD 0.30) yet biased (+8.0)."
    ],
    "answerIndex": 3,
    "explanation": "Batch 2 repeats readings tightly (SD = 0.30, high reliability) but sits +8.0 ug/m3 above the true 50.0 standard (low validity / systematic bias). Option A confuses reliability with validity; Option B swaps both terms; Option C ignores that 50.2 is far closer to 50.0 than 58.0."
  },
  {
    "id": 175,
    "type": "mc",
    "caseId": "case15",
    "caseTitle": "Urban PM2.5 Sensor Network Siting Along a Major Boulevard",
    "caseStem": "An air-quality team plans to deploy 18 roadside PM2.5 sensors (ug/m3, continuous ratio) along a 3.6 km Kowloon boulevard. Initially, a junior engineer proposes picking a random starting point and mounting one sensor every 200 m; however, field maps show signalized bus stops are also spaced every 200 m along the road. Before field deployment, the team calibrates two sensor batches (Batch 1 and Batch 2) against a certified 50.0 ug/m3 chamber standard, and receives unpublished placement advice via email from EPD engineer K. Y. Ma.",
    "topic": "citation",
    "subtopic": "Personal communication in-text vs reference list",
    "lectureRef": "L1, Slide 85",
    "difficulty": "apply",
    "question": "How should the team acknowledge the unpublished emailed advice from EPD engineer K. Y. Ma in their report?",
    "options": [
      "Cite (Ma 2026) in text and add his email to references.",
      "Cite KY Ma (pers. comm.) in text; omit from references.",
      "Cite KY Ma (pers. comm.) in text and list in references.",
      "Omit any credit because emails are unpublished material."
    ],
    "answerIndex": 1,
    "explanation": "Personal communications are cited in-text as 'KY Ma (pers. comm.)' and are not required in the reference list because readers cannot retrieve private emails. Options A and C improperly add reference-list entries; Option D fails to acknowledge a source."
  }
];
