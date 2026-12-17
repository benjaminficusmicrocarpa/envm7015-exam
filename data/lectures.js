export const LECTURE_SUMMARIES = [
  {
    id: 'L1',
    code: 'Lecture 1',
    title: 'Plagiarism & Academic Citations',
    lecturer: 'Prof. Janet Chan',
    examScope: 'Citation (Name-year & Citation-sequence systems, plagiarism)',
    topicId: 'citation',
    keyTakeaway: 'Covers what counts as plagiarism (regardless of intent), Turnitin limits, and exact formatting rules for both Name-year and Citation-sequence referencing systems.',
    sections: [
      {
        heading: 'Plagiarism & Academic Integrity',
        slideRange: 'Slides 53-68',
        bullets: [
          'Plagiarism = copying + absence of proper acknowledgement, regardless of intent (accidental omission still counts).',
          'Includes unpublished work, self-plagiarism (reusing your own previously graded work), close paraphrasing with minor synonym edits, unacknowledged translation, and collusion.',
          'Figures and tables must not be screenshotted or pasted directly from papers even with a citation; recreate or digitize the data and acknowledge the source.',
          'Turnitin has no fixed passing similarity percentage; low scores can still hide plagiarism, while high scores may reflect valid quotes or bibliographies.'
        ]
      },
      {
        heading: 'Name-Year Citation System',
        slideRange: 'Slides 72-86',
        bullets: [
          '1 author: (Hill 1980); 2 authors: (Yeung & Williams 2002); 3 or more authors: (Ho et al. 2024) with no comma after et al.',
          'Same author, multiple years: (Sakai 1939, 1976). Multiple different authors separated by semicolons, ordered consistently (chronological or alphabetical).',
          'Same author and same year: attach lowercase letters (Leung 2022a, 2022b) matching alphabetical order of titles in the reference list.',
          'Secondary citation: (Corlett 2000, as cited in Chan 2015); list only the source you actually read (Chan 2015) in the reference list.',
          'Personal communications: cite in-text as DM Paterson (pers. comm.); omit from the reference list.',
          'Non-English materials: translate the title into English (not Pinyin) and append [Written in Chinese].',
          'Reference list must have a 1-to-1 match with in-text citations; journal issue numbers are not required, and article numbers or DOIs can replace page ranges.'
        ]
      },
      {
        heading: 'Citation-Sequence (Numbered) System',
        slideRange: 'Slides 87-91',
        bullets: [
          'Assign consecutive numbers [1], [2], or superscript 1-4 in order of first appearance in the text.',
          'Reference list follows that exact numerical order rather than alphabetical order.',
          'When citing the same work again later in the paper, reuse its original number rather than assigning a new number.'
        ]
      }
    ],
    examTraps: [
      'Watch for Pinyin titles instead of English translations + [Written in Chinese].',
      'Personal communications stay in-text only and never go in the reference list.',
      'Reusing your own graded thesis translated into English without credit is both self-plagiarism and uncredited translation.'
    ]
  },
  {
    id: 'L2',
    code: 'Lecture 2',
    title: 'Levels of Measurement (NOIR) & Reference Quality',
    lecturer: 'Dr. Benjamin Chiu / Prof. Janet Chan',
    examScope: 'Basic statistical concepts ("What type of data it is?") & Citation hierarchy',
    topicId: 'concepts',
    keyTakeaway: 'Defines the four NOIR levels of measurement that govern every downstream statistical test, plus the scientific reference quality hierarchy.',
    sections: [
      {
        heading: 'Reference Quality Hierarchy',
        slideRange: 'Slide 41',
        bullets: [
          'Acceptable hierarchy (highest to lowest): Peer-reviewed journal papers > Academic books/chapters > Conference proceedings > Published NGO/government reports > Theses/dissertations > Personal communications.',
          'Not acceptable as scientific references: news articles, Wikipedia, and course lecture handouts/slides.'
        ]
      },
      {
        heading: 'NOIR Levels of Measurement',
        slideRange: 'Slides 51-65',
        bullets: [
          'Nominal: unordered categories/labels with no ranking (district, gender, species group, Yes/No).',
          'Ordinal: ranked categories without uniform distance between steps (grades A/B/C, income brackets, coral health Healthy/Bleached/Dead).',
          'Interval: ordered with uniform intervals, but zero is arbitrary so ratios are invalid (temperature in C or F, calendar dates, summed Likert scale).',
          'Ratio: interval scale plus a true absolute zero so ratios are meaningful (height, mass in kg, rainfall in mm, pollutant ppm, days visited).'
        ],
        table: {
          caption: 'NOIR Scale Quick Check',
          headers: ['Scale', 'Order', 'Equal Spacing', 'Absolute Zero', 'Examples'],
          rows: [
            ['Nominal', 'No', 'No', 'No', 'District, species name, Yes/No'],
            ['Ordinal', 'Yes', 'No', 'No', 'Income bracket, severity rank'],
            ['Interval', 'Yes', 'Yes', 'No', 'Temp (C), calendar date, Likert scale'],
            ['Ratio', 'Yes', 'Yes', 'Yes', 'Mass (kg), height (m), counts, ppm']
          ]
        }
      }
    ],
    examTraps: [
      'Degrees Celsius is Interval (0 C is arbitrary), not Ratio; 20 C is not twice as hot as 10 C.',
      'Conference proceedings rank above published NGO/government reports and theses.'
    ]
  },
  {
    id: 'L3',
    code: 'Lecture 3',
    title: 'Study Designs, Sampling Methods, Validity & Reliability',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Sampling plan, study design, Likert scale, validity & Cronbach\'s alpha',
    topicId: 'sampling',
    keyTakeaway: 'Covers Kumar (2011) study designs, probability vs non-probability sampling methods, Likert scale conventions, and instrument validity vs reliability.',
    sections: [
      {
        heading: 'Study Designs (Kumar 2011)',
        slideRange: 'Slides 43-51',
        bullets: [
          'By number of contacts: Cross-sectional (1 contact), Before-and-after (2 contacts), Longitudinal (3+ contacts; vulnerable to the conditioning effect).',
          'By reference period: Retrospective (past records), Prospective (future follow-up), Retrospective-prospective (combines past records with ongoing collection).',
          'By nature of investigation: Experimental (intervention + control + random assignment -> cause-and-effect), Quasi-/Semi-experimental (intervention + non-random comparison), Non-experimental (observation/survey only -> association, not causation).'
        ]
      },
      {
        heading: 'Likert Item vs Likert Scale',
        slideRange: 'Slide 45',
        bullets: [
          'Likert item: a single 1-to-5 statement.',
          'Likert scale: the total sum of multiple Likert items measuring a single latent construct, classified as Interval data in ENVM7015.'
        ]
      },
      {
        heading: 'Probability & Non-Probability Sampling',
        slideRange: 'Slides 69-86',
        bullets: [
          'Probability sampling requires a complete sampling frame so every unit has a known non-zero selection probability.',
          'Simple random: equal probability, independent selection without replacement.',
          'Systematic: random start + every K-th unit; vulnerable to periodic/cyclical patterns matching K.',
          'Cluster: randomly pick naturally occurring groups (e.g., schools) and sample ALL members inside chosen clusters.',
          'Stratified random: divide population into strata by shared traits (e.g., age, time of day) and randomly sample from EVERY stratum (often proportionately).',
          'Non-probability: Convenience (self-selection bias), Voluntary response (strong/extreme-opinion bias), Snowball (referral chains for hidden/hard-to-reach populations).',
          'Increasing sample size reduces random sampling error, but never fixes systematic selection bias.'
        ]
      },
      {
        heading: 'Validity, Reliability & Cronbach\'s Alpha',
        slideRange: 'Slides 88-95',
        bullets: [
          'Validity = accuracy (hitting the true target value). Reliability = consistency/repeatability on retest.',
          'An instrument can have high reliability (tight spread) yet low validity (systematic offset).',
          'Cronbach\'s alpha (0 to 1) measures internal consistency of multi-item scales: > 0.80 very good; < 0.50 very unreliable (revise items).'
        ]
      }
    ],
    examTraps: [
      'Cluster picks SOME natural groups and surveys ALL inside; Stratified samples from EVERY stratum.',
      'Repeated waves on the same respondents (3+ times) = longitudinal study with conditioning effect.'
    ]
  },
  {
    id: 'L4',
    code: 'Lecture 4',
    title: 'Basic Statistical Concepts, Descriptive Statistics & Hypothesis Testing',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Basic concepts & Descriptive statistics ("Descriptive statistics easy to get marks")',
    topicId: 'descriptive',
    keyTakeaway: 'Covers the four sources of variation, descriptive formulas (percentiles, geometric mean, Bessel\'s correction, histograms), five probability distributions, and hypothesis testing logic.',
    sections: [
      {
        heading: 'Four Sources of Variation',
        slideRange: 'Slides 8-14',
        bullets: [
          'Natural/real variation: inherent biological or physical differences among individuals.',
          'Explainable/confounding variation: systematic shifts across space or time (e.g., monsoon season).',
          'Non-sampling error: measurement or instrument error, badly written survey questions, recording typos.',
          'Sampling error: chance difference between a sample statistic and the population parameter; reduced by increasing sample size n.'
        ]
      },
      {
        heading: 'Descriptive Statistics & Hand-Calculable Formulas',
        slideRange: 'Slides 24-53',
        bullets: [
          'Symmetric/normal data: pair Arithmetic Mean with Standard Deviation (SD). Skewed data/outliers: pair Median with Interquartile Range (IQR = Q3 - Q1).',
          'Percentile position formula: Position = k(N - 1)/100 + 1. Use linear interpolation when non-integer.',
          'Geometric mean = (x1 * x2 * ... * xn)^(1/n): requires positive ratio data only; always <= arithmetic mean; less affected by extreme high values.',
          'Raw deviations sum to zero: sum(xi - mean) = 0. Sample variance uses Bessel\'s correction (n - 1) for an unbiased estimate: s^2 = sum((xi - mean)^2) / (n - 1); SD s = sqrt(s^2).',
          'Histogram rules: # of classes = sqrt(N); Class width = (Max - Min) / # of classes.'
        ]
      },
      {
        heading: 'Five Key Probability Distributions',
        slideRange: 'Slides 56-68',
        bullets: [
          'Normal (-inf to +inf): ONLY distribution where variance is independent of the mean.',
          'Poisson (counts 0, 1, 2...): 1 parameter (mean); variance increases with the mean.',
          'Binomial (Yes/No, 0 to n): variance is lowest when p is near 0 or 1 and peaks at p = 0.5.',
          'Beta (proportions 0 to 1): continuous; variance is lowest near 0 or 1.',
          'Gamma (positive real > 0): continuous; variance scales with mean^2.'
        ]
      },
      {
        heading: 'Hypothesis Testing, P-Value & Errors',
        slideRange: 'Slides 78-116',
        bullets: [
          'Deductive falsification tests H0 to reject it; inductive reasoning cannot prove Ha with certainty.',
          'P-value = P(Data | H0): probability of observing results at least this extreme assuming H0 is true (NOT P(H0 | Data)).',
          'Reject H0 if P <= 0.05. Failing to reject H0 does not prove H0 is true, and P < 0.05 does not imply a large effect size.',
          'Type I error (alpha, false positive): rejecting a true H0. Type II error (beta, false negative): failing to reject a false H0.',
          'Lowering alpha alone increases beta. To reduce BOTH alpha and beta simultaneously, lower alpha AND increase sample size n.'
        ]
      }
    ],
    examTraps: [
      'Always use (n - 1) in sample variance, not n.',
      'Always sort raw data and drop flagged sensor faults BEFORE applying Position = k(N - 1)/100 + 1.',
      'Never confuse P(Data | H0) with P(H0 | Data).'
    ]
  },
  {
    id: 'L5',
    code: 'Lecture 5',
    title: 'Inferential Tests for Differences & Chi-Squared',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Inferential statistics: tests for differences, assumptions, hypotheses & SPSS outputs',
    topicId: 'inferential',
    keyTakeaway: 'Walks through the decision tree for comparing means (t-tests and one-way ANOVA), checking normality and homogeneity of variance, non-parametric rank alternatives, and Chi-squared tests.',
    sections: [
      {
        heading: 'Assumptions, Tails & Standard Error',
        slideRange: 'Slides 12-38',
        bullets: [
          'Data points must be independent (one observation cannot influence another).',
          'One-tailed (directional) hypotheses must be chosen a priori before seeing data; two-tailed splits alpha = 0.05 into 0.025 per tail.',
          'Normality (Shapiro-Wilk or Kolmogorov-Smirnov): H0 = data are normal; P > 0.05 satisfies normality; P <= 0.05 violates it.',
          'Standard Error: SE = SD / sqrt(n). SE is smaller than SD (for n > 1) and shrinks toward 0 as n increases.'
        ]
      },
      {
        heading: 'Comparing 1 or 2 Means (t-Tests)',
        slideRange: 'Slides 39-78',
        bullets: [
          'One-sample t-test: compares 1 sample mean against a known reference value; df = n - 1.',
          'Paired-sample t-test: computes differences (Before - After) on matched pairs and runs a one-sample t-test; df = n_pairs - 1 (drop incomplete pairs first).',
          'Independent-sample t-test: compares 2 separate groups; df = n1 + n2 - 2.',
          'Levene\'s test checks H0: equal variances. If Levene Sig. > 0.05, read top row (Equal variances assumed). If Levene Sig. <= 0.05, read bottom Welch row (Equal variances not assumed).',
          'Non-parametric alternative for 2 independent groups: Mann-Whitney U test (compares ranks/medians; loses data resolution).'
        ]
      },
      {
        heading: 'Comparing >2 Means (One-Way ANOVA) & Chi-Squared',
        slideRange: 'Slides 81-119',
        bullets: [
          'Running m pairwise t-tests inflates Type I error to 1 - (1 - alpha)^m (e.g., 6 tests -> 26.5%). ANOVA keeps alpha at 0.05.',
          'F = MS_between / MS_within (always one-tailed, testing F > 1); df1 = k - 1, df2 = N - k.',
          'If ANOVA is significant (P <= 0.05), run Tukey HSD post-hoc comparisons to see which pairs differ. Non-parametric alternative: Kruskal-Wallis H test.',
          'Chi-squared test tests association between nominal/ordinal variables (not predicting Y from X); df = (r - 1)(c - 1); requires independent observations, mutually exclusive categories, and expected counts >= 5.'
        ]
      }
    ],
    examTraps: [
      'Paired t-test df is (complete pairs - 1), NOT (n1 + n2 - 2).',
      'In Levene\'s test, Sig. <= 0.05 means variances are UNEQUAL -> read the bottom Welch row.',
      'Check the Chi-squared SPSS footnote for cells with expected count < 5.'
    ]
  },
  {
    id: 'L6',
    code: 'Lecture 6',
    title: 'Association Tests, Linear Regression & GzLM',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Inferential statistics: correlation, regression, GzLM & SPSS outputs',
    topicId: 'inferential',
    keyTakeaway: 'Covers Pearson\'s and Spearman\'s correlation, simple linear regression with residual checks, and Generalized Linear Models (GzLM) for non-normal response variables.',
    sections: [
      {
        heading: 'Pearson\'s vs Spearman\'s Correlation',
        slideRange: 'Slides 6-29',
        bullets: [
          'Both test association without making quantitative predictions, are symmetric (X with Y = Y with X), and range from -1 to +1 (expected 0 under H0).',
          'Pearson\'s r requires two interval/ratio variables, independent pairs, normality, and a linear relationship.',
          'Spearman\'s rho (rs) is non-parametric: ranks each variable separately and correlates the ranks to test monotonic relationships when linearity or normality fails.'
        ]
      },
      {
        heading: 'Simple Linear Regression',
        slideRange: 'Slides 30-48',
        bullets: [
          'Asymmetric model Y = a + bX (regressing Y on X != regressing X on Y) used to predict Y from X; H0: slope b = 0.',
          'Unstandardized B for (Constant) = intercept a; B for predictor = slope b (change in Y per 1-unit increase in X).',
          'R Square (0 to 1) = proportion of variation in Y explained by the model; Adjusted R Square penalizes extra predictors.',
          'ANOVA table gives F, df1 = 1 (predictors), df2 = n - 2 (residual), Total df = n - 1.',
          'Check assumptions visually via residuals (observed minus predicted) plotted against X: look for no trend and roughly equal vertical spread.'
        ]
      },
      {
        heading: 'Generalized Linear Models (GzLM)',
        slideRange: 'Slides 50-102',
        bullets: [
          'General Linear Models (t-test, ANOVA, OLS regression) assume normal responses and are a subset of GzLM.',
          'When response variance scales with the mean (e.g., crab counts across habitats), normal ANOVA fails -> use GzLM with a link function mapping constrained means onto (-inf, +inf).',
          'Three GzLM types: Intercept-only (like one-sample t-test, using offset = g(mu0)), Comparing groups (read Tests of Model Effects Type III Sig.), and Regression model (e.g., Ordinal regression, read Location row Wald & Sig.).'
        ],
        table: {
          caption: 'GzLM Response Distribution & Link Function Table',
          headers: ['Response Type', 'Distribution', 'Canonical Link'],
          rows: [
            ['Counts (0, 1, 2...)', 'Poisson', 'Log'],
            ['Proportions (0 to 1)', 'Beta', 'Logit'],
            ['Yes / No (0 or 1)', 'Binomial', 'Logit'],
            ['Multiple / Ordered categories', 'Multinomial / Ordinal', 'Logit'],
            ['Positive real numbers (> 0)', 'Gamma', 'Negative inverse']
          ]
        }
      }
    ],
    examTraps: [
      'When asked for the CHANGE in Y for a +3 unit increase in X, multiply 3 x slope B only (do not add the intercept a).',
      'Gamma distribution uses the Negative inverse link function, not Log.',
      'In Binomial GzLM comparing 3+ groups, read the factor row in Tests of Model Effects (Type III), not a single Parameter Estimate row.'
    ]
  },
  {
    id: 'L9',
    code: 'Lecture 9',
    title: 'Sampling Plan & Quantitative Methodology',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Sampling plan ("Sampling plan important! L9" on L12 Slide 155)',
    topicId: 'sampling',
    keyTakeaway: 'Explicitly flagged on the exam scope slide as high priority: contrasts Methods vs Methodology, outlines what makes a sampling plan reproducible, and walks through observational vs experimental field plans.',
    sections: [
      {
        heading: 'Methods vs Methodology & Replication Checklist',
        slideRange: 'Slides 16-18',
        bullets: [
          'Methods describe the specific tools and procedures used to collect and analyze data.',
          'Methodology explains the overall research strategy, rationale, and justification for choosing those methods.',
          'A reproducible quantitative methodology must specify 5 elements clearly: sampling plan, response variables, explanatory variables, sample size, and data types (continuous, count, categorical).'
        ]
      },
      {
        heading: 'Study Design & Sampling Plan Recap',
        slideRange: 'Slides 19-25',
        bullets: [
          'Experimental: researcher introduces intervention and randomly assigns subjects to treatment vs control -> tests cause-and-effect.',
          'Quasi-experimental: non-random assignment to intervention vs comparison based on subject traits (e.g., age, gender).',
          'Non-experimental: observation/survey with no control group -> traces from effects toward potential causes but cannot prove causation.',
          'Four core probability sampling plans (Samuels n.d.): Simple random, Systematic, Cluster, and Stratified random.',
          'Analyses may be adapted in Stage 2 after exploring collected data ("Research does not always go as planned!").'
        ]
      },
      {
        heading: 'Worked Case Study: Bio-Degradable Straws (Methods A vs B)',
        slideRange: 'Slides 26-33',
        bullets: [
          'Methods A (Observational): Stratified random sampling by time of day (morning, noon, afternoon) repeated for 3 days, n = 10/time/day (total N = 90). Tests Yes/No opinion vs age (Binomial GzLM) and 1-5 rating vs age (Ordinal regression + Test of Parallel Lines).',
          'Methods B (Experimental): Simple random sampling within 2 randomized treatments (plastic vs bio-degradable straws, n = 30/treatment). Tests 1-5 satisfaction by straw type using Ordinal regression with treatment as a factor.'
        ]
      }
    ],
    examTraps: [
      'Always calculate total N across strata and days (e.g., n per slot x slots x days) and subtract any discarded/blank forms.',
      'Be ready to tell whether a proposed plan is observational (Methods A) or experimental (Methods B) and identify response vs explanatory variables.'
    ]
  },
  {
    id: 'L12',
    code: 'Lecture 12',
    title: 'Statistical Synthesis, Diagnostics & Exam Scope',
    lecturer: 'Dr. Benjamin Chiu',
    examScope: 'Full course revision, "Lazy Person\'s Guide" assumptions table & Exam details',
    topicId: 'inferential',
    keyTakeaway: 'Integrates the complete statistical decision tree, residual normality checking for continuous predictors, ordinal regression diagnostics, the "Lazy Person\'s Guide" summary table, and final exam logistics.',
    sections: [
      {
        heading: 'Checking Normality in Regression & Multiple Regression',
        slideRange: 'Slides 46-75',
        bullets: [
          'Multiple linear regression fits a plane Y = a + bX1 + cX2 (still asymmetric, requiring normal residuals and homogeneous variance).',
          'With a continuous predictor X (often n = 1 per X value), test normality on the model residuals (observed minus predicted), not raw slices of X.',
          'A funnel-shaped residual plot indicates heterogeneous variance (assumption violated).'
        ]
      },
      {
        heading: 'Ordinal Regression & "Lazy Person\'s Guide"',
        slideRange: 'Slides 76-85',
        bullets: [
          'Ordinal regression (Logit link) requires the Test of Parallel Lines assumption: H0 = equal slopes across ordinal categories. Sig. > 0.05 satisfies the assumption; Sig. <= 0.05 violates it.',
          'Evaluate the predictor effect in the Location row (Wald Chi-Square and Sig.), not the Threshold rows.',
          'Choose the GzLM distribution strictly based on the RESPONSE variable Y, not the explanatory variable X.'
        ]
      },
      {
        heading: 'Final Examination Logistics',
        slideRange: 'Slides 153-156',
        bullets: [
          'Date & Time: 19 December 2026, 6:30 p.m. - 8:30 p.m. (2 hours), 35% of total course mark.',
          'Format: 50 questions total (Section A: 16 True/False; Section B: 34 Multiple Choice), 1 mark each, no penalty for unanswered.',
          'Materials: 1 piece of A4 paper open-book sheet (printed or handwritten, both sides), approved calculator, HB pencil only (no pen) on OMR sheet.',
          'Five exam scope areas: Citation, Sampling plan (L9!), Basic statistical concepts ("What type of data it is?"), Descriptive statistics ("easy to get marks"), and Inferential statistics (test choice, H0/Ha, assumptions, SPSS outputs).'
        ]
      }
    ],
    examTraps: [
      'Test of Parallel Lines Sig. <= 0.05 means the assumption is VIOLATED, even if the Location row has P < 0.05.',
      'GzLM distribution depends on the response variable Y, never on the explanatory variable X.'
    ]
  }
];
