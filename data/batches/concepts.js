export const CONCEPTS_QUESTIONS = [
  {
    "id": 35,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Levels of measurement (Interval scale)",
    "lectureRef": "L2, Slides 51-65",
    "difficulty": "recall",
    "question": "Which environmental measurement below has ordered values with equal spacing between units, yet lacks an absolute zero?",
    "options": [
      "Air temperature recorded in degrees Celsius",
      "Daily rainfall recorded in millimeters",
      "Coral status rated Healthy, Bleached, or Dead",
      "Sampling zone labeled Kowloon or New Territories"
    ],
    "answerIndex": 0,
    "explanation": "Degrees Celsius is an interval scale: differences are meaningful (20 C - 10 C = 10 C), but 0 C is an arbitrary freezing point rather than total absence of heat, so ratios are invalid. Rainfall (mm) is ratio; coral status is ordinal; sampling zone is nominal."
  },
  {
    "id": 36,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Likert item vs Likert scale",
    "lectureRef": "L3, Slide 45",
    "difficulty": "recall",
    "question": "Under the ENVM7015 Lecture 3 convention, how is a multi-item Likert scale formed and what level of measurement is assigned to it?",
    "options": [
      "A single 1-to-5 statement; Interval scale",
      "The sum of Likert items; Ratio scale",
      "The sum of Likert items; Interval scale",
      "A single 1-to-5 statement; Nominal scale"
    ],
    "answerIndex": 2,
    "explanation": "Lecture 3 (Slide 45) defines a Likert item as a single statement and a Likert scale as the summed total of multiple Likert items measuring a latent construct, explicitly classifying a Likert scale as Interval data (no true absolute zero, so not Ratio)."
  },
  {
    "id": 37,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "General vs Generalized Linear Models",
    "lectureRef": "L6, Slides 51-52",
    "difficulty": "recall",
    "question": "How are General Linear Models (t-tests, ANOVA, ordinary linear regression) related to Generalized Linear Models (GzLM)?",
    "options": [
      "GzLM is a subset restricted to normal response data.",
      "General linear models are a normal-only subset of GzLM.",
      "General linear models are rank-based; GzLM is normal.",
      "GzLM applies to categorical predictors without link maps."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 6 (Slide 52) shows that General Linear Models assume a normal response distribution, whereas GzLM handles normal plus other parametric distributions (Poisson, Binomial, Beta, Gamma, Multinomial) via link functions. Thus General Linear Models are a subset of GzLM."
  },
  {
    "id": 38,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "P-value interpretation",
    "lectureRef": "L4, Slides 86-98",
    "difficulty": "apply",
    "question": "An independent-samples t-test comparing PM2.5 between two districts gives P = 0.03. Which statement is the correct reading of this number?",
    "options": [
      "If H0 is true, results this extreme occur 3% of the time.",
      "There is a 3% probability that H0 is true, given these data.",
      "There is a 97% probability that Ha is true, given these data.",
      "There is a 3% probability the difference was due to chance."
    ],
    "answerIndex": 0,
    "explanation": "The P-value is conditional on H0 being true: P(Data | H0) = 0.03. Option B confuses P(D | H0) with P(H0 | D); Option C treats 1 - P as the probability Ha is true; Option D is the tempting everyday phrasing that equates P with the probability that chance alone caused the result."
  },
  {
    "id": 39,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Four sources of variation",
    "lectureRef": "L4, Slides 8-14",
    "difficulty": "apply",
    "question": "A marine monitoring team logged four sources of variability in their oyster survey below. Which pair correctly names Source 2 and Source 3?",
    "table": {
      "caption": "Logged Variability in Harbor Oyster Survey",
      "headers": ["Source", "Field Observation"],
      "rows": [
        ["Source 1", "Salinity drops predictably during the summer monsoon"],
        ["Source 2", "An uncalibrated pH meter reads 0.4 units high all week"],
        ["Source 3", "Sample mean of 40 oysters differs slightly from reef mean by chance"],
        ["Source 4", "Individual oysters of the same age grow at different rates"]
      ]
    },
    "options": [
      "Source 2: Sampling error; Source 3: Non-sampling error",
      "Source 2: Confounding variation; Source 3: Natural variation",
      "Source 2: Natural variation; Source 3: Sampling error",
      "Source 2: Non-sampling error; Source 3: Sampling error"
    ],
    "answerIndex": 3,
    "explanation": "An uncalibrated instrument introduces measurement error, which is non-sampling error (Source 2). Chance deviation between a sample estimate and the true population parameter is sampling error (Source 3). Source 1 is explainable/confounding variation and Source 4 is natural variation."
  },
  {
    "id": 40,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Mean-variance scaling and ANOVA violation",
    "lectureRef": "L6, Slides 55-60",
    "difficulty": "apply",
    "question": "Quadrat counts of crabs across three coastal habitats yield the summary below. What does the relationship between mean and variance tell you about the data?",
    "table": {
      "caption": "Crab Counts per Quadrat Across Three Habitats",
      "headers": ["Statistic", "Good Habitat", "Intermediate Habitat", "Poor Habitat"],
      "rows": [
        ["Mean", "2.0", "1.0", "0.3"],
        ["Variance", "4.0", "1.0", "0.3"]
      ]
    },
    "options": [
      "Variance is constant across habitats, so one-way ANOVA fits.",
      "Variance shrinks as the mean rises, indicating a Beta process.",
      "Variance scales with the mean, pointing to a non-normal GzLM.",
      "Variance equals zero in poor habitat, requiring a paired test."
    ],
    "answerIndex": 2,
    "explanation": "As mean crab density rises from 0.3 to 1.0 to 2.0, variance rises from 0.3 to 1.0 to 4.0. This variance-mean scaling violates the homogeneous-variance assumption of normal ANOVA and points toward a non-normal count distribution modeled with GzLM."
  },
  {
    "id": 41,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Type I vs Type II errors",
    "lectureRef": "L4, Slides 103-112",
    "difficulty": "apply",
    "question": "A factory is actually discharging copper above the legal limit (H0: compliant is false), yet an inspection test returns P = 0.14 and clears the factory. Which error occurred?",
    "options": [
      "Type I error (alpha, false positive)",
      "Type II error (beta, false negative)",
      "Type I error (beta, false positive)",
      "Type II error (alpha, false negative)"
    ],
    "answerIndex": 1,
    "explanation": "Failing to reject a false null hypothesis is a Type II error (false negative), whose probability is denoted by beta. Rejecting a true null hypothesis is a Type I error (false positive), denoted by alpha. Options C and D swap the Greek symbols."
  },
  {
    "id": 42,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Reducing Type I and Type II errors together",
    "lectureRef": "L4, Slides 113-116",
    "difficulty": "apply",
    "question": "An environmental agency wants to lower the risk of a false positive (alpha) and a false negative (beta) simultaneously in its next water-monitoring study. Which design change achieves both?",
    "options": [
      "Lower alpha to 0.01 and keep sample size unchanged",
      "Raise alpha to 0.10 and reduce sample size by half",
      "Keep alpha at 0.05 and switch to a rank-based test",
      "Lower alpha to 0.01 and increase the sample size"
    ],
    "answerIndex": 3,
    "explanation": "Lowering alpha alone cuts Type I error but increases Type II error (beta). Increasing sample size n reduces beta; combining a stricter alpha with a larger sample size reduces both errors simultaneously. Raising alpha increases Type I error, and switching to a rank test lowers statistical power."
  },
  {
    "id": 43,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Multi-variable NOIR classification",
    "lectureRef": "L2, Slides 51-65; L3, Slide 45",
    "difficulty": "apply",
    "question": "A household waste questionnaire records the four variables below. Which sequence correctly classifies V1, V2, V3, and V4 under ENVM7015 conventions?",
    "table": {
      "caption": "Questionnaire Variables",
      "headers": ["Code", "Variable Description"],
      "rows": [
        ["V1", "Residential district (HK Island, Kowloon, New Territories)"],
        ["V2", "Monthly income bracket (<20k, 20k-40k, >40k HKD)"],
        ["V3", "Total score summed across six 1-to-5 green-attitude items"],
        ["V4", "Weekly household plastic waste weighed in kg"]
      ]
    },
    "options": [
      "Nominal, Interval, Ordinal, Ratio",
      "Ordinal, Nominal, Interval, Ratio",
      "Nominal, Ordinal, Interval, Ratio",
      "Nominal, Ordinal, Ratio, Interval"
    ],
    "answerIndex": 2,
    "explanation": "V1 (district) is unordered categories = Nominal; V2 (income brackets) is ranked categories without uniform width = Ordinal; V3 (summed Likert scale) is classified as Interval in L3; V4 (mass in kg) has equal units and absolute zero = Ratio."
  },
  {
    "id": 44,
    "type": "tf",
    "topic": "concepts",
    "subtopic": "Failing to reject H0 vs proving H0",
    "lectureRef": "L4, Slides 86-98",
    "difficulty": "apply",
    "question": "True or False: When an independent-samples t-test returns P = 0.24 (failing to reject H0), the test has proven that H0 is true and that the two populations have identical means.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Failing to reject H0 means there is insufficient evidence to rule out H0 at the chosen alpha; it never proves H0 is true or that the true population means are identical (a Type II error or small sample size may be responsible)."
  },
  {
    "id": 45,
    "type": "tf",
    "topic": "concepts",
    "subtopic": "Normal distribution mean-variance independence",
    "lectureRef": "L4, Slides 56-68",
    "difficulty": "apply",
    "question": "True or False: Among the Normal, Poisson, Binomial, Beta, and Gamma distributions covered in ENVM7015, the Normal distribution is the only one whose variance is unrelated to its mean.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. Lecture 4 highlights that the Normal distribution has two independent parameters (mean and variance), whereas variance scales with the mean in Poisson and Gamma distributions and shrinks near 0 or 1 in Binomial and Beta distributions."
  },
  {
    "id": 46,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Statistical significance vs effect size",
    "lectureRef": "L4, Slides 86-102",
    "difficulty": "exam",
    "question": "Two studies test green-roof cooling effects as summarized below. A student concludes: 'Study 1 proves a far stronger cooling effect than Study 2 because its P-value is smaller.' What is the flaw in this claim?",
    "table": {
      "caption": "Green-Roof Cooling Comparison",
      "headers": ["Study", "Sample Size (n)", "Mean Cooling (C)", "P-value"],
      "rows": [
        ["Study 1", "5,000 buildings", "0.08 C", "0.002"],
        ["Study 2", "18 buildings", "2.40 C", "0.071"]
      ]
    },
    "options": [
      "Study 2 has a larger cooling effect so it is significant.",
      "P-value reflects sample size too, not magnitude alone.",
      "Study 1 failed normality because n = 5,000 is too large.",
      "P = 0.002 means Study 1 has a 99.8% cooling reduction."
    ],
    "answerIndex": 1,
    "explanation": "A very large sample (n = 5,000) can make a tiny practical effect (0.08 C) highly statistically significant (P = 0.002), while a small sample (n = 18) can leave a large effect (2.40 C) non-significant. P-value does not measure effect magnitude. Option A wrongly declares P = 0.071 significant; Option C invents a normality limit; Option D confuses 1 - P with effect size."
  },
  {
    "id": 47,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Falsification and deductive hypothesis testing",
    "lectureRef": "L4, Slides 78-85",
    "difficulty": "exam",
    "question": "Why does formal hypothesis testing in environmental science set up a null hypothesis H0 to falsify rather than trying to prove Ha directly?",
    "options": [
      "Deductive falsification refutes H0; induction does not verify Ha.",
      "Inductive falsification verifies H0 when P exceeds the 0.05 cutoff.",
      "Null hypotheses require fewer replicates than testing Ha directly.",
      "Deductive reasoning confirms Ha whenever the sample mean is high."
    ],
    "answerIndex": 0,
    "explanation": "Lecture 4 contrasts deductive falsification (observing data incompatible with H0 allows us to reject H0) with inductive proving (confirming examples can never exhaust all possible cases to prove Ha with certainty). Options B, C, and D misstate the roles of deduction, induction, and sample size."
  },
  {
    "id": 48,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Matching response types to distributions",
    "lectureRef": "L4, Slides 56-68; L6, Slides 62-66",
    "difficulty": "exam",
    "question": "A Hong Kong recycling survey collects the four response variables below. Which sequence assigns the appropriate probability distribution to R1, R2, R3, and R4?",
    "table": {
      "caption": "Survey Response Variables",
      "headers": ["Code", "Response Variable", "Range"],
      "rows": [
        ["R1", "Proportion of weekly waste placed in recycling bins", "Between 0 and 1"],
        ["R2", "Agreement that recycling benefits the environment", "Yes (1) or No (0)"],
        ["R3", "Number of recycled appliances at home", "0, 1, 2, 3, ..."],
        ["R4", "Daily mass of domestic waste collected (kg)", "Positive real (> 0)"]
      ]
    },
    "options": [
      "Binomial, Beta, Poisson, Gamma",
      "Beta, Poisson, Binomial, Gamma",
      "Beta, Binomial, Poisson, Gamma",
      "Gamma, Binomial, Poisson, Beta"
    ],
    "answerIndex": 2,
    "explanation": "Proportions in (0, 1) follow Beta (R1); binary Yes/No outcomes follow Binomial (R2); non-negative integer counts follow Poisson (R3); positive continuous measurements (> 0) follow Gamma (R4). Each distractor swaps two of those four distributions."
  },
  {
    "id": 49,
    "type": "mc",
    "topic": "concepts",
    "subtopic": "Reporting non-significant findings accurately",
    "lectureRef": "L4, Slides 86-102",
    "difficulty": "exam",
    "question": "An independent t-test comparing bird counts between Reserve A and Reserve B returns P = 0.08 (mean diff = +3.4 birds, 95% CI [-0.6, +7.4]). A student writes: 'Both reserves have the exact same bird abundance (P = 0.08).' Which revision is accurate?",
    "options": [
      "Reserve A has significantly more birds (diff = +3.4, P = 0.08).",
      "The null hypothesis of equal abundance is proven true (P = 0.08).",
      "There is an 8% chance the reserves differ in abundance (P = 0.08).",
      "No significant difference was found between reserves (P = 0.08)."
    ],
    "answerIndex": 3,
    "explanation": "With P = 0.08 (> 0.05) and a 95% CI straddling 0, we fail to reject H0 and report that no statistically significant difference was detected. Option A mislabels P = 0.08 as significant; Option B equates non-significance with proving H0; Option C misinterprets P as the probability of a difference."
  },
  {
    "id": 50,
    "type": "tf",
    "topic": "concepts",
    "subtopic": "Binomial variance behavior",
    "lectureRef": "L4, Slides 59-61",
    "difficulty": "exam",
    "question": "True or False: In a Binomial distribution modeling Yes/No survey responses, variance reaches its maximum when the true probability p is very close to 0 or 1.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Lecture 4 notes that in Binomial (and Beta) distributions, variance is lowest when p approaches 0 or 1 (almost everyone answers identically) and is highest in the middle (p = 0.5)."
  }
];
