export const INFERENTIAL_PART1_QUESTIONS = [
  {
    "id": 67,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Two-tailed rejection region",
    "lectureRef": "L5, Slides 12-18",
    "difficulty": "recall",
    "question": "A study tests H0: mean A = mean B against a non-directional alternative Ha: mean A != mean B at alpha = 0.05. How is the rejection region allocated?",
    "options": [
      "0.025 in each of the 2 tails",
      "0.050 in the upper tail alone",
      "0.050 in each of the two tails",
      "0.010 in each of the two tails"
    ],
    "answerIndex": 0,
    "explanation": "A non-directional alternative (!=) requires a two-tailed test, splitting alpha = 0.05 equally into alpha/2 = 0.025 in the upper tail and 0.025 in the lower tail. Putting 0.050 in one tail is one-tailed; 0.050 in each tail doubles alpha to 0.10; 0.010 in each tail sets alpha = 0.02."
  },
  {
    "id": 68,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Non-parametric rank alternatives",
    "lectureRef": "L5, Slides 76-78, 101-103",
    "difficulty": "recall",
    "question": "When normality is violated for comparing independent groups, which pair matches the 2-group and >2-group non-parametric rank tests?",
    "options": [
      "2 groups: Kruskal-Wallis H; >2 groups: Mann-Whitney U",
      "2 groups: Welch's t-test; >2 groups: Kruskal-Wallis H",
      "2 groups: Mann-Whitney U; >2 groups: Kruskal-Wallis",
      "2 groups: Chi-squared test; >2 groups: Spearman's rho"
    ],
    "answerIndex": 2,
    "explanation": "Mann-Whitney U is the non-parametric rank counterpart to the independent-samples t-test (2 groups), and Kruskal-Wallis H is the counterpart to one-way ANOVA (>2 groups). Option A swaps them; Welch's t-test is parametric; Chi-squared and Spearman test association rather than group differences."
  },
  {
    "id": 69,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Two-step paired t-test df trap",
    "lectureRef": "L5, Slides 54-61",
    "difficulty": "apply",
    "question": "Water turbidity is measured at the same 15 river stations before and after a storm. One station's post-storm bottle broke in transit and was lost. Assuming normality of differences, how many degrees of freedom does the test statistic have?",
    "options": [
      "df = 14",
      "df = 13",
      "df = 27",
      "df = 28"
    ],
    "answerIndex": 1,
    "explanation": "Losing one post-storm sample leaves 14 complete before-and-after pairs. A paired t-test runs a one-sample t-test on those 14 differences, giving df = n_pairs - 1 = 14 - 1 = 13. Distractor 14 forgets the lost bottle (15 - 1); 27 uses independent-t df (15 + 14 - 2); 28 uses 2(15) - 2."
  },
  {
    "id": 70,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Tests of Normality (Shapiro-Wilk)",
    "lectureRef": "L5, Slides 24-28",
    "difficulty": "apply",
    "question": "Before comparing sediment lead levels across two bays, you run Shapiro-Wilk normality tests in SPSS (below). What does the output show at alpha = 0.05?",
    "table": {
      "caption": "Tests of Normality (Shapiro-Wilk)",
      "headers": ["Bay", "Statistic (W)", "df", "Sig."],
      "rows": [
        ["Bay A", ".961", "18", ".620"],
        ["Bay B", ".854", "18", ".010"]
      ]
    },
    "options": [
      "Bay A violates normality; Bay B satisfies normality.",
      "Both bays satisfy normality because both W exceed 0.80.",
      "Both bays violate normality because df = 18 is below 30.",
      "Bay A satisfies normality; Bay B violates normality."
    ],
    "answerIndex": 3,
    "explanation": "In Shapiro-Wilk, H0 states the data are normally distributed. Bay A has Sig. = 0.620 (> 0.05), so normality is satisfied; Bay B has Sig. = 0.010 (<= 0.05), rejecting H0 and showing Bay B is non-normal. Option A reverses the decision rule; Option B misuses W; Option C invents an n = 30 cutoff."
  },
  {
    "id": 71,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS One-Sample t-test reverse reading",
    "lectureRef": "L5, Slides 39-48",
    "difficulty": "apply",
    "question": "A mangrove study tests soil salinity against a baseline of 25.0 ppt using SPSS below. What were the sample size n and the observed sample mean?",
    "table": {
      "caption": "One-Sample Test (Test Value = 25.0 ppt)",
      "headers": ["Variable", "t", "df", "Sig. (2-tailed)", "Mean Difference"],
      "rows": [
        ["Salinity_ppt", "2.450", "19", ".024", "2.80"]
      ]
    },
    "options": [
      "n = 20; sample mean = 27.8 ppt",
      "n = 19; sample mean = 27.8 ppt",
      "n = 20; sample mean = 22.2 ppt",
      "n = 21; sample mean = 27.8 ppt"
    ],
    "answerIndex": 0,
    "explanation": "For a one-sample t-test, df = n - 1, so df = 19 implies n = 20. Mean Difference = sample mean - test value = +2.80, so sample mean = 25.0 + 2.80 = 27.8 ppt. Distractor n = 19 confuses df with n; 22.2 subtracts 2.80; n = 21 adds 2 instead of 1."
  },
  {
    "id": 72,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Paired-Samples Test interpretation",
    "lectureRef": "L5, Slides 54-61",
    "difficulty": "apply",
    "question": "Dissolved oxygen (mg/L) was measured at 20 river points before and after aeration. Using the SPSS Paired Differences (Before - After) output below, which report sentence is accurate?",
    "table": {
      "caption": "Paired Samples Test (Paired Differences: Before - After)",
      "headers": ["Pair", "Mean", "Std. Dev.", "Std. Error Mean", "t", "df", "Sig. (2-tailed)"],
      "rows": [
        ["DO_Before - DO_After", "-1.45", "2.10", "0.47", "-3.085", "19", ".006"]
      ]
    },
    "options": [
      "DO fell by 1.45 mg/L after aeration (t19 = -3.09, P = 0.006).",
      "DO showed no change after aeration (t19 = -3.09, P = 0.006).",
      "DO rose by 1.45 mg/L (t19 = -3.09, P = 0.006).",
      "DO rose by 2.10 mg/L after aeration (t20 = -3.09, P = 0.006)."
    ],
    "answerIndex": 2,
    "explanation": "Because the difference is computed as (Before - After) = -1.45 mg/L, After is 1.45 mg/L higher than Before, and P = 0.006 (<= 0.05) confirms a significant increase (t19 = -3.09, P = 0.006). Option A misreads the negative sign; Option B ignores P < 0.05; Option D confuses SD (2.10) with Mean and uses df = 20."
  },
  {
    "id": 73,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Type I error inflation across multiple t-tests",
    "lectureRef": "L5, Slides 81-88",
    "difficulty": "apply",
    "question": "Instead of one-way ANOVA, a student runs all 6 pairwise independent t-tests among 4 fertilizer treatments at alpha = 0.05 each. Using 1 - (1 - alpha)^m, what is the overall Type I error rate?",
    "options": [
      "0.300 (30.0%)",
      "0.265 (26.5%)",
      "0.200 (20.0%)",
      "0.143 (14.3%)"
    ],
    "answerIndex": 1,
    "explanation": "For m = 6 tests at alpha = 0.05, family-wise Type I error = 1 - (1 - 0.05)^6 = 1 - 0.95^6 = 1 - 0.7351 = 0.265 (26.5%). Distractor 0.300 adds 6 x 0.05; 0.200 multiplies 4 treatments by 0.05; 0.143 uses m = 3 instead of 6."
  },
  {
    "id": 74,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Independent-Samples t-test & Levene's test",
    "lectureRef": "L5, Slides 69-78",
    "difficulty": "apply",
    "question": "Examine the SPSS output comparing sediment copper (ppm) between Site A and Site B. Which row governs the decision at alpha = 0.05?",
    "table": {
      "caption": "Independent Samples Test (Sediment Copper, ppm)",
      "headers": ["Variance Row", "Levene F", "Levene Sig.", "t", "df", "Sig. (2-tailed)"],
      "rows": [
        ["Equal variances assumed", "7.420", ".012", "2.185", "28", ".037"],
        ["Equal variances not assumed", "", "", "2.185", "18.42", ".042"]
      ]
    },
    "options": [
      "Top row (df = 28, P = 0.037), since Levene Sig. < 0.05.",
      "Top row (df = 28, P = 0.037), since df must be an integer.",
      "Bottom row (df = 18.42, P = 0.042), since both t values match.",
      "Bottom row (df = 18.42, P = 0.042), since Levene <= 0.05."
    ],
    "answerIndex": 3,
    "explanation": "Levene's test checks H0: equal variances. Because Levene Sig. = 0.012 <= 0.05, equal variances are rejected, so you must read the bottom Welch row ('Equal variances not assumed': t = 2.185, df = 18.42, P = 0.042). Option A reverses Levene's rule; Option B wrongly requires integer df; Option C gives an invalid reason."
  },
  {
    "id": 75,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "One-way ANOVA df and tail direction",
    "lectureRef": "L5, Slides 81-91",
    "difficulty": "apply",
    "question": "A one-way ANOVA compares algal biomass across 4 coastal sites with n = 10 independent quadrats per site (N = 40). What are df1, df2, and the tail direction of the F-test?",
    "options": [
      "df1 = 3, df2 = 36; one-tailed",
      "df1 = 4, df2 = 36; one-tailed",
      "df1 = 3, df2 = 39; two-tailed",
      "df1 = 3, df2 = 36; two-tailed"
    ],
    "answerIndex": 0,
    "explanation": "In one-way ANOVA, df1 = k - 1 = 4 - 1 = 3 and df2 = N - k = 40 - 4 = 36. Because F = between-group variance / within-group variance only tests whether between-group variance exceeds within-group variance (F > 1), ANOVA is one-tailed. Distractors miscompute df1/df2 or call F two-tailed."
  },
  {
    "id": 76,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Choosing one-tailed direction a priori",
    "lectureRef": "L5, Slides 12-18",
    "difficulty": "apply",
    "question": "True or False: If a two-tailed independent t-test returns P = 0.08, a researcher may switch to a one-tailed test after viewing the results to report P = 0.04 as significant.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. A one-tailed hypothesis must be justified and chosen a priori before inspecting the data; switching to a one-tailed test post hoc to halve the P-value inflates the Type I error rate."
  },
  {
    "id": 77,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Post-hoc testing after significant ANOVA",
    "lectureRef": "L5, Slides 92-100",
    "difficulty": "apply",
    "question": "True or False: A significant one-way ANOVA (P < 0.05) across four habitats shows that at least one habitat mean differs, yet a post-hoc test such as Tukey HSD is needed to locate which specific pairs differ.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. One-way ANOVA is an omnibus test of H0: all group means are equal. Rejecting H0 does not specify which pairs differ, so post-hoc pairwise comparisons (e.g., Tukey HSD) are required."
  },
  {
    "id": 78,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS One-way ANOVA & Tukey HSD report",
    "lectureRef": "L5, Slides 92-100",
    "difficulty": "exam",
    "question": "Based on the SPSS ANOVA and Tukey HSD output comparing bird species richness across three park habitats (N = 30), which conclusion is accurate?",
    "table": {
      "caption": "One-Way ANOVA & Tukey HSD Post-Hoc Summary",
      "headers": ["Test / Pair", "df / Mean Diff", "F", "Sig."],
      "rows": [
        ["Between Groups (ANOVA)", "df1 = 2, df2 = 27", "8.64", ".001"],
        ["Wetland vs Woodland", "+5.20", "-", ".002"],
        ["Wetland vs Grassland", "+4.80", "-", ".004"],
        ["Woodland vs Grassland", "-0.40", "-", ".942"]
      ]
    },
    "options": [
      "All three park habitats differ significantly from each other.",
      "No habitat differs overall, since Woodland vs Grassland P = 0.942.",
      "Wetland exceeds Woodland and Grassland; those two do not differ.",
      "Woodland exceeds Grassland by 0.40, while Wetland is intermediate."
    ],
    "answerIndex": 2,
    "explanation": "The overall ANOVA is significant (F2,27 = 8.64, P = 0.001). Tukey HSD shows Wetland is significantly richer than Woodland (+5.20, P = 0.002) and Grassland (+4.80, P = 0.004), whereas Woodland and Grassland do not differ (P = 0.942)."
  },
  {
    "id": 79,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Mann-Whitney U Ranks output",
    "lectureRef": "L5, Slides 76-78",
    "difficulty": "exam",
    "question": "Plastic litter counts on two beaches failed normality, so you ran a Mann-Whitney U test (below). Which interpretation is statistically accurate?",
    "table": {
      "caption": "Mann-Whitney U Ranks & Test Statistics (U = 24.0, Z = -2.78, Asymp. Sig. = .005)",
      "headers": ["Beach", "N", "Mean Rank", "Sum of Ranks"],
      "rows": [
        ["Beach A", "12", "16.50", "198.0"],
        ["Beach B", "12", "8.50", "102.0"]
      ]
    },
    "options": [
      "Beach A averages 16.5 pieces vs 8.5 pieces on Beach B (P = 0.005).",
      "Beach A ranks significantly higher than Beach B (P = 0.005).",
      "Beach B ranks significantly higher because Z = -2.78 is negative.",
      "No difference exists because U = 24.0 exceeds the sample size 12."
    ],
    "answerIndex": 1,
    "explanation": "Mann-Whitney U compares ranked distributions (medians) between two independent groups. Beach A has the higher Mean Rank (16.50 vs 8.50) and Asymp. Sig. = 0.005 <= 0.05, showing significantly higher litter on Beach A. Option A mistakes Mean Rank for raw piece counts; Option C misreads the sign of Z; Option D invents a U > n rule."
  },
  {
    "id": 80,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Reverse ANOVA table calculation",
    "lectureRef": "L5, Slides 86-91",
    "difficulty": "exam",
    "question": "An incomplete SPSS ANOVA table for coastal nitrate levels is shown below. What are the missing F-statistic, number of sites k, and total sample size N?",
    "table": {
      "caption": "Incomplete SPSS ANOVA Table (Nitrate, mg/L)",
      "headers": ["Source", "Sum of Squares", "df", "Mean Square", "F"],
      "rows": [
        ["Between Groups", "120.0", "3", "40.0", "?"],
        ["Within Groups", "360.0", "36", "10.0", ""],
        ["Total", "480.0", "39", "", ""]
      ]
    },
    "options": [
      "F = 4.00, k = 4 sites, N = 40",
      "F = 4.00, k = 3 sites, N = 39",
      "F = 3.00, k = 4 sites, N = 40",
      "F = 4.00, k = 4 sites, N = 36"
    ],
    "answerIndex": 0,
    "explanation": "F = MS_between / MS_within = 40.0 / 10.0 = 4.00. Between df = k - 1 = 3 gives k = 4 sites; Total df = N - 1 = 39 gives N = 40 observations (also Within df = N - k = 40 - 4 = 36). Option B confuses df with k and N; Option C divides SS instead of MS; Option D confuses Within df with N."
  },
  {
    "id": 81,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Chi-squared expected count assumption",
    "lectureRef": "L5, Slides 106-119",
    "difficulty": "exam",
    "question": "A 2 x 3 contingency table tests recycling participation across housing types in SPSS (below). What is the key problem with reporting P = 0.033 from this table?",
    "table": {
      "caption": "Chi-Square Tests (Footnote: 2 cells [33.3%] have expected count < 5; minimum expected count = 2.40)",
      "headers": ["Test", "Value", "df", "Asymp. Sig. (2-sided)"],
      "rows": [
        ["Pearson Chi-Square", "6.840", "2", ".033"]
      ]
    },
    "options": [
      "df = 2 is wrong because a 2 x 3 table requires df = 6.",
      "Pearson Chi-Square = 6.840 is too small to reject H0.",
      "Chi-squared tests require normally distributed cell counts.",
      "Expected counts below 5 violate the test assumption."
    ],
    "answerIndex": 3,
    "explanation": "Chi-squared tests require independent observations, mutually exclusive categories, and expected frequencies >= 5 in every cell. Here the footnote shows 2 cells have expected count < 5 (min 2.40), violating that assumption. Option A miscomputes df = (2-1)(3-1) = 2; Option B ignores P = 0.033; Option C misapplies normality to categorical counts."
  },
  {
    "id": 82,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Chi-squared expected frequency calculation",
    "lectureRef": "L5, Slides 110-116",
    "difficulty": "exam",
    "question": "A park survey classifies 100 visitors by origin and recycling behavior (below). Under the null hypothesis of independence, what is the expected count for Tourists who recycled?",
    "table": {
      "caption": "Visitor Origin x Recycling Contingency Table (N = 100)",
      "headers": ["Origin", "Recycled", "Did Not Recycle", "Row Total"],
      "rows": [
        ["Local", "46", "14", "60"],
        ["Tourist", "24", "16", "40"],
        ["Column Total", "70", "30", "100"]
      ]
    },
    "options": [
      "24.0 visitors",
      "30.0 visitors",
      "28.0 visitors",
      "42.0 visitors"
    ],
    "answerIndex": 2,
    "explanation": "Expected count E = (Row Total x Column Total) / Grand Total = (40 x 70) / 100 = 28.0 visitors. Distractor 24.0 is the observed count; 30.0 is the column total for Did Not Recycle; 42.0 is the expected count for Locals who recycled (60 x 70 / 100)."
  },
  {
    "id": 83,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Levene's test interpretation direction",
    "lectureRef": "L5, Slides 69-78",
    "difficulty": "exam",
    "question": "True or False: When Levene's test in an independent-samples t-test returns Sig. = 0.34, the group variances differ significantly and you must read the Welch 'Equal variances not assumed' row.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Levene's test evaluates H0: group variances are equal. Because Sig. = 0.34 > 0.05, you do not reject equal variances and should read the top 'Equal variances assumed' row."
  }
];
