export const INFERENTIAL_PART2_QUESTIONS = [
  {
    "id": 84,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Correlation vs Linear Regression symmetry",
    "lectureRef": "L6, Slide 47; L12, Slides 46-55",
    "difficulty": "recall",
    "question": "How does Pearson's correlation differ fundamentally from simple linear regression when analyzing two continuous environmental variables?",
    "options": [
      "Correlation is asymmetric for prediction; regression is symmetric.",
      "Correlation is symmetric; regression predicts Y from X.",
      "Correlation tests curved trends; regression tests straight lines.",
      "Correlation requires nominal data; regression requires ratio data."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 6 (Slide 47) emphasizes that correlation is symmetric (correlating X with Y equals Y with X) and makes no quantitative prediction, whereas regression is asymmetric (designates Y as response and X as predictor a priori) to predict Y from X. Both test linear relationships on interval/ratio data."
  },
  {
    "id": 85,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "GzLM distribution and link function pairing",
    "lectureRef": "L6, Slides 62-66; L12, Slide 81",
    "difficulty": "recall",
    "question": "In a Generalized Linear Model (GzLM), which pairing of response variable type, probability distribution, and canonical link function is INCORRECT?",
    "options": [
      "Counts (integers) -> Poisson -> Log link",
      "Yes/No binary (0 or 1) -> Binomial -> Logit link",
      "Proportions (0 to 1) -> Beta -> Logit link",
      "Positive real (> 0) -> Gamma -> Log link"
    ],
    "answerIndex": 3,
    "explanation": "In Lecture 6 (Slide 66) and Lecture 12 (Slide 81), the canonical link function for the Gamma distribution (positive real numbers) is Negative inverse, not Log. Count/Poisson/Log, Yes-No/Binomial/Logit, and Proportion/Beta/Logit are all correct pairings."
  },
  {
    "id": 86,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Pearson's Correlation Matrix",
    "lectureRef": "L6, Slides 14-19",
    "difficulty": "apply",
    "question": "Based on the SPSS Correlations matrix for 20 mangrove trees below, what is the expected value of r under H0, and how should the finding be reported?",
    "table": {
      "caption": "Correlations (Mangrove Leaf Size vs Tree Height)",
      "headers": ["Variable", "Statistic", "leave_size", "tree_height"],
      "rows": [
        ["leave_size", "Pearson Correlation", "1", ".922**"],
        ["leave_size", "Sig. (2-tailed)", "", ".000"],
        ["leave_size", "N", "20", "20"]
      ]
    },
    "options": [
      "Expected r = 0; positive link (r = 0.92, P < 0.001).",
      "Expected r = 1; positive link (r = 0.92, P < 0.001, n = 20).",
      "Expected r = 0; positive link (r = 0.92, P = 0.000, n = 40).",
      "Expected r = 0; each 1 m height adds 0.92 cm2 leaf area."
    ],
    "answerIndex": 0,
    "explanation": "Under H0 (no linear association), expected r = 0. The SPSS output gives r = 0.922, Sig. = .000 (reported as P < 0.001, not P = 0.000), and n = 20 pairs. Option B uses expected r = 1; Option C doubles n to 40; Option D confuses correlation r with a regression slope."
  },
  {
    "id": 87,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Spearman's correlation for non-linear monotonic data",
    "lectureRef": "L6, Slides 8-29",
    "difficulty": "apply",
    "question": "A scatterplot of fishermen's annual revenue against daily fish landings rises steadily at low landings and curves flat at high landings. You want to test association without predicting revenue. Which method fits?",
    "options": [
      "Pearson's r on raw values, since both scales are ratio.",
      "Linear regression, since revenue depends on fish landings.",
      "Spearman's rho on the ranked values of both variables.",
      "Chi-squared test, after binning landings into two groups."
    ],
    "answerIndex": 2,
    "explanation": "Because the trend is monotonic yet curved (non-linear), it violates Pearson's linearity assumption. Without a prediction goal, the decision tree directs you to Spearman's rank correlation (rs), which ranks each variable separately and correlates the ranks. Linear regression also assumes linearity; binning wastes continuous information."
  },
  {
    "id": 88,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Spearman's rho limitations",
    "lectureRef": "L6, Slides 27-29, 47",
    "difficulty": "apply",
    "question": "An SPSS Nonparametric Correlations table returns Spearman's rho = 0.772 (Sig. = .000, N = 30) between fish landing (kg/day) and annual revenue (k HKD). What can you conclude from this table alone?",
    "options": [
      "Each extra 1 kg/day landing adds 0.772k HKD in revenue.",
      "Revenue and landings show a significant positive rank trend.",
      "Landings explain 77.2% of the variance in fishermen revenue.",
      "Revenue causes higher daily fish landings across the 30 boats."
    ],
    "answerIndex": 1,
    "explanation": "Spearman's rho = 0.772 (P < 0.001) confirms a significant positive monotonic (rank) association between the two variables. It is not a slope (Option A), not R^2 (Option C), and does not establish reverse causation (Option D)."
  },
  {
    "id": 89,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Regression Model Summary & Adjusted R-squared",
    "lectureRef": "L6, Slides 39-42",
    "difficulty": "apply",
    "question": "A linear regression of coral cover (%) on water clarity (m) produces the SPSS Model Summary below. How should R Square and Adjusted R Square be interpreted?",
    "table": {
      "caption": "Model Summary (Predictors: Constant, Water_Clarity_m)",
      "headers": ["Model", "R", "R Square", "Adjusted R Square", "Std. Error of Estimate"],
      "rows": [
        ["1", ".885", ".784", ".773", "4.120"]
      ]
    },
    "options": [
      "Clarity explains 88.5% of coral cover; Adjusted R2 is error.",
      "The regression slope is 0.784% coral per meter of clarity.",
      "R Square of 0.784 means 78.4% of reefs have live coral.",
      "Model explains 78.4%; Adjusted R2 penalizes predictors."
    ],
    "answerIndex": 3,
    "explanation": "R Square (coefficient of determination = 0.784) is the proportion of variation in Y explained by the linear model (78.4%), and Adjusted R Square (0.773) adjusts downward for the number of predictors in the model. Option A confuses R with R^2; Option B mistakes R^2 for slope; Option C misreads R^2 as a proportion of sites."
  },
  {
    "id": 90,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Regression Coefficients prediction (change vs value)",
    "lectureRef": "L6, Slides 39-48",
    "difficulty": "apply",
    "question": "Using the SPSS Coefficients table below for 22 coral reefs, if water clarity increases by 3 m, how much is coral cover predicted to change?",
    "table": {
      "caption": "Coefficients (Dependent Variable: Coral_Cover_Pct)",
      "headers": ["Model 1", "Unstandardized B", "Std. Error", "Beta", "t", "Sig."],
      "rows": [
        ["(Constant)", "12.400", "3.120", "", "3.974", ".001"],
        ["Water_Clarity_m", "4.850", "0.570", ".885", "8.509", ".000"]
      ]
    },
    "options": [
      "+14.55% coral cover",
      "+26.95% coral cover",
      "+19.40% coral cover",
      "+9.70% coral cover"
    ],
    "answerIndex": 0,
    "explanation": "The unstandardized slope B = 4.850 is the change in Y per 1 m increase in X. A 3 m increase predicts a change of 3 x 4.850 = +14.55%. Distractor +26.95% wrongly adds the intercept 12.400 (which gives predicted cover AT 3 m, not the change); +19.40% multiplies by 4; +9.70% multiplies by 2."
  },
  {
    "id": 91,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Regression ANOVA table reading",
    "lectureRef": "L6, Slides 43-46",
    "difficulty": "apply",
    "question": "A simple linear regression models air-conditioning wattage from air temperature (SPSS ANOVA table below). What was the sample size n, and how is the F-statistic reported?",
    "table": {
      "caption": "ANOVA (Dependent Variable: Wattage; Predictor: Air_Temp)",
      "headers": ["Model 1", "Sum of Squares", "df", "Mean Square", "F", "Sig."],
      "rows": [
        ["Regression", "5562685.7", "1", "5562685.7", "489.64", ".000"],
        ["Residual", "204493.6", "18", "11360.8", "", ""],
        ["Total", "5767179.3", "19", "", "", ""]
      ]
    },
    "options": [
      "n = 19; F1,18 = 489.64, P < 0.001",
      "n = 20; F1,19 = 489.64, P < 0.001",
      "n = 20; F1,18 = 489.64, P < 0.001",
      "n = 18; F1,18 = 489.64, P < 0.001"
    ],
    "answerIndex": 2,
    "explanation": "Total df = n - 1 = 19, so n = 20 pairs. The F-statistic uses Regression df1 = 1 and Residual df2 = 18: F1,18 = 489.64, P < 0.001. Distractor n = 19 confuses Total df with n; F1,19 uses Total df instead of Residual df; n = 18 confuses Residual df with n."
  },
  {
    "id": 92,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Checking regression assumptions via residuals",
    "lectureRef": "L6, Slide 45; L12, Slides 66-71",
    "difficulty": "apply",
    "question": "In simple linear regression with a continuous predictor X where every X value is unique, how do you check normality and homogeneity of variance?",
    "options": [
      "Run Shapiro-Wilk normality tests at each unique value of X.",
      "Inspect residuals for normality and equal spread across X.",
      "Run Levene's test on the raw predictor X split at its median.",
      "Check whether R Square exceeds 0.50 in the Model Summary."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 12 (Slides 66-71) explains that with continuous X (where n = 1 at each X), you cannot test raw slices of Y; instead, you check normality on the model residuals (observed minus predicted) and inspect the residual plot for no trend and roughly equal vertical spread."
  },
  {
    "id": 93,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Asymmetry of linear regression",
    "lectureRef": "L6, Slide 47",
    "difficulty": "apply",
    "question": "True or False: Regressing air temperature (Y) against electricity consumption (X) yields the same slope and intercept as regressing electricity consumption (Y) against air temperature (X).",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Linear regression is asymmetric: swapping the dependent variable Y and independent variable X changes the regression equation (slope and intercept), unlike Pearson's correlation."
  },
  {
    "id": 94,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Purpose of GzLM link functions",
    "lectureRef": "L6, Slides 62-67",
    "difficulty": "apply",
    "question": "True or False: In a Generalized Linear Model (GzLM), the link function maps the constrained mean of response variable Y onto the continuous real number line from negative infinity to positive infinity.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. Lecture 6 (Slides 63-67) shows that constrained response means (counts >= 0, proportions in [0,1], binary 0/1, positive reals > 0) are mapped onto (-inf, +inf) via link functions so a linear predictor g(Y) = a + bX can be estimated."
  },
  {
    "id": 95,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Poisson GzLM intercept-only output",
    "lectureRef": "L6, Slides 72-82",
    "difficulty": "exam",
    "question": "Thirty households (mean = 5.6 recycled appliances) are tested against H0: mean = 3 using a Poisson GzLM (log link, offset = ln(3) = 1.0986). What does B = 0.630 represent in the SPSS table below?",
    "table": {
      "caption": "Parameter Estimates (Poisson GzLM, Log Link, Offset = 1.0986)",
      "headers": ["Parameter", "B", "Std. Error", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["(Intercept)", ".630", ".0769", "67.098", "1", ".000"]
      ]
    },
    "options": [
      "Sample mean minus 3; mean is significantly below target.",
      "Estimated mean appliances per home; far below 3 (P < 0.001).",
      "Ratio 5.6 / 3; mean does not differ from 3 because df = 1.",
      "ln(5.6) - ln(3); mean exceeds 3 (Wald = 67.1, P < 0.001)."
    ],
    "answerIndex": 3,
    "explanation": "With a log link and offset = ln(3), the intercept B equals ln(5.6) - ln(3) = 1.7287 - 1.0986 = 0.630 (> 0). Combined with Wald Chi-Square = 67.10 (df = 1, P < 0.001), the mean number of recycled appliances is significantly greater than 3."
  },
  {
    "id": 96,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Binomial GzLM comparing groups",
    "lectureRef": "L6, Slides 84-89",
    "difficulty": "exam",
    "question": "A Binomial GzLM (logit link) tests whether agreement that recycling helps (Yes/No) differs across three districts (HK, Kowloon, NT). Which SPSS value tests the overall null hypothesis across all three districts?",
    "table": {
      "caption": "Tests of Model Effects (Type III) & Selected Parameter Estimates",
      "headers": ["Table / Source", "B", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["Model Effects: (Intercept)", "-", ".667", "1", ".414"],
        ["Model Effects: District", "-", "3.231", "2", ".199"],
        ["Parameter: [District=HK]", "-1.792", "3.082", "1", ".079"],
        ["Parameter: [District=Kowloon]", "-0.405", ".201", "1", ".654"]
      ]
    },
    "options": [
      "Model Effects District row (Wald = 3.231, df = 2, P = 0.199).",
      "Parameter [District=HK] row (Wald = 3.082, df = 1, P = 0.079).",
      "Model Effects (Intercept) row (Wald = 0.667, df = 1, P = 0.414).",
      "Parameter [District=Kowloon] row (Wald = 0.201, df = 1, P = 0.654)."
    ],
    "answerIndex": 0,
    "explanation": "For comparing multiple groups in GzLM, Lecture 6 (Slide 88) directs you to the factor row ('District') in the Tests of Model Effects (Type III) table: Wald chi-square = 3.231, df = 2, P = 0.199 (> 0.05), showing no significant overall difference among districts. Individual parameter rows compare only one district against the reference level (NT)."
  },
  {
    "id": 97,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Binomial logistic GzLM Exp(B) odds ratio",
    "lectureRef": "L6, Slides 66-67, 84-89",
    "difficulty": "exam",
    "question": "A Binomial logistic GzLM models mangrove sapling survival (1 = alive, 0 = dead) as a function of soil moisture (%). From the SPSS row below, how is Exp(B) = 1.50 interpreted?",
    "table": {
      "caption": "Parameter Estimates (Binomial GzLM, Logit Link; Outcome: Sapling Survival)",
      "headers": ["Parameter", "B", "Std. Error", "Wald Chi-Square", "df", "Sig.", "Exp(B)"],
      "rows": [
        ["Soil_Moisture_Pct", "0.405", "0.120", "11.39", "1", ".001", "1.50"]
      ]
    },
    "options": [
      "Each 1% moisture rise adds 1.50 surviving saplings (P = 0.001).",
      "Each 1% moisture rise multiplies survival odds by 1.50 (P = 0.001).",
      "Each 1% moisture rise raises survival probability by 150% (P = 0.001).",
      "Each 1% moisture rise lowers survival odds by 0.405 (P = 0.001)."
    ],
    "answerIndex": 1,
    "explanation": "In a logit-link Binomial GzLM, B = +0.405 is on the log-odds scale, so Exp(B) = e^0.405 = 1.50 is the odds ratio: each 1% increase in soil moisture multiplies the odds of survival by 1.50 (a 50% increase in odds, P = 0.001). It is neither raw sapling count nor a +150% jump in probability."
  },
  {
    "id": 98,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "SPSS Ordinal Regression Parameter Estimates",
    "lectureRef": "L6, Slides 91-100; L12, Slides 84-85",
    "difficulty": "exam",
    "question": "An ordinal regression (logit link) tests whether income affects support (1 to 5 scale) for conservation. With Test of Parallel Lines Sig. = 0.312 and the table below, which conclusion is valid?",
    "table": {
      "caption": "Parameter Estimates (Ordinal Regression, Logit Link; Parallel Lines Sig. = 0.312)",
      "headers": ["Section", "Parameter", "Estimate", "Std. Error", "Wald", "df", "Sig."],
      "rows": [
        ["Threshold", "[support = 1.00]", "20.470", "10.212", "4.018", "1", ".045"],
        ["Threshold", "[support = 2.00]", "21.144", "10.324", "4.194", "1", ".041"],
        ["Location", "Income", ".001", ".001", "4.481", "1", ".034"]
      ]
    },
    "options": [
      "Parallel lines failed (0.312 > 0.05), so the model is invalid.",
      "Read Threshold [support = 1.00] (P = 0.045) to test income.",
      "Parallel lines met; income raises support (P = 0.034).",
      "Income has no effect because Estimate = 0.001 is near zero."
    ],
    "answerIndex": 2,
    "explanation": "The Test of Parallel Lines tests H0: equal slopes across categories, so Sig. = 0.312 (> 0.05) satisfies the assumption. The predictor effect is read in the Location row: Income has a positive Estimate (+0.001, per HKD) and Wald = 4.481, df = 1, P = 0.034 <= 0.05, showing higher income significantly increases support."
  },
  {
    "id": 99,
    "type": "mc",
    "topic": "inferential",
    "subtopic": "Ordinal Regression parallel lines violation",
    "lectureRef": "L12, Slides 84-85",
    "difficulty": "exam",
    "question": "A student runs an ordinal regression on 1-to-5 park satisfaction ratings. SPSS prints Location Sig. = 0.018 and Test of Parallel Lines Sig. = 0.002. The student reports a significant linear effect. What is the error?",
    "table": {
      "caption": "Test of Parallel Lines (Ordinal Regression Assumption Check)",
      "headers": ["Model", "-2 Log Likelihood", "Chi-Square", "df", "Sig."],
      "rows": [
        ["Null Hypothesis", "142.60", "", "", ""],
        ["General", "127.78", "14.82", "3", ".002"]
      ]
    },
    "options": [
      "Location Sig. = 0.018 is too large to reject H0 at 0.05.",
      "Ordinal regression requires df = 1 in Test of Parallel Lines.",
      "The -2 Log Likelihood should increase under the General model.",
      "Parallel lines failed (P = 0.002), violating equal slopes."
    ],
    "answerIndex": 3,
    "explanation": "Test of Parallel Lines evaluates H0: slopes are equal across all ordinal thresholds. Because Sig. = 0.002 <= 0.05, H0 is rejected and the proportional-odds (parallel lines) assumption is violated, so the standard ordinal regression output cannot be relied upon."
  },
  {
    "id": 100,
    "type": "tf",
    "topic": "inferential",
    "subtopic": "Funnel-shaped residual plot diagnosis",
    "lectureRef": "L6, Slide 45; L12, Slides 66-71",
    "difficulty": "exam",
    "question": "True or False: In simple linear regression, a funnel-shaped residual plot where residuals fan out wider at higher values of X confirms that homogeneity of variance is satisfied.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. A well-fitting linear model shows residuals with no trend and roughly equal vertical spread across X. A funnel shape indicates heteroscedasticity (variance changing with X), violating homogeneity of variance."
  }
];
