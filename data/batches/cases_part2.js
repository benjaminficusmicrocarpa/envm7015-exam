export const CASES_PART2_QUESTIONS = [
  // =========================================================================
  // CASE 06: Recycled Appliances Per Household vs Target 3 (IDs 126-130)
  // =========================================================================
  {
    "id": 126,
    "type": "mc",
    "caseId": "case06",
    "caseTitle": "Recycled Appliances per Household vs Government Target",
    "caseStem": "An environmental officer tests whether households in a Kowloon public housing estate recycle an average of 3 electrical appliances over five years (target reference value = 3). From the estate flat directory, 30 households are selected by simple random sampling (N = 30), yielding non-negative integer counts ranging from 0 to 12 (Mean = 5.6, SD = 2.7). Five originally selected flats refused to participate, and an intern proposes replacing them by knocking on the doors immediately next to cooperative respondents. The count histogram is visibly right-skewed with a spike at 0.",
    "topic": "sampling",
    "subtopic": "Handling non-response without convenience bias",
    "lectureRef": "L3, Slides 71-86",
    "difficulty": "apply",
    "question": "Why should the officer reject the intern's plan to replace the 5 refusing flats with adjacent next-door neighbors?",
    "options": [
      "Replacing flats lowers total N from 30 down to 25.",
      "Knocking next door shifts the plan to convenience bias.",
      "Adjacent flats turn integer counts into ordinal ranks.",
      "The estate directory forbids drawing extra random flats."
    ],
    "answerIndex": 1,
    "explanation": "Substituting refusals with convenient next-door flats breaks probability sampling and introduces convenience/clustering bias; replacements should be drawn randomly from the remaining sampling frame. Option A is wrong because N stays 30; Option C misstates data type; Option D invents a directory rule."
  },
  {
    "id": 127,
    "type": "mc",
    "caseId": "case06",
    "caseTitle": "Recycled Appliances per Household vs Government Target",
    "caseStem": "An environmental officer tests whether households in a Kowloon public housing estate recycle an average of 3 electrical appliances over five years (target reference value = 3). From the estate flat directory, 30 households are selected by simple random sampling (N = 30), yielding non-negative integer counts ranging from 0 to 12 (Mean = 5.6, SD = 2.7). Five originally selected flats refused to participate, and an intern proposes replacing them by knocking on the doors immediately next to cooperative respondents. The count histogram is visibly right-skewed with a spike at 0.",
    "topic": "concepts",
    "subtopic": "Selecting Poisson GzLM for non-normal counts",
    "lectureRef": "L4, Slide 58; L6, Slides 62-66, 75",
    "difficulty": "apply",
    "question": "Which probability distribution and link function match this response variable when testing mean = 3 in a Generalized Linear Model?",
    "options": [
      "Poisson distribution with a Log link",
      "Binomial distribution with a Logit link",
      "Gamma distribution with a Negative inverse link",
      "Beta distribution with a Logit link"
    ],
    "answerIndex": 0,
    "explanation": "Non-negative integer counts (0, 1, 2...) follow a Poisson distribution mapped onto (-inf, +inf) via a Log link function. Option B fits binary Yes/No; Option C fits positive continuous reals (> 0, excluding 0); Option D fits proportions between 0 and 1."
  },
  {
    "id": 128,
    "type": "mc",
    "caseId": "case06",
    "caseTitle": "Recycled Appliances per Household vs Government Target",
    "caseStem": "An environmental officer tests whether households in a Kowloon public housing estate recycle an average of 3 electrical appliances over five years (target reference value = 3). From the estate flat directory, 30 households are selected by simple random sampling (N = 30), yielding non-negative integer counts ranging from 0 to 12 (Mean = 5.6, SD = 2.7). Five originally selected flats refused to participate, and an intern proposes replacing them by knocking on the doors immediately next to cooperative respondents. The count histogram is visibly right-skewed with a spike at 0.",
    "topic": "inferential",
    "subtopic": "Normality test guiding one-sample t vs intercept-only GzLM",
    "lectureRef": "L5, Slide 26; L6, Slides 72-78",
    "difficulty": "exam",
    "question": "Based on the SPSS Tests of Normality output below, what does the ENVM7015 statistical decision tree direct you to run?",
    "table": {
      "caption": "Tests of Normality (Recycled Appliances Count, N = 30)",
      "headers": ["Variable", "Shapiro-Wilk W", "df", "Sig."],
      "rows": [
        ["Appliances_Count", ".892", "30", ".005"]
      ]
    },
    "options": [
      "One-sample t-test, because Sig. = .005 confirms normality.",
      "Independent t-test, because the data are skewed at zero.",
      "One-way ANOVA, because N = 30 satisfies the normal rule.",
      "Intercept-only GzLM, because Sig. = .005 fails normality."
    ],
    "answerIndex": 3,
    "explanation": "Shapiro-Wilk H0 states data are normal; Sig. = .005 (<= 0.05) rejects normality, so the decision tree routes a single-mean test away from the one-sample t-test to an intercept-only GzLM (Poisson, log link). Option A reverses the P-value rule; Options B and C test multiple groups."
  },
  {
    "id": 129,
    "type": "mc",
    "caseId": "case06",
    "caseTitle": "Recycled Appliances per Household vs Government Target",
    "caseStem": "An environmental officer tests whether households in a Kowloon public housing estate recycle an average of 3 electrical appliances over five years (target reference value = 3). From the estate flat directory, 30 households are selected by simple random sampling (N = 30), yielding non-negative integer counts ranging from 0 to 12 (Mean = 5.6, SD = 2.7). Five originally selected flats refused to participate, and an intern proposes replacing them by knocking on the doors immediately next to cooperative respondents. The count histogram is visibly right-skewed with a spike at 0.",
    "topic": "inferential",
    "subtopic": "Interpreting Poisson GzLM offset and Wald test",
    "lectureRef": "L6, Slides 79-82",
    "difficulty": "exam",
    "question": "In the SPSS intercept-only Poisson GzLM output below (offset = ln(3) = 1.0986), what does B = .630 equal and what is the conclusion?",
    "table": {
      "caption": "Parameter Estimates (Poisson GzLM, Log Link, Offset = 1.0986)",
      "headers": ["Parameter", "B", "Std. Error", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["(Intercept)", ".630", ".0769", "67.098", "1", ".000"]
      ]
    },
    "options": [
      "B is the mean count (0.63); far below 3 (P < 0.001).",
      "B is 5.6 - 3; mean exceeds 3 (Wald = 67.1, P < 0.001).",
      "B is ln(5.6) - ln(3); mean exceeds 3 (P < 0.001).",
      "B is ln(3) / ln(5.6); no difference since df = 1."
    ],
    "answerIndex": 2,
    "explanation": "Under a log link with offset ln(3), B = ln(5.6) - ln(3) = 1.7287 - 1.0986 = 0.630 (> 0), and Wald chi-square = 67.10 (df = 1, P < 0.001) confirms the mean exceeds 3. Option A mistakes B for the raw mean; Option B forgets the log link; Option D miscomputes the ratio and ignores P < 0.001."
  },
  {
    "id": 130,
    "type": "mc",
    "caseId": "case06",
    "caseTitle": "Recycled Appliances per Household vs Government Target",
    "caseStem": "An environmental officer tests whether households in a Kowloon public housing estate recycle an average of 3 electrical appliances over five years (target reference value = 3). From the estate flat directory, 30 households are selected by simple random sampling (N = 30), yielding non-negative integer counts ranging from 0 to 12 (Mean = 5.6, SD = 2.7). Five originally selected flats refused to participate, and an intern proposes replacing them by knocking on the doors immediately next to cooperative respondents. The count histogram is visibly right-skewed with a spike at 0.",
    "topic": "descriptive",
    "subtopic": "Histogram class width calculation",
    "lectureRef": "L4, Slides 49-53",
    "difficulty": "apply",
    "question": "If the officer plots a histogram of the 30 counts (Min = 0, Max = 12) by rounding sqrt(30) = 5.48 up to 6 classes, what is the class width?",
    "options": [
      "2.0 appliances",
      "2.4 appliances",
      "3.0 appliances",
      "1.5 appliances"
    ],
    "answerIndex": 0,
    "explanation": "Range = Max - Min = 12 - 0 = 12. Class width = Range / # classes = 12 / 6 = 2.0 appliances. Option B divides 12 by 5; Option C divides 12 by 4; Option D divides 12 by 8."
  },

  // =========================================================================
  // CASE 07: Conservation Donation Amount by Education Level (IDs 131-135)
  // =========================================================================
  {
    "id": 131,
    "type": "mc",
    "caseId": "case07",
    "caseTitle": "Conservation Donation Amount by Education Level",
    "caseStem": "A local marine charity investigates whether annual donation amount (HKD, strictly positive continuous amounts > 0) differs across three donor education levels: Secondary (n = 15), Bachelor (n = 15), and Postgraduate (n = 15; total N = 45). The charity collected responses via an optional donation survey link posted in a university alumni newsletter. Exploratory statistics reveal strong right skew and variances that grow rapidly with the group mean, violating normal ANOVA assumptions, so the analyst fits a Generalized Linear Model in SPSS.",
    "topic": "concepts",
    "subtopic": "Gamma GzLM for positive continuous skewed data",
    "lectureRef": "L4, Slide 62; L6, Slides 62-66",
    "difficulty": "apply",
    "question": "Which GzLM distribution and canonical link function match strictly positive continuous donation amounts (> 0)?",
    "options": [
      "Poisson distribution with a Log link",
      "Beta distribution with a Logit link",
      "Gamma with Negative inverse link",
      "Binomial distribution with a Logit link"
    ],
    "answerIndex": 2,
    "explanation": "Lecture 6 (Slide 66) assigns strictly positive continuous real measurements (> 0) to the Gamma distribution with a Negative inverse link function. Option A fits integer counts; Option B fits proportions in (0, 1); Option D fits binary 0/1 outcomes."
  },
  {
    "id": 132,
    "type": "mc",
    "caseId": "case07",
    "caseTitle": "Conservation Donation Amount by Education Level",
    "caseStem": "A local marine charity investigates whether annual donation amount (HKD, strictly positive continuous amounts > 0) differs across three donor education levels: Secondary (n = 15), Bachelor (n = 15), and Postgraduate (n = 15; total N = 45). The charity collected responses via an optional donation survey link posted in a university alumni newsletter. Exploratory statistics reveal strong right skew and variances that grow rapidly with the group mean, violating normal ANOVA assumptions, so the analyst fits a Generalized Linear Model in SPSS.",
    "topic": "descriptive",
    "subtopic": "Variance-mean^2 scaling in Gamma data",
    "lectureRef": "L4, Slide 62; L6, Slides 55-60",
    "difficulty": "exam",
    "question": "Examine the Descriptives table for the three education groups below. Which pattern directly explains why normal one-way ANOVA is inappropriate?",
    "table": {
      "caption": "Descriptives: Annual Donation Amount (HKD), N = 45",
      "headers": ["Education", "N", "Mean (HKD)", "SD (HKD)", "Variance"],
      "rows": [
        ["Secondary", "15", "120", "60", "3,600"],
        ["Bachelor", "15", "240", "120", "14,400"],
        ["Postgraduate", "15", "360", "180", "32,400"]
      ]
    },
    "options": [
      "Sample size n = 15 per group is too small for ANOVA.",
      "Variance rises with mean^2 (9x jump), breaking homogeneity.",
      "Donations are measured in HKD, which is an ordinal scale.",
      "Group means rise linearly, which violates ANOVA's H0."
    ],
    "answerIndex": 1,
    "explanation": "When mean triples from 120 to 360, variance jumps nine-fold from 3,600 to 32,400 (proportional to mean^2, classic Gamma behavior), severely violating homogeneity of variance. Option A invents an n = 15 limit; Option C misclassifies HKD; Option D mistakes a real difference for an assumption failure."
  },
  {
    "id": 133,
    "type": "mc",
    "caseId": "case07",
    "caseTitle": "Conservation Donation Amount by Education Level",
    "caseStem": "A local marine charity investigates whether annual donation amount (HKD, strictly positive continuous amounts > 0) differs across three donor education levels: Secondary (n = 15), Bachelor (n = 15), and Postgraduate (n = 15; total N = 45). The charity collected responses via an optional donation survey link posted in a university alumni newsletter. Exploratory statistics reveal strong right skew and variances that grow rapidly with the group mean, violating normal ANOVA assumptions, so the analyst fits a Generalized Linear Model in SPSS.",
    "topic": "inferential",
    "subtopic": "Gamma GzLM Tests of Model Effects vs reference row",
    "lectureRef": "L6, Slides 88-89",
    "difficulty": "exam",
    "question": "From the SPSS Gamma GzLM output below, what is the overall test result for whether donations differ across the three education levels?",
    "table": {
      "caption": "Tests of Model Effects (Type III) & Parameter Estimates (Gamma GzLM)",
      "headers": ["Table / Source", "B", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["Model Effects: Education", "-", "9.420", "2", ".009"],
        ["Parameter: [Edu=Secondary]", "0.0056", "8.910", "1", ".003"],
        ["Parameter: [Edu=Bachelor]", "0.0014", "1.120", "1", ".290"],
        ["Parameter: [Edu=Postgrad]", "0a", ".", ".", "."]
      ]
    },
    "options": [
      "No overall difference, since [Edu=Bachelor] has P = 0.290.",
      "No overall difference, since [Edu=Postgrad] has B = 0a.",
      "Significant difference overall (Wald = 8.91, df = 1, P = 0.003).",
      "Significant difference overall (Wald = 9.42, df = 2, P = 0.009)."
    ],
    "answerIndex": 3,
    "explanation": "The overall multi-group test is the Education row in Tests of Model Effects (Type III): Wald chi-square = 9.42, df = 2, P = 0.009 (<= 0.05). Option A looks at one pairwise contrast; Option B misreads the reference category B = 0a; Option C reports a single contrast instead of the omnibus test."
  },
  {
    "id": 134,
    "type": "mc",
    "caseId": "case07",
    "caseTitle": "Conservation Donation Amount by Education Level",
    "caseStem": "A local marine charity investigates whether annual donation amount (HKD, strictly positive continuous amounts > 0) differs across three donor education levels: Secondary (n = 15), Bachelor (n = 15), and Postgraduate (n = 15; total N = 45). The charity collected responses via an optional donation survey link posted in a university alumni newsletter. Exploratory statistics reveal strong right skew and variances that grow rapidly with the group mean, violating normal ANOVA assumptions, so the analyst fits a Generalized Linear Model in SPSS.",
    "topic": "inferential",
    "subtopic": "Reading GzLM Estimated Marginal Means pairwise table",
    "lectureRef": "L6, Slides 88-89",
    "difficulty": "exam",
    "question": "From the GzLM Estimated Marginal Means pairwise comparisons below, which statement accurately reports the group differences?",
    "table": {
      "caption": "Pairwise Comparisons of Estimated Marginal Means (Donation, HKD)",
      "headers": ["Pair", "Mean Diff (HKD)", "Std. Error", "Sig."],
      "rows": [
        ["Postgraduate vs Secondary", "+240.0", "68.5", ".007"],
        ["Postgraduate vs Bachelor", "+120.0", "74.2", ".186"],
        ["Bachelor vs Secondary", "+120.0", "61.4", ".142"]
      ]
    },
    "options": [
      "Postgraduate exceeds Secondary (P = 0.007); other pairs match.",
      "All three education groups differ significantly from each other.",
      "Bachelor exceeds Secondary significantly (+120 HKD, P = 0.142).",
      "Postgraduate and Bachelor have identical population means."
    ],
    "answerIndex": 0,
    "explanation": "Only Postgraduate vs Secondary is significant (P = .007 <= 0.05); Postgraduate vs Bachelor (P = .186) and Bachelor vs Secondary (P = .142) show no significant difference. Option B overclaims; Option C calls P = 0.142 significant; Option D equates non-significance with proving identical means."
  },
  {
    "id": 135,
    "type": "mc",
    "caseId": "case07",
    "caseTitle": "Conservation Donation Amount by Education Level",
    "caseStem": "A local marine charity investigates whether annual donation amount (HKD, strictly positive continuous amounts > 0) differs across three donor education levels: Secondary (n = 15), Bachelor (n = 15), and Postgraduate (n = 15; total N = 45). The charity collected responses via an optional donation survey link posted in a university alumni newsletter. Exploratory statistics reveal strong right skew and variances that grow rapidly with the group mean, violating normal ANOVA assumptions, so the analyst fits a Generalized Linear Model in SPSS.",
    "topic": "sampling",
    "subtopic": "Voluntary response bias in alumni newsletter survey",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "apply",
    "question": "Why can the charity NOT generalize these donation averages to all Hong Kong residents?",
    "options": [
      "A Gamma GzLM requires at least 100 donors per group.",
      "Equal group sizes (n = 15) distort population means.",
      "Optional newsletter links create voluntary self-selection bias.",
      "Alumni surveys are classified as systematic probability sampling."
    ],
    "answerIndex": 2,
    "explanation": "Posting an optional link in a university alumni newsletter is non-probability voluntary response sampling: it excludes non-alumni and over-represents motivated donors. Option A invents a minimum n = 100; Option B misstates balanced design; Option D misclassifies voluntary sampling."
  },

  // =========================================================================
  // CASE 08: Air Temperature vs Air-Conditioning Wattage (IDs 136-140)
  // =========================================================================
  {
    "id": 136,
    "type": "mc",
    "caseId": "case08",
    "caseTitle": "Air Temperature and Air-Conditioning Electricity Consumption",
    "caseStem": "An urban energy researcher investigates how daily outdoor air temperature (C, interval) affects daily air-conditioning electricity consumption (Watts, ratio) in a Kowloon residential block. Over 20 independent summer days (N = 20 pairs, 13.9 C to 36.2 C), she records both variables and wants a quantitative equation to predict wattage on hotter days. A scatter of residuals against air temperature shows random points around zero with roughly equal vertical spread. In the introduction, she cites a 2025 urban cooling paper by Wong, Lau, and Tam.",
    "topic": "concepts",
    "subtopic": "Regression null hypothesis and asymmetry",
    "lectureRef": "L6, Slides 30-38, 47",
    "difficulty": "apply",
    "question": "Why does the researcher fit a linear regression instead of Pearson's correlation, and what is the null hypothesis H0?",
    "options": [
      "Regression is symmetric and tests H0: intercept a = 0.",
      "Regression handles skewed residuals and tests H0: R^2 = 1.",
      "Correlation requires nominal X and tests H0: slope b = 1.",
      "Regression predicts Y from X and tests H0: slope b = 0."
    ],
    "answerIndex": 3,
    "explanation": "Linear regression is asymmetric, builds a predictive equation Y = a + bX, and tests H0: slope b = 0 (no linear relationship). Option A reverses symmetry and tests the intercept; Option B misstates residual assumptions and H0; Option C misclassifies Pearson's correlation."
  },
  {
    "id": 137,
    "type": "mc",
    "caseId": "case08",
    "caseTitle": "Air Temperature and Air-Conditioning Electricity Consumption",
    "caseStem": "An urban energy researcher investigates how daily outdoor air temperature (C, interval) affects daily air-conditioning electricity consumption (Watts, ratio) in a Kowloon residential block. Over 20 independent summer days (N = 20 pairs, 13.9 C to 36.2 C), she records both variables and wants a quantitative equation to predict wattage on hotter days. A scatter of residuals against air temperature shows random points around zero with roughly equal vertical spread. In the introduction, she cites a 2025 urban cooling paper by Wong, Lau, and Tam.",
    "topic": "inferential",
    "subtopic": "Reading SPSS Regression ANOVA table",
    "lectureRef": "L6, Slides 43-46",
    "difficulty": "apply",
    "question": "From the SPSS Regression ANOVA table below, how should the overall model F-test and sample size be reported?",
    "table": {
      "caption": "ANOVA (Dependent Variable: electricity; Predictor: airtemp)",
      "headers": ["Model 1", "Sum of Squares", "df", "Mean Square", "F", "Sig."],
      "rows": [
        ["Regression", "5562685.693", "1", "5562685.693", "489.641", ".000"],
        ["Residual", "204493.577", "18", "11360.754", "", ""],
        ["Total", "5767179.269", "19", "", "", ""]
      ]
    },
    "options": [
      "F1,19 = 489.64, P < 0.001, n = 20",
      "F1,18 = 489.64, P < 0.001, n = 20",
      "F1,18 = 489.64, P < 0.001, n = 19",
      "F1,18 = 489.64, P = 0.000, n = 18"
    ],
    "answerIndex": 1,
    "explanation": "Regression df1 = 1 and Residual df2 = 18 give F1,18 = 489.64, P < 0.001, while Total df = n - 1 = 19 confirms n = 20 days. Option A uses Total df (19) as df2; Option C confuses Total df with n; Option D writes literal P = 0.000 and confuses Residual df with n."
  },
  {
    "id": 138,
    "type": "mc",
    "caseId": "case08",
    "caseTitle": "Air Temperature and Air-Conditioning Electricity Consumption",
    "caseStem": "An urban energy researcher investigates how daily outdoor air temperature (C, interval) affects daily air-conditioning electricity consumption (Watts, ratio) in a Kowloon residential block. Over 20 independent summer days (N = 20 pairs, 13.9 C to 36.2 C), she records both variables and wants a quantitative equation to predict wattage on hotter days. A scatter of residuals against air temperature shows random points around zero with roughly equal vertical spread. In the introduction, she cites a 2025 urban cooling paper by Wong, Lau, and Tam.",
    "topic": "inferential",
    "subtopic": "Predicting Delta-Y and avoiding the Beta/Intercept traps",
    "lectureRef": "L6, Slides 39-48",
    "difficulty": "exam",
    "question": "From the SPSS Coefficients table below (R Square = .965), if air temperature increases by 2.0 C, how much is electricity consumption predicted to increase?",
    "table": {
      "caption": "Coefficients (Dependent Variable: electricity)",
      "headers": ["Model 1", "Unstandardized B", "Std. Error", "Beta", "t", "Sig."],
      "rows": [
        ["(Constant)", "1077.571", "133.901", "", "8.047", ".000"],
        ["airtemp", "98.551", "4.454", ".982", "22.128", ".000"]
      ]
    },
    "options": [
      "+197.1 W",
      "+98.6 W",
      "+295.7 W",
      "+147.8 W"
    ],
    "answerIndex": 0,
    "explanation": "Use Unstandardized B (slope = 98.551 W per 1 C), not Beta (.982) and without adding the intercept (1077.571): Delta-Y = 2.0 x 98.551 = +197.1 W. Option B gives the 1 C change; Option C multiplies by 3 C; Option D multiplies by 1.5 C."
  },
  {
    "id": 139,
    "type": "mc",
    "caseId": "case08",
    "caseTitle": "Air Temperature and Air-Conditioning Electricity Consumption",
    "caseStem": "An urban energy researcher investigates how daily outdoor air temperature (C, interval) affects daily air-conditioning electricity consumption (Watts, ratio) in a Kowloon residential block. Over 20 independent summer days (N = 20 pairs, 13.9 C to 36.2 C), she records both variables and wants a quantitative equation to predict wattage on hotter days. A scatter of residuals against air temperature shows random points around zero with roughly equal vertical spread. In the introduction, she cites a 2025 urban cooling paper by Wong, Lau, and Tam.",
    "topic": "inferential",
    "subtopic": "Unstandardized B vs Standardized Beta and residual check",
    "lectureRef": "L6, Slides 40-46",
    "difficulty": "exam",
    "question": "A classmate plugs Beta = 0.982 into the prediction equation Wattage = 1077.6 + 0.982 x AirTemp. Why is that equation wrong?",
    "options": [
      "Beta = 0.982 is the residual variance, not a coefficient.",
      "The constant 1077.6 must be omitted when Beta exceeds 0.90.",
      "Raw-unit slopes use Unstandardized B (98.55), not Beta.",
      "Beta = 0.982 is valid when air temperature is in Celsius."
    ],
    "answerIndex": 2,
    "explanation": "Predictions in original physical units (Watts per C) require Unstandardized B (98.551), whereas Standardized Beta (.982) is on a dimensionless SD scale (equal to Pearson's r in simple regression). Option A misidentifies Beta; Option B invents an intercept rule; Option D confuses raw units with standardized units."
  },
  {
    "id": 140,
    "type": "mc",
    "caseId": "case08",
    "caseTitle": "Air Temperature and Air-Conditioning Electricity Consumption",
    "caseStem": "An urban energy researcher investigates how daily outdoor air temperature (C, interval) affects daily air-conditioning electricity consumption (Watts, ratio) in a Kowloon residential block. Over 20 independent summer days (N = 20 pairs, 13.9 C to 36.2 C), she records both variables and wants a quantitative equation to predict wattage on hotter days. A scatter of residuals against air temperature shows random points around zero with roughly equal vertical spread. In the introduction, she cites a 2025 urban cooling paper by Wong, Lau, and Tam.",
    "topic": "citation",
    "subtopic": "Name-year in-text citation for 3 authors",
    "lectureRef": "L1, Slides 74-78",
    "difficulty": "apply",
    "question": "How should the researcher cite the 2025 paper by Wong, Lau, and Tam in parentheses at the end of a sentence under ENVM7015 name-year rules?",
    "options": [
      "(Wong, Lau & Tam 2025)",
      "(Wong et al. 2025)",
      "(Wong et al., 2025)",
      "(Wong & Tam 2025)"
    ],
    "answerIndex": 1,
    "explanation": "Under ENVM7015 name-year rules, three or more authors are cited with the first surname plus 'et al.' and the year with no comma: (Wong et al. 2025). Option A lists all three names (used for 2 authors); Option C adds an APA comma; Option D drops the middle author."
  },

  // =========================================================================
  // CASE 09: Sustainable Seafood Choice vs Education Level (IDs 141-145)
  // =========================================================================
  {
    "id": 141,
    "type": "mc",
    "caseId": "case09",
    "caseTitle": "Sustainable Seafood Choice and Diner Education Level",
    "caseStem": "A marine conservation group examines whether diners' choice of eco-labeled vs conventional seafood (nominal binary) is associated with education level (Secondary, Bachelor, Postgraduate; ordinal) at a Central restaurant. Surveyors interviewed 120 diners (N = 120) during weekday lunch hours (12:00-14:00) over two weeks, recording 60 eco-labeled choices and 60 conventional choices overall. The group wants to test association without predicting one variable from the other, and wonders whether adding a small 'Primary only' category (n = 6) would cause assumption issues.",
    "topic": "concepts",
    "subtopic": "Choosing Chi-squared test for categorical association",
    "lectureRef": "L5, Slides 106-112; L6, Slide 4",
    "difficulty": "apply",
    "question": "Following the ENVM7015 decision tree, why is a Chi-squared contingency test selected for these two variables?",
    "options": [
      "It tests categorical association without prediction.",
      "It compares mean seafood prices across three education strata.",
      "It predicts education level from binary eco-labeled choice.",
      "It checks normality of ranked dining choices across groups."
    ],
    "answerIndex": 0,
    "explanation": "On the decision tree, testing association (without predicting Y from X) between nominal/ordinal variables routes directly to the Chi-squared contingency test. Option B describes ANOVA; Option C describes regression/GzLM; Option D describes Shapiro-Wilk."
  },
  {
    "id": 142,
    "type": "mc",
    "caseId": "case09",
    "caseTitle": "Sustainable Seafood Choice and Diner Education Level",
    "caseStem": "A marine conservation group examines whether diners' choice of eco-labeled vs conventional seafood (nominal binary) is associated with education level (Secondary, Bachelor, Postgraduate; ordinal) at a Central restaurant. Surveyors interviewed 120 diners (N = 120) during weekday lunch hours (12:00-14:00) over two weeks, recording 60 eco-labeled choices and 60 conventional choices overall. The group wants to test association without predicting one variable from the other, and wonders whether adding a small 'Primary only' category (n = 6) would cause assumption issues.",
    "topic": "descriptive",
    "subtopic": "Computing expected cell frequency under H0",
    "lectureRef": "L5, Slides 110-116",
    "difficulty": "exam",
    "question": "Using the 3 x 2 contingency table below (N = 120), what is the expected frequency for Postgraduate diners choosing Eco-labeled seafood under H0?",
    "table": {
      "caption": "Observed Diner Choices by Education Level (N = 120)",
      "headers": ["Education", "Eco-labeled", "Conventional", "Row Total"],
      "rows": [
        ["Secondary", "12", "28", "40"],
        ["Bachelor", "26", "24", "50"],
        ["Postgraduate", "22", "8", "30"],
        ["Column Total", "60", "60", "120"]
      ]
    },
    "options": [
      "22.0 diners",
      "20.0 diners",
      "10.0 diners",
      "15.0 diners"
    ],
    "answerIndex": 3,
    "explanation": "Expected count E = (Row Total x Column Total) / Grand Total = (30 x 60) / 120 = 15.0 diners. Option A is the observed count (22); Option B is the expected count for Secondary (40 x 60 / 120); Option C divides 30 by 3 education groups."
  },
  {
    "id": 143,
    "type": "mc",
    "caseId": "case09",
    "caseTitle": "Sustainable Seafood Choice and Diner Education Level",
    "caseStem": "A marine conservation group examines whether diners' choice of eco-labeled vs conventional seafood (nominal binary) is associated with education level (Secondary, Bachelor, Postgraduate; ordinal) at a Central restaurant. Surveyors interviewed 120 diners (N = 120) during weekday lunch hours (12:00-14:00) over two weeks, recording 60 eco-labeled choices and 60 conventional choices overall. The group wants to test association without predicting one variable from the other, and wonders whether adding a small 'Primary only' category (n = 6) would cause assumption issues.",
    "topic": "inferential",
    "subtopic": "Interpreting SPSS Chi-Square Tests output and df",
    "lectureRef": "L5, Slides 114-119",
    "difficulty": "exam",
    "question": "From the SPSS Chi-Square Tests output below, what are the degrees of freedom check and the statistical conclusion?",
    "table": {
      "caption": "Chi-Square Tests (0 cells [0.0%] have expected count < 5; minimum expected count is 15.00)",
      "headers": ["Test", "Value", "df", "Asymp. Sig. (2-sided)"],
      "rows": [
        ["Pearson Chi-Square", "13.387", "2", ".001"],
        ["N of Valid Cases", "120", "", ""]
      ]
    },
    "options": [
      "df = 2 is wrong for 3 x 2; re-run with df = 6.",
      "Minimum expected 15.0 violates the cutoff of 20.",
      "df = 2; choice associates with education (P = 0.001).",
      "Pearson Chi-Square = 13.39 proves education causes eco-buying."
    ],
    "answerIndex": 2,
    "explanation": "For r = 3 rows and c = 2 columns, df = (3 - 1)(2 - 1) = 2, all expected counts exceed 5 (min 15.0), and P = .001 (<= 0.05) confirms a significant association. Option A miscomputes df as r x c; Option B invents a cutoff of 20; Option D overclaims causation."
  },
  {
    "id": 144,
    "type": "mc",
    "caseId": "case09",
    "caseTitle": "Sustainable Seafood Choice and Diner Education Level",
    "caseStem": "A marine conservation group examines whether diners' choice of eco-labeled vs conventional seafood (nominal binary) is associated with education level (Secondary, Bachelor, Postgraduate; ordinal) at a Central restaurant. Surveyors interviewed 120 diners (N = 120) during weekday lunch hours (12:00-14:00) over two weeks, recording 60 eco-labeled choices and 60 conventional choices overall. The group wants to test association without predicting one variable from the other, and wonders whether adding a small 'Primary only' category (n = 6) would cause assumption issues.",
    "topic": "sampling",
    "subtopic": "Time-window bias and stratified sampling remedy",
    "lectureRef": "L3, Slides 76-82; L9, Slide 28",
    "difficulty": "apply",
    "question": "Interviewing diners exclusively during Central weekday lunches (12:00-14:00) biases the sample toward office workers. Which sampling fix best addresses this?",
    "options": [
      "Double the sample size during weekday 12:00-14:00 lunches.",
      "Stratify random draws across lunch, dinner, and weekends.",
      "Ask cooperative diners to refer their office colleagues.",
      "Post an optional QR code on the restaurant's lunch menu."
    ],
    "answerIndex": 1,
    "explanation": "Stratified random sampling across distinct meal periods and days (just like Lecture 9's Methods A) ensures non-office and weekend diners are represented. Option A repeats the same window bias; Option C is snowball sampling; Option D adds voluntary response bias."
  },
  {
    "id": 145,
    "type": "mc",
    "caseId": "case09",
    "caseTitle": "Sustainable Seafood Choice and Diner Education Level",
    "caseStem": "A marine conservation group examines whether diners' choice of eco-labeled vs conventional seafood (nominal binary) is associated with education level (Secondary, Bachelor, Postgraduate; ordinal) at a Central restaurant. Surveyors interviewed 120 diners (N = 120) during weekday lunch hours (12:00-14:00) over two weeks, recording 60 eco-labeled choices and 60 conventional choices overall. The group wants to test association without predicting one variable from the other, and wonders whether adding a small 'Primary only' category (n = 6) would cause assumption issues.",
    "topic": "inferential",
    "subtopic": "Expected count < 5 assumption violation",
    "lectureRef": "L5, Slide 109",
    "difficulty": "exam",
    "question": "If the group adds a fourth row 'Primary only' (row total = 6) while keeping the 50/50 column split, what assumption issue arises?",
    "options": [
      "Expected counts in that row equal 3.0, below the 5 rule.",
      "Adding a fourth row forces df to drop from 2 to 1.",
      "The categories cease to be mutually exclusive across rows.",
      "Chi-squared tests fail whenever total N exceeds 120."
    ],
    "answerIndex": 0,
    "explanation": "With a 50/50 split and row total = 6, both cells in the 'Primary only' row have expected count 6 x 0.5 = 3.0, violating the Chi-squared requirement that expected frequencies be >= 5. Option B is wrong (df increases to 3); Option C misstates mutual exclusivity; Option D invents an N limit."
  },

  // =========================================================================
  // CASE 10: Country Park Visitor Impact Across Four Trails (IDs 146-150)
  // =========================================================================
  {
    "id": 146,
    "type": "mc",
    "caseId": "case10",
    "caseTitle": "Country Park Soil Compaction Across Four Hiking Trails",
    "caseStem": "A country park manager compares trail-surface soil compaction (kPa, continuous ratio) across four hiking trails (Trails A, B, C, and D) of differing visitor volume. She plans 12 randomly placed soil plots per trail (target N = 48), but 2 plots on Trail D land on exposed granite bedrock and cannot be measured, leaving N = 46 valid plots. Shapiro-Wilk normality (all Sig. > 0.15) and Levene's test (Sig. = 0.412) both pass, so she runs a one-way ANOVA with Tukey HSD post-hoc comparisons in SPSS.",
    "topic": "sampling",
    "subtopic": "Effect of dropped field plots on ANOVA df",
    "lectureRef": "L5, Slides 86-91",
    "difficulty": "apply",
    "question": "After excluding the 2 bedrock plots on Trail D, what are the between-groups (df1) and within-groups (df2) degrees of freedom for the one-way ANOVA?",
    "options": [
      "df1 = 3, df2 = 44",
      "df1 = 4, df2 = 42",
      "df1 = 3, df2 = 42",
      "df1 = 3, df2 = 45"
    ],
    "answerIndex": 2,
    "explanation": "With k = 4 trails and N = 46 usable plots, df1 = k - 1 = 3 and df2 = N - k = 46 - 4 = 42. Option A uses target N = 48 (48 - 4 = 44); Option B uses k instead of k - 1; Option D uses Total df (N - 1 = 45) as df2."
  },
  {
    "id": 147,
    "type": "mc",
    "caseId": "case10",
    "caseTitle": "Country Park Soil Compaction Across Four Hiking Trails",
    "caseStem": "A country park manager compares trail-surface soil compaction (kPa, continuous ratio) across four hiking trails (Trails A, B, C, and D) of differing visitor volume. She plans 12 randomly placed soil plots per trail (target N = 48), but 2 plots on Trail D land on exposed granite bedrock and cannot be measured, leaving N = 46 valid plots. Shapiro-Wilk normality (all Sig. > 0.15) and Levene's test (Sig. = 0.412) both pass, so she runs a one-way ANOVA with Tukey HSD post-hoc comparisons in SPSS.",
    "topic": "inferential",
    "subtopic": "Computing MS and F from SPSS ANOVA table",
    "lectureRef": "L5, Slides 86-91",
    "difficulty": "exam",
    "question": "In the incomplete SPSS ANOVA table below, what are the missing Within Groups Mean Square and F-statistic?",
    "table": {
      "caption": "Incomplete ANOVA Table (Soil Compaction, kPa)",
      "headers": ["Source", "Sum of Squares", "df", "Mean Square", "F", "Sig."],
      "rows": [
        ["Between Groups", "270.0", "3", "90.0", "?", ".008"],
        ["Within Groups", "840.0", "42", "?", "", ""],
        ["Total", "1110.0", "45", "", "", ""]
      ]
    },
    "options": [
      "MS_within = 20.0, F = 3.11",
      "MS_within = 19.1, F = 4.71",
      "MS_within = 28.0, F = 3.21",
      "MS_within = 20.0, F = 4.50"
    ],
    "answerIndex": 3,
    "explanation": "MS_within = SS_within / df2 = 840.0 / 42 = 20.0, and F = MS_between / MS_within = 90.0 / 20.0 = 4.50. Option A miscomputes F as SS_within / SS_between; Option B divides by 44 instead of 42; Option C divides 840 by 30."
  },
  {
    "id": 148,
    "type": "mc",
    "caseId": "case10",
    "caseTitle": "Country Park Soil Compaction Across Four Hiking Trails",
    "caseStem": "A country park manager compares trail-surface soil compaction (kPa, continuous ratio) across four hiking trails (Trails A, B, C, and D) of differing visitor volume. She plans 12 randomly placed soil plots per trail (target N = 48), but 2 plots on Trail D land on exposed granite bedrock and cannot be measured, leaving N = 46 valid plots. Shapiro-Wilk normality (all Sig. > 0.15) and Levene's test (Sig. = 0.412) both pass, so she runs a one-way ANOVA with Tukey HSD post-hoc comparisons in SPSS.",
    "topic": "inferential",
    "subtopic": "Reading SPSS Tukey HSD Homogeneous Subsets",
    "lectureRef": "L5, Slides 92-100",
    "difficulty": "exam",
    "question": "Based on the SPSS Tukey HSD Homogeneous Subsets table below (alpha = 0.05), which conclusion is accurate?",
    "table": {
      "caption": "Tukey HSD Homogeneous Subsets (Mean Soil Compaction, kPa)",
      "headers": ["Trail", "N", "Subset 1", "Subset 2"],
      "rows": [
        ["Trail A", "12", "22.10", ""],
        ["Trail B", "12", "24.50", ""],
        ["Trail C", "12", "", "34.80"],
        ["Trail D", "10", "", "36.20"],
        ["Sig.", "", ".680", ".810"]
      ]
    },
    "options": [
      "Trails A and B differ significantly from each other (Sig. = .680).",
      "Trails C and D exceed A and B; within each pair means match.",
      "No trails differ because both subset Sig. values exceed 0.05.",
      "Trail D exceeds Trail C significantly because N = 10 is smaller."
    ],
    "answerIndex": 1,
    "explanation": "Trails sharing a homogeneous subset column do not differ significantly (A vs B: Sig. = .680; C vs D: Sig. = .810), whereas trails in separate non-overlapping subsets differ significantly (C and D both exceed A and B). Option A reverses subset meaning; Option C misreads subset Sig. as omnibus ANOVA; Option D invents an N = 10 rule."
  },
  {
    "id": 149,
    "type": "mc",
    "caseId": "case10",
    "caseTitle": "Country Park Soil Compaction Across Four Hiking Trails",
    "caseStem": "A country park manager compares trail-surface soil compaction (kPa, continuous ratio) across four hiking trails (Trails A, B, C, and D) of differing visitor volume. She plans 12 randomly placed soil plots per trail (target N = 48), but 2 plots on Trail D land on exposed granite bedrock and cannot be measured, leaving N = 46 valid plots. Shapiro-Wilk normality (all Sig. > 0.15) and Levene's test (Sig. = 0.412) both pass, so she runs a one-way ANOVA with Tukey HSD post-hoc comparisons in SPSS.",
    "topic": "concepts",
    "subtopic": "Family-wise Type I error rate across 6 pairwise t-tests",
    "lectureRef": "L5, Slides 81-88",
    "difficulty": "apply",
    "question": "Why did the manager run one-way ANOVA instead of 6 separate independent t-tests across all pairs of the 4 trails?",
    "options": [
      "Six t-tests inflate Type I error to 26.5% at alpha = 0.05.",
      "Independent t-tests fail when group sizes are unequal (12 vs 10).",
      "Six t-tests require 48 plots and fail when N drops to 46.",
      "One-way ANOVA does not require homogeneity of variance."
    ],
    "answerIndex": 0,
    "explanation": "Running m = 6 pairwise t-tests at alpha = 0.05 inflates family-wise Type I error to 1 - (1 - 0.05)^6 = 0.265 (26.5%). Option B is false (t-tests handle unequal n); Option C is false; Option D is false (ANOVA requires equal variance)."
  },
  {
    "id": 150,
    "type": "mc",
    "caseId": "case10",
    "caseTitle": "Country Park Soil Compaction Across Four Hiking Trails",
    "caseStem": "A country park manager compares trail-surface soil compaction (kPa, continuous ratio) across four hiking trails (Trails A, B, C, and D) of differing visitor volume. She plans 12 randomly placed soil plots per trail (target N = 48), but 2 plots on Trail D land on exposed granite bedrock and cannot be measured, leaving N = 46 valid plots. Shapiro-Wilk normality (all Sig. > 0.15) and Levene's test (Sig. = 0.412) both pass, so she runs a one-way ANOVA with Tukey HSD post-hoc comparisons in SPSS.",
    "topic": "descriptive",
    "subtopic": "Effect of single data correction on group mean",
    "lectureRef": "L4, Slides 24-27",
    "difficulty": "exam",
    "question": "Before running ANOVA, the manager discovers one of Trail A's 12 plots was typed 6.0 kPa too low (current Trail A mean = 22.10 kPa). What is Trail A's corrected mean?",
    "options": [
      "28.10 kPa",
      "22.65 kPa",
      "23.60 kPa",
      "22.60 kPa"
    ],
    "answerIndex": 3,
    "explanation": "Adding +6.0 kPa to 1 of 12 observations increases the sample mean by 6.0 / 12 = +0.50 kPa, giving 22.10 + 0.50 = 22.60 kPa. Option A adds 6.0 directly to the mean; Option B divides by 11 (n - 1); Option C divides by 4 trails instead of 12 plots."
  }
];
