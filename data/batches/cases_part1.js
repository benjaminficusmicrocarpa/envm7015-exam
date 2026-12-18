export const CASES_PART1_QUESTIONS = [
  // =========================================================================
  // CASE 01: Household Waste Audit Across Three Districts (IDs 101-105)
  // =========================================================================
  {
    "id": 101,
    "type": "mc",
    "caseId": "case01",
    "caseTitle": "Household Waste Audit Across Three Hong Kong Districts",
    "caseStem": "An environmental NGO investigates whether weekly domestic solid waste (kg/household, continuous ratio data) differs across three districts: Hong Kong Island (D1), Kowloon (D2), and New Territories (D3). Using the government housing address registry, the team randomly selects 10 independent households in each district (N = 30) and weighs each household's waste over one standard week. A junior assistant suggests instead weighing one cooperative household in each district for 10 consecutive weeks to save travel time. In the report Discussion, the team plans to reference a 2024 Chinese-language EPD municipal waste report alongside their SPSS outputs.",
    "topic": "sampling",
    "subtopic": "Stratified sampling vs pseudoreplication",
    "lectureRef": "L3, Slides 76-79; L5, Slide 20",
    "difficulty": "apply",
    "question": "What is the main methodological flaw in the assistant's proposal to weigh one household per district for 10 consecutive weeks?",
    "options": [
      "It turns a ratio waste variable into an ordinal category.",
      "It causes pseudoreplication of one sampling unit.",
      "It lowers total weekly weighings from 30 down to 10.",
      "It removes the need for a complete address registry."
    ],
    "answerIndex": 1,
    "explanation": "Weighing the same household 10 times produces 10 non-independent measurements of 1 experimental unit (pseudoreplication), violating the independence assumption of ANOVA. Option A is wrong because weight in kg stays ratio; Option C is wrong because 3 x 10 still equals 30 weighings; Option D is wrong because probability sampling still requires a frame."
  },
  {
    "id": 102,
    "type": "mc",
    "caseId": "case01",
    "caseTitle": "Household Waste Audit Across Three Hong Kong Districts",
    "caseStem": "An environmental NGO investigates whether weekly domestic solid waste (kg/household, continuous ratio data) differs across three districts: Hong Kong Island (D1), Kowloon (D2), and New Territories (D3). Using the government housing address registry, the team randomly selects 10 independent households in each district (N = 30) and weighs each household's waste over one standard week. A junior assistant suggests instead weighing one cooperative household in each district for 10 consecutive weeks to save travel time. In the report Discussion, the team plans to reference a 2024 Chinese-language EPD municipal waste report alongside their SPSS outputs.",
    "topic": "descriptive",
    "subtopic": "Reading SPSS Descriptives and computing SE",
    "lectureRef": "L4, Slides 40-44; L5, Slides 33-38",
    "difficulty": "apply",
    "question": "From the SPSS Descriptives excerpt for the 30 sampled households below, what is the Standard Error (SE) for District D2 (rounded to two decimal places)?",
    "table": {
      "caption": "Descriptives: Weekly Domestic Waste (kg/household)",
      "headers": ["District", "N", "Mean", "Std. Deviation", "Median", "IQR"],
      "rows": [
        ["D1 (HK Island)", "10", "6.12", "1.14", "6.05", "1.45"],
        ["D2 (Kowloon)", "10", "8.24", "1.90", "8.18", "2.20"],
        ["D3 (New Territories)", "10", "6.45", "1.26", "6.40", "1.60"]
      ]
    },
    "options": [
      "0.60 kg",
      "0.30 kg",
      "0.63 kg",
      "0.82 kg"
    ],
    "answerIndex": 0,
    "explanation": "SE = SD / sqrt(n) = 1.90 / sqrt(10) = 1.90 / 3.162 = 0.60 kg. Option B halves the true SE; Option C divides SD by sqrt(n - 1) = 3; Option D divides the Mean (8.24) by 10."
  },
  {
    "id": 103,
    "type": "mc",
    "caseId": "case01",
    "caseTitle": "Household Waste Audit Across Three Hong Kong Districts",
    "caseStem": "An environmental NGO investigates whether weekly domestic solid waste (kg/household, continuous ratio data) differs across three districts: Hong Kong Island (D1), Kowloon (D2), and New Territories (D3). Using the government housing address registry, the team randomly selects 10 independent households in each district (N = 30) and weighs each household's waste over one standard week. A junior assistant suggests instead weighing one cooperative household in each district for 10 consecutive weeks to save travel time. In the report Discussion, the team plans to reference a 2024 Chinese-language EPD municipal waste report alongside their SPSS outputs.",
    "topic": "inferential",
    "subtopic": "Levene's Test of Homogeneity of Variances",
    "lectureRef": "L5, Slides 69-78, 84-86",
    "difficulty": "exam",
    "question": "Assuming Shapiro-Wilk normality passed in all three districts (all Sig. > 0.20), what does the Levene table below dictate for choosing the next test?",
    "table": {
      "caption": "Test of Homogeneity of Variances (Weekly Waste, kg)",
      "headers": ["Basis", "Levene Statistic", "df1", "df2", "Sig."],
      "rows": [
        ["Based on Mean", "1.365", "2", "27", ".272"],
        ["Based on Median", "1.184", "2", "27", ".321"]
      ]
    },
    "options": [
      "Variances differ (Sig. = .272); switch to Kruskal-Wallis.",
      "Variances differ (df1 = 2); switch to Welch's t-test.",
      "Variances match (Sig. = .272); run three paired t-tests.",
      "Variances match (Sig. = .272); run one-way ANOVA."
    ],
    "answerIndex": 3,
    "explanation": "Levene's test checks H0: equal variances across groups. Because Sig. = .272 (> 0.05), equal variances are assumed, so standard one-way ANOVA is valid. Options A and B reverse Levene's decision rule; Option C wrongly uses paired t-tests on three independent districts."
  },
  {
    "id": 104,
    "type": "mc",
    "caseId": "case01",
    "caseTitle": "Household Waste Audit Across Three Hong Kong Districts",
    "caseStem": "An environmental NGO investigates whether weekly domestic solid waste (kg/household, continuous ratio data) differs across three districts: Hong Kong Island (D1), Kowloon (D2), and New Territories (D3). Using the government housing address registry, the team randomly selects 10 independent households in each district (N = 30) and weighs each household's waste over one standard week. A junior assistant suggests instead weighing one cooperative household in each district for 10 consecutive weeks to save travel time. In the report Discussion, the team plans to reference a 2024 Chinese-language EPD municipal waste report alongside their SPSS outputs.",
    "topic": "inferential",
    "subtopic": "One-way ANOVA and Tukey HSD interpretation",
    "lectureRef": "L5, Slides 92-100",
    "difficulty": "exam",
    "question": "From the ANOVA and Tukey HSD output below, which report sentence accurately summarizes the district differences?",
    "table": {
      "caption": "One-Way ANOVA (F2,27 = 10.789, Sig. = .000) & Tukey HSD Multiple Comparisons",
      "headers": ["Comparison", "Mean Difference (I - J)", "Std. Error", "Sig."],
      "rows": [
        ["D1 vs D2", "-2.120", "0.528", ".001"],
        ["D2 vs D3", "+1.790", "0.528", ".006"],
        ["D1 vs D3", "-0.330", "0.528", ".808"]
      ]
    },
    "options": [
      "All three districts differ significantly (F2,27 = 10.79, P < 0.001).",
      "No district differs overall, since D1 vs D3 has P = 0.808.",
      "D2 exceeds both D1 and D3; D1 and D3 do not differ (P = 0.808).",
      "D1 and D3 have identical means, while D2 is lower (P = 0.001)."
    ],
    "answerIndex": 2,
    "explanation": "ANOVA is significant (F2,27 = 10.79, P < 0.001). Tukey HSD shows D2 produces significantly more waste than D1 (P = .001) and D3 (P = .006), whereas D1 and D3 do not differ significantly (P = .808). Option A overlooks D1 vs D3; Option B ignores the significant omnibus F; Option D flips the direction and claims identical means."
  },
  {
    "id": 105,
    "type": "mc",
    "caseId": "case01",
    "caseTitle": "Household Waste Audit Across Three Hong Kong Districts",
    "caseStem": "An environmental NGO investigates whether weekly domestic solid waste (kg/household, continuous ratio data) differs across three districts: Hong Kong Island (D1), Kowloon (D2), and New Territories (D3). Using the government housing address registry, the team randomly selects 10 independent households in each district (N = 30) and weighs each household's waste over one standard week. A junior assistant suggests instead weighing one cooperative household in each district for 10 consecutive weeks to save travel time. In the report Discussion, the team plans to reference a 2024 Chinese-language EPD municipal waste report alongside their SPSS outputs.",
    "topic": "citation",
    "subtopic": "Citing non-English government reports",
    "lectureRef": "L1, Slide 84",
    "difficulty": "apply",
    "question": "How should the team format the title of the 2024 Chinese-language EPD waste report in their English reference list?",
    "options": [
      "Monitoring of Solid Waste 2024 [Written in Chinese].",
      "Xianggang Guti Feiwu Jiance Baogao 2024 [Written in Chinese].",
      "Monitoring of Solid Waste in Hong Kong 2024 (EPD Report).",
      "Xianggang Guti Feiwu Jiance Baogao 2024 [Translated edition]."
    ],
    "answerIndex": 0,
    "explanation": "ENVM7015 Lecture 1 requires translating non-English titles into English (not Pinyin) and adding the language notation '[Written in Chinese]'. Options B and D use Pinyin; Option C omits the required language tag."
  },

  // =========================================================================
  // CASE 02: Mangrove Leaf Size and Tree Height in Mai Po (IDs 106-110)
  // =========================================================================
  {
    "id": 106,
    "type": "mc",
    "caseId": "case02",
    "caseTitle": "Mangrove Leaf Size and Tree Height in Mai Po",
    "caseStem": "A field ecology team studies whether leaf area (cm2, continuous ratio) associates with tree height (m, continuous ratio) in a Mai Po mangrove stand. They randomly select 20 separate mangrove trees and measure one mature sunlit leaf from each tree alongside that tree's height (N = 20 pairs). The scatterplot shows points rising tightly along a straight diagonal band from (0.8 cm2, 2.4 m) to (8.3 cm2, 10.0 m). No experimental manipulation is performed; the team wants to test linear association and also check whether fitting a regression line would satisfy model assumptions.",
    "topic": "sampling",
    "subtopic": "Independent observations across trees",
    "lectureRef": "L5, Slide 20; L6, Slide 12",
    "difficulty": "apply",
    "question": "Why did the team measure one leaf from each of 20 separate trees rather than 20 leaves from a single tall tree?",
    "options": [
      "Measuring one tree reduces the data from ratio to ordinal.",
      "Measuring one tree forces the correlation r to equal zero.",
      "Separate trees ensure independent data pairs.",
      "Separate trees eliminate natural variation in leaf growth."
    ],
    "answerIndex": 2,
    "explanation": "Lecture 6 (Slide 12) highlights that sampling each leaf from a different tree ensures independent datapoints; 20 leaves from one tree share the exact same tree height and genetic/microhabitat conditions. Option A misstates scale; Option B confuses zero variance in X with r = 0; Option D is wrong because natural variation still exists."
  },
  {
    "id": 107,
    "type": "mc",
    "caseId": "case02",
    "caseTitle": "Mangrove Leaf Size and Tree Height in Mai Po",
    "caseStem": "A field ecology team studies whether leaf area (cm2, continuous ratio) associates with tree height (m, continuous ratio) in a Mai Po mangrove stand. They randomly select 20 separate mangrove trees and measure one mature sunlit leaf from each tree alongside that tree's height (N = 20 pairs). The scatterplot shows points rising tightly along a straight diagonal band from (0.8 cm2, 2.4 m) to (8.3 cm2, 10.0 m). No experimental manipulation is performed; the team wants to test linear association and also check whether fitting a regression line would satisfy model assumptions.",
    "topic": "concepts",
    "subtopic": "Choosing correlation vs regression",
    "lectureRef": "L6, Slides 6 & 47",
    "difficulty": "apply",
    "question": "Because the team does not assume tree height causes leaf size and does not need to predict one from the other, why is Pearson's r preferred over linear regression?",
    "options": [
      "Pearson's r requires no normality check on either variable.",
      "Pearson's r handles curved monotonic trends without ranking.",
      "Linear regression fails when both variables are ratio data.",
      "Pearson's r is symmetric and tests linear strength."
    ],
    "answerIndex": 3,
    "explanation": "Pearson's correlation is symmetric (X with Y equals Y with X) and quantifies linear association without designating a causal predictor or making predictions. Option A is wrong because Pearson's r checks normality; Option B describes Spearman's rho; Option C is wrong because regression works on ratio data."
  },
  {
    "id": 108,
    "type": "mc",
    "caseId": "case02",
    "caseTitle": "Mangrove Leaf Size and Tree Height in Mai Po",
    "caseStem": "A field ecology team studies whether leaf area (cm2, continuous ratio) associates with tree height (m, continuous ratio) in a Mai Po mangrove stand. They randomly select 20 separate mangrove trees and measure one mature sunlit leaf from each tree alongside that tree's height (N = 20 pairs). The scatterplot shows points rising tightly along a straight diagonal band from (0.8 cm2, 2.4 m) to (8.3 cm2, 10.0 m). No experimental manipulation is performed; the team wants to test linear association and also check whether fitting a regression line would satisfy model assumptions.",
    "topic": "inferential",
    "subtopic": "Residual normality diagnostics in regression",
    "lectureRef": "L6, Slide 45; L12, Slides 66-71",
    "difficulty": "exam",
    "question": "If the team fits a linear regression of leaf size on tree height, how should they interpret the residual normality check below?",
    "table": {
      "caption": "Tests of Normality on Unstandardized Residuals (N = 20)",
      "headers": ["Variable", "Shapiro-Wilk W", "df", "Sig."],
      "rows": [
        ["Unstandardized Residual", ".952", "20", ".398"]
      ]
    },
    "options": [
      "Residuals fail normality (Sig. = .398 > 0.05); use GzLM.",
      "Residuals pass normality (.398 > 0.05); inspect spread.",
      "Shapiro-Wilk is invalid on residuals; test each raw height.",
      "Residuals pass normality because df = 20 exceeds 15."
    ],
    "answerIndex": 1,
    "explanation": "In Shapiro-Wilk, H0 is that residuals are normally distributed; Sig. = .398 (> 0.05) satisfies normality, and the team should also inspect the residual-vs-X plot for equal vertical spread and no trend. Option A reverses the P-value rule; Option C ignores that continuous X has n = 1 per value; Option D invents a df > 15 rule."
  },
  {
    "id": 109,
    "type": "mc",
    "caseId": "case02",
    "caseTitle": "Mangrove Leaf Size and Tree Height in Mai Po",
    "caseStem": "A field ecology team studies whether leaf area (cm2, continuous ratio) associates with tree height (m, continuous ratio) in a Mai Po mangrove stand. They randomly select 20 separate mangrove trees and measure one mature sunlit leaf from each tree alongside that tree's height (N = 20 pairs). The scatterplot shows points rising tightly along a straight diagonal band from (0.8 cm2, 2.4 m) to (8.3 cm2, 10.0 m). No experimental manipulation is performed; the team wants to test linear association and also check whether fitting a regression line would satisfy model assumptions.",
    "topic": "inferential",
    "subtopic": "Reading SPSS Pearson's Correlations table",
    "lectureRef": "L6, Slides 18-19",
    "difficulty": "apply",
    "question": "From the SPSS Correlations table below, which reporting line follows ENVM7015 conventions?",
    "table": {
      "caption": "Correlations (Mai Po Mangrove Survey)",
      "headers": ["Variable", "Statistic", "leave_size", "tree_height"],
      "rows": [
        ["leave_size", "Pearson Correlation", "1", ".922**"],
        ["leave_size", "Sig. (2-tailed)", "", ".000"],
        ["leave_size", "N", "20", "20"]
      ]
    },
    "options": [
      "Pearson's r = 0.92, P < 0.001, n = 20",
      "Pearson's r = 0.92, P = 0.000, n = 20",
      "Pearson's r = 0.92, P < 0.001, n = 40",
      "Pearson's r = 1.00, P < 0.001, n = 20"
    ],
    "answerIndex": 0,
    "explanation": "SPSS prints .000 for very small P-values, which must be reported as P < 0.001 (never P = 0.000), with n = 20 tree pairs and r = 0.92. Option B reports literal P = 0.000; Option C doubles n to 40; Option D reads the diagonal self-correlation (1.00)."
  },
  {
    "id": 110,
    "type": "mc",
    "caseId": "case02",
    "caseTitle": "Mangrove Leaf Size and Tree Height in Mai Po",
    "caseStem": "A field ecology team studies whether leaf area (cm2, continuous ratio) associates with tree height (m, continuous ratio) in a Mai Po mangrove stand. They randomly select 20 separate mangrove trees and measure one mature sunlit leaf from each tree alongside that tree's height (N = 20 pairs). The scatterplot shows points rising tightly along a straight diagonal band from (0.8 cm2, 2.4 m) to (8.3 cm2, 10.0 m). No experimental manipulation is performed; the team wants to test linear association and also check whether fitting a regression line would satisfy model assumptions.",
    "topic": "concepts",
    "subtopic": "Association vs causation in observational field data",
    "lectureRef": "L3, Slide 51; L6, Slide 19; L9, Slide 23",
    "difficulty": "exam",
    "question": "A student writes: 'Because r = 0.92 and P < 0.001, growing taller directly causes mangrove trees to produce larger leaves.' What is the flaw in this sentence?",
    "options": [
      "A positive r of 0.92 is too weak to establish causation.",
      "Tree height is an ordinal variable, so r is invalid.",
      "Observational correlation shows association, not causation.",
      "P < 0.001 proves leaf size causes tree height instead."
    ],
    "answerIndex": 2,
    "explanation": "Because the study is non-experimental (observational) and uses correlation, it can demonstrate a strong linear association but cannot prove causation (confounders such as tree age or nutrient access may drive both). Option A misstates strength; Option B misclassifies height; Option D reverses causation without basis."
  },

  // =========================================================================
  // CASE 03: Intertidal Clam Size Now vs 10 Years Ago (IDs 111-115)
  // =========================================================================
  {
    "id": 111,
    "type": "mc",
    "caseId": "case03",
    "caseTitle": "Intertidal Clam Size Now vs 10 Years Ago",
    "caseStem": "A marine biologist tests whether shell length (mm, continuous ratio) of intertidal clams at Shui Hau mudflat has changed from a historical 2016 baseline mean of 32.0 mm. She could not access the original 2016 MPhil thesis by Leung (2016), so she took the 32.0 mm figure from a 2023 review paper by Chan (2023). In 2026, she randomly collects 25 clams across the mudflat; one shell cracks during transport and is discarded, leaving 24 intact clams (Shapiro-Wilk Sig. = 0.440). No unfished control mudflat is surveyed.",
    "topic": "concepts",
    "subtopic": "Deductive falsification vs inductive proof",
    "lectureRef": "L4, Slides 78-87",
    "difficulty": "apply",
    "question": "Why does the biologist test the null hypothesis H0: mean length = 32.0 mm rather than trying to prove directly that clam size has shrunk?",
    "options": [
      "Inductive reasoning verifies H0 whenever P exceeds 0.05.",
      "Testing Ha directly requires double the sample size.",
      "Null hypotheses avoid checking the normality assumption.",
      "Deductive falsification refutes H0; induction does not verify Ha."
    ],
    "answerIndex": 3,
    "explanation": "Lecture 4 (Slide 87) explains that science uses deductive falsification to test and potentially reject H0, whereas inductive reasoning cannot exhaust every case to prove Ha. Option A confuses induction with non-significance; Option B invents a sample-size rule; Option C wrongly skips normality."
  },
  {
    "id": 112,
    "type": "mc",
    "caseId": "case03",
    "caseTitle": "Intertidal Clam Size Now vs 10 Years Ago",
    "caseStem": "A marine biologist tests whether shell length (mm, continuous ratio) of intertidal clams at Shui Hau mudflat has changed from a historical 2016 baseline mean of 32.0 mm. She could not access the original 2016 MPhil thesis by Leung (2016), so she took the 32.0 mm figure from a 2023 review paper by Chan (2023). In 2026, she randomly collects 25 clams across the mudflat; one shell cracks during transport and is discarded, leaving 24 intact clams (Shapiro-Wilk Sig. = 0.440). No unfished control mudflat is surveyed.",
    "topic": "descriptive",
    "subtopic": "One-sample t-statistic and df after sample loss",
    "lectureRef": "L5, Slides 33-48",
    "difficulty": "exam",
    "question": "Using the Descriptives table for the 24 intact clams below against the 32.0 mm baseline, what are the one-sample t-statistic and degrees of freedom?",
    "table": {
      "caption": "One-Sample Statistics (Shui Hau Clams, 2026)",
      "headers": ["Variable", "N", "Mean (mm)", "Std. Deviation", "Std. Error Mean"],
      "rows": [
        ["Shell_Length_mm", "24", "29.40", "4.90", "1.00"]
      ]
    },
    "options": [
      "t = -2.60, df = 24",
      "t = -2.60, df = 23",
      "t = -0.53, df = 23",
      "t = -2.60, df = 22"
    ],
    "answerIndex": 1,
    "explanation": "t = (sample mean - reference) / SE = (29.40 - 32.00) / 1.00 = -2.60. With 24 intact clams remaining after discarding 1 cracked shell, df = n - 1 = 24 - 1 = 23. Option A uses 25 - 1 = 24 (ignoring the lost shell); Option C divides by SD (4.90) instead of SE; Option D subtracts 2 instead of 1."
  },
  {
    "id": 113,
    "type": "mc",
    "caseId": "case03",
    "caseTitle": "Intertidal Clam Size Now vs 10 Years Ago",
    "caseStem": "A marine biologist tests whether shell length (mm, continuous ratio) of intertidal clams at Shui Hau mudflat has changed from a historical 2016 baseline mean of 32.0 mm. She could not access the original 2016 MPhil thesis by Leung (2016), so she took the 32.0 mm figure from a 2023 review paper by Chan (2023). In 2026, she randomly collects 25 clams across the mudflat; one shell cracks during transport and is discarded, leaving 24 intact clams (Shapiro-Wilk Sig. = 0.440). No unfished control mudflat is surveyed.",
    "topic": "inferential",
    "subtopic": "Interpreting SPSS One-Sample Test output",
    "lectureRef": "L5, Slides 39-48",
    "difficulty": "exam",
    "question": "From the SPSS One-Sample Test output below, which statistical conclusion is accurate at alpha = 0.05?",
    "table": {
      "caption": "One-Sample Test (Test Value = 32.0 mm)",
      "headers": ["Variable", "t", "df", "Sig. (2-tailed)", "Mean Difference"],
      "rows": [
        ["Shell_Length_mm", "-2.600", "23", ".016", "-2.60"]
      ]
    },
    "options": [
      "Clams are smaller than 32.0 mm (t23 = -2.60, P = 0.016).",
      "Clams do not differ from 32.0 mm because t = -2.60 is negative.",
      "Clams are significantly smaller than 32.0 mm (t24 = -2.60, P = 0.016).",
      "There is a 1.6% chance that H0: mean = 32.0 mm is true."
    ],
    "answerIndex": 0,
    "explanation": "Mean Difference = -2.60 mm (below 32.0 mm) and Sig. (2-tailed) = .016 <= 0.05, so H0 is rejected (t23 = -2.60, P = 0.016). Option B misreads a negative t as non-significant; Option C reports the wrong df (24 instead of 23); Option D confuses P(Data | H0) with P(H0 | Data)."
  },
  {
    "id": 114,
    "type": "mc",
    "caseId": "case03",
    "caseTitle": "Intertidal Clam Size Now vs 10 Years Ago",
    "caseStem": "A marine biologist tests whether shell length (mm, continuous ratio) of intertidal clams at Shui Hau mudflat has changed from a historical 2016 baseline mean of 32.0 mm. She could not access the original 2016 MPhil thesis by Leung (2016), so she took the 32.0 mm figure from a 2023 review paper by Chan (2023). In 2026, she randomly collects 25 clams across the mudflat; one shell cracks during transport and is discarded, leaving 24 intact clams (Shapiro-Wilk Sig. = 0.440). No unfished control mudflat is surveyed.",
    "topic": "sampling",
    "subtopic": "Confounding in non-experimental before-after designs",
    "lectureRef": "L4, Slide 10; L9, Slide 23",
    "difficulty": "exam",
    "question": "Even with P = 0.016, why can the biologist NOT conclude that recreational clam digging caused the 2.60 mm decline?",
    "options": [
      "A sample of 24 clams is too small for a one-sample t-test.",
      "A two-tailed test does not detect a downward shift in length.",
      "Without a control mudflat, temporal factors confound it.",
      "Discarding one cracked shell invalidates random sampling."
    ],
    "answerIndex": 2,
    "explanation": "Without an unfished control mudflat monitored over the same decade, warming water, salinity shifts, or natural recruitment cycles confound harvesting effects (explainable/confounding variation in a non-experimental design). Option A is false (t-test works for n = 24 with normal data); Option B is false (two-tailed detects both directions); Option D exaggerates one lost shell."
  },
  {
    "id": 115,
    "type": "mc",
    "caseId": "case03",
    "caseTitle": "Intertidal Clam Size Now vs 10 Years Ago",
    "caseStem": "A marine biologist tests whether shell length (mm, continuous ratio) of intertidal clams at Shui Hau mudflat has changed from a historical 2016 baseline mean of 32.0 mm. She could not access the original 2016 MPhil thesis by Leung (2016), so she took the 32.0 mm figure from a 2023 review paper by Chan (2023). In 2026, she randomly collects 25 clams across the mudflat; one shell cracks during transport and is discarded, leaving 24 intact clams (Shapiro-Wilk Sig. = 0.440). No unfished control mudflat is surveyed.",
    "topic": "citation",
    "subtopic": "Secondary citation format and reference list",
    "lectureRef": "L1, Slide 81",
    "difficulty": "apply",
    "question": "How should the biologist cite the 32.0 mm baseline in-text and in her reference list?",
    "options": [
      "In-text: (Leung 2016); reference list: Leung (2016) and Chan (2023).",
      "In-text: (Leung 2016, as cited in Chan 2023); list Chan (2023).",
      "In-text: (Leung 2016, as cited in Chan 2023); list both works.",
      "In-text: (Chan 2023); reference list: Leung (2016) and Chan (2023)."
    ],
    "answerIndex": 1,
    "explanation": "Secondary citations credit both the original study and the source actually read: (Leung 2016, as cited in Chan 2023), while listing only the source directly read (Chan 2023) in the reference list. Options A, C, and D improperly list an unread thesis."
  },

  // =========================================================================
  // CASE 04: Public Opinion on Recycling Across Three Districts (IDs 116-120)
  // =========================================================================
  {
    "id": 116,
    "type": "mc",
    "caseId": "case04",
    "caseTitle": "Public Opinion on Recycling Across Three HK Districts",
    "caseStem": "A sustainability team asks whether residents in Kowloon (KLN), Hong Kong Island (HKI), and New Territories (NT) differ in agreeing that recycling benefits the environment (Yes = 1, No = 0). Ten citizens are sampled per district (N = 30), yielding agreement proportions of 0.50 in KLN, 0.80 in HKI, and 0.40 in NT. Because one team member collected responses by approaching pedestrians outside a single busy MTR exit in each district, the supervisor flags a sampling limitation before running a Generalized Linear Model (GzLM) in SPSS.",
    "topic": "concepts",
    "subtopic": "Distribution and link function for binary response",
    "lectureRef": "L4, Slide 60; L6, Slides 62-66, 86",
    "difficulty": "apply",
    "question": "Which GzLM specification matches this binary Yes/No response variable, and how does its variance behave?",
    "options": [
      "Binomial with Logit link; variance is lower near 0 or 1.",
      "Poisson with Log link; variance scales linearly with mean.",
      "Beta with Logit link; variance is constant across districts.",
      "Gamma with Negative inverse link; variance rises with mean^2."
    ],
    "answerIndex": 0,
    "explanation": "Binary 0/1 outcomes follow a Binomial distribution with a Logit link function, and Binomial variance shrinks when p approaches 0 or 1 (peaking at 0.5). Option B fits counts; Option C fits continuous proportions (and Beta variance is not constant); Option D fits positive continuous measurements."
  },
  {
    "id": 117,
    "type": "mc",
    "caseId": "case04",
    "caseTitle": "Public Opinion on Recycling Across Three HK Districts",
    "caseStem": "A sustainability team asks whether residents in Kowloon (KLN), Hong Kong Island (HKI), and New Territories (NT) differ in agreeing that recycling benefits the environment (Yes = 1, No = 0). Ten citizens are sampled per district (N = 30), yielding agreement proportions of 0.50 in KLN, 0.80 in HKI, and 0.40 in NT. Because one team member collected responses by approaching pedestrians outside a single busy MTR exit in each district, the supervisor flags a sampling limitation before running a Generalized Linear Model (GzLM) in SPSS.",
    "topic": "sampling",
    "subtopic": "Convenience sampling bias vs sample size",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "exam",
    "question": "What sampling method was actually used at the MTR exits, and would tripling N from 30 to 90 at those same exits fix its bias?",
    "options": [
      "Stratified random sampling; tripling N removes district bias.",
      "Cluster sampling; tripling N makes the MTR exits representative.",
      "Systematic sampling; tripling N removes commuter periodicity.",
      "Convenience sampling; tripling N will not fix selection bias."
    ],
    "answerIndex": 3,
    "explanation": "Approaching nearby pedestrians at one MTR exit is convenience sampling (non-probability, self-selection/location bias). Increasing N reduces random sampling error but does not remove systematic selection bias. Options A, B, and C misclassify convenience sampling as probability sampling."
  },
  {
    "id": 118,
    "type": "mc",
    "caseId": "case04",
    "caseTitle": "Public Opinion on Recycling Across Three HK Districts",
    "caseStem": "A sustainability team asks whether residents in Kowloon (KLN), Hong Kong Island (HKI), and New Territories (NT) differ in agreeing that recycling benefits the environment (Yes = 1, No = 0). Ten citizens are sampled per district (N = 30), yielding agreement proportions of 0.50 in KLN, 0.80 in HKI, and 0.40 in NT. Because one team member collected responses by approaching pedestrians outside a single busy MTR exit in each district, the supervisor flags a sampling limitation before running a Generalized Linear Model (GzLM) in SPSS.",
    "topic": "inferential",
    "subtopic": "Reference category B = 0a in SPSS GzLM",
    "lectureRef": "L6, Slide 88",
    "difficulty": "exam",
    "question": "In the SPSS Parameter Estimates table below, why does [district=NT] show B = 0a ('Set to zero because this parameter is redundant')?",
    "table": {
      "caption": "Parameter Estimates (Binomial GzLM, Logit Link)",
      "headers": ["Parameter", "B", "Std. Error", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["(Intercept)", ".405", ".6455", ".395", "1", ".530"],
        ["[district=HK]", "-1.792", "1.0206", "3.082", "1", ".079"],
        ["[district=Kowloon]", "-.405", ".9037", ".201", "1", ".654"],
        ["[district=NT]", "0a", ".", ".", ".", "."]
      ]
    },
    "options": [
      "NT had zero respondents who agreed with recycling.",
      "NT was excluded by SPSS due to missing observations.",
      "NT is the baseline category for HK and KLN.",
      "NT has an exact P-value of zero in the omnibus test."
    ],
    "answerIndex": 2,
    "explanation": "In SPSS GzLM with a categorical factor, one level ([district=NT]) is set to B = 0 as the baseline reference category; the other rows estimate log-odds differences relative to NT. Option A contradicts NT's mean of 0.40; Option B invents missing data; Option D misreads the blank Sig. cell."
  },
  {
    "id": 119,
    "type": "mc",
    "caseId": "case04",
    "caseTitle": "Public Opinion on Recycling Across Three HK Districts",
    "caseStem": "A sustainability team asks whether residents in Kowloon (KLN), Hong Kong Island (HKI), and New Territories (NT) differ in agreeing that recycling benefits the environment (Yes = 1, No = 0). Ten citizens are sampled per district (N = 30), yielding agreement proportions of 0.50 in KLN, 0.80 in HKI, and 0.40 in NT. Because one team member collected responses by approaching pedestrians outside a single busy MTR exit in each district, the supervisor flags a sampling limitation before running a Generalized Linear Model (GzLM) in SPSS.",
    "topic": "inferential",
    "subtopic": "Tests of Model Effects vs Parameter Estimates",
    "lectureRef": "L6, Slides 88-89",
    "difficulty": "exam",
    "question": "To test the overall null hypothesis that recycling opinion is the same across all three districts, which SPSS statistic should be reported?",
    "table": {
      "caption": "Tests of Model Effects (Type III) - Dependent Variable: yesno",
      "headers": ["Source", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["(Intercept)", ".667", "1", ".414"],
        ["district", "3.231", "2", ".199"]
      ]
    },
    "options": [
      "Parameter [district=HK]: Wald = 3.08, df = 1, P = 0.079",
      "Model Effects district: Wald = 3.23, df = 2, P = 0.199",
      "Model Effects (Intercept): Wald = 0.67, df = 1, P = 0.414",
      "Parameter [district=KLN]: Wald = 0.20, df = 1, P = 0.654"
    ],
    "answerIndex": 1,
    "explanation": "The overall multi-group test is the factor row ('district') in Tests of Model Effects (Type III): Wald chi-square = 3.23, df = 2, P = 0.199 (> 0.05). Options A and D test single pairwise contrasts against NT; Option C tests the model intercept."
  },
  {
    "id": 120,
    "type": "mc",
    "caseId": "case04",
    "caseTitle": "Public Opinion on Recycling Across Three HK Districts",
    "caseStem": "A sustainability team asks whether residents in Kowloon (KLN), Hong Kong Island (HKI), and New Territories (NT) differ in agreeing that recycling benefits the environment (Yes = 1, No = 0). Ten citizens are sampled per district (N = 30), yielding agreement proportions of 0.50 in KLN, 0.80 in HKI, and 0.40 in NT. Because one team member collected responses by approaching pedestrians outside a single busy MTR exit in each district, the supervisor flags a sampling limitation before running a Generalized Linear Model (GzLM) in SPSS.",
    "topic": "concepts",
    "subtopic": "Non-significance does not prove identical groups",
    "lectureRef": "L4, Slides 86-102; L6, Slide 89",
    "difficulty": "exam",
    "question": "A student writes: 'Since P = 0.199, residents in HK Island, Kowloon, and New Territories hold identical views on recycling.' Which revision is accurate?",
    "options": [
      "HK Island agrees significantly more than NT (0.80 vs 0.40).",
      "There is a 19.9% probability that all three districts are equal.",
      "The Binomial model proved H0 true across all three districts.",
      "No significant difference was detected across districts (P = 0.20)."
    ],
    "answerIndex": 3,
    "explanation": "With P = 0.199 (> 0.05) and small n = 10 per district, we fail to reject H0 and report that no significant difference was detected (not that the districts are identical). Option A ignores P > 0.05; Option B misreads P as P(H0 | Data); Option C falsely claims H0 was proven."
  },

  // =========================================================================
  // CASE 05: Household Income and Conservation Support (IDs 121-125)
  // =========================================================================
  {
    "id": 121,
    "type": "mc",
    "caseId": "case05",
    "caseTitle": "Household Income and Support for Biodiversity Conservation",
    "caseStem": "A policy researcher investigates whether monthly personal income (HKD, continuous ratio, right-skewed) predicts citizens' degree of support for government biodiversity conservation, measured by a single 1-to-5 ordered rating item (1 = strongly oppose to 5 = strongly support). Twelve citizens are randomly sampled across Hong Kong (N = 12, income range 16,845 to 21,009 HKD/month). Because the response consists of 5 discrete ordered categories rather than a continuous normal variable, the researcher fits an ordinal regression (logit link) in SPSS.",
    "topic": "concepts",
    "subtopic": "Single Likert item classification and GzLM selection",
    "lectureRef": "L3, Slide 45; L6, Slides 91-98",
    "difficulty": "apply",
    "question": "Why did the researcher choose ordinal regression over ordinary linear regression for this 1-to-5 support item?",
    "options": [
      "Monthly income is nominal, so ordinary regression fails.",
      "Sample size N = 12 forbids fitting any linear slope.",
      "The response has 5 ordered discrete categories, not normal Y.",
      "Ordinal regression removes the need to check assumptions."
    ],
    "answerIndex": 2,
    "explanation": "Lecture 6 (Slides 94-98) treats a single 1-to-5 support item as 5 ordered discrete categories (ordinal response), requiring ordinal regression (logit link) rather than normal OLS regression. Option A misclassifies income; Option B invents an N = 12 ban; Option D ignores the Test of Parallel Lines."
  },
  {
    "id": 122,
    "type": "mc",
    "caseId": "case05",
    "caseTitle": "Household Income and Support for Biodiversity Conservation",
    "caseStem": "A policy researcher investigates whether monthly personal income (HKD, continuous ratio, right-skewed) predicts citizens' degree of support for government biodiversity conservation, measured by a single 1-to-5 ordered rating item (1 = strongly oppose to 5 = strongly support). Twelve citizens are randomly sampled across Hong Kong (N = 12, income range 16,845 to 21,009 HKD/month). Because the response consists of 5 discrete ordered categories rather than a continuous normal variable, the researcher fits an ordinal regression (logit link) in SPSS.",
    "topic": "descriptive",
    "subtopic": "Summarizing right-skewed income data",
    "lectureRef": "L4, Slides 24-39",
    "difficulty": "apply",
    "question": "If the researcher adds two high-earning respondents (95,000 and 120,000 HKD/month) to the demographic summary, which statistics best describe typical income and spread?",
    "options": [
      "Median and interquartile range (IQR)",
      "Arithmetic mean and standard deviation",
      "Range midpoint and sample variance",
      "Geometric mean and standard error"
    ],
    "answerIndex": 0,
    "explanation": "Adding extreme high earners creates strong right skew; Median and IQR resist extreme outliers, whereas mean, SD, range midpoint, and variance are pulled sharply upward. Standard error measures mean precision rather than population spread."
  },
  {
    "id": 123,
    "type": "mc",
    "caseId": "case05",
    "caseTitle": "Household Income and Support for Biodiversity Conservation",
    "caseStem": "A policy researcher investigates whether monthly personal income (HKD, continuous ratio, right-skewed) predicts citizens' degree of support for government biodiversity conservation, measured by a single 1-to-5 ordered rating item (1 = strongly oppose to 5 = strongly support). Twelve citizens are randomly sampled across Hong Kong (N = 12, income range 16,845 to 21,009 HKD/month). Because the response consists of 5 discrete ordered categories rather than a continuous normal variable, the researcher fits an ordinal regression (logit link) in SPSS.",
    "topic": "inferential",
    "subtopic": "Test of Parallel Lines assumption check",
    "lectureRef": "L8 / L12, Slides 84-85",
    "difficulty": "exam",
    "question": "Before reading the Parameter Estimates, what does the Test of Parallel Lines table below tell you about the ordinal model?",
    "table": {
      "caption": "Test of Parallel Lines (Link Function: Logit)",
      "headers": ["Model", "-2 Log Likelihood", "Chi-Square", "df", "Sig."],
      "rows": [
        ["Null Hypothesis", "23.140", "", "", ""],
        ["General", "18.940", "4.200", "3", ".241"]
      ]
    },
    "options": [
      "Equal slopes failed (Sig. = .241 > 0.05); drop the model.",
      "Equal slopes met (Sig. = .241 > 0.05); model is valid.",
      "Income is non-significant because Chi-Square Sig. = .241.",
      "Equal slopes failed because -2 Log Likelihood dropped."
    ],
    "answerIndex": 1,
    "explanation": "Test of Parallel Lines evaluates H0: slopes are equal across all ordinal thresholds. Because Sig. = .241 (> 0.05), H0 is not rejected and the parallel-lines assumption is satisfied. Option A reverses the rule; Option C mistakes the assumption check for the predictor test; Option D misreads log-likelihood."
  },
  {
    "id": 124,
    "type": "mc",
    "caseId": "case05",
    "caseTitle": "Household Income and Support for Biodiversity Conservation",
    "caseStem": "A policy researcher investigates whether monthly personal income (HKD, continuous ratio, right-skewed) predicts citizens' degree of support for government biodiversity conservation, measured by a single 1-to-5 ordered rating item (1 = strongly oppose to 5 = strongly support). Twelve citizens are randomly sampled across Hong Kong (N = 12, income range 16,845 to 21,009 HKD/month). Because the response consists of 5 discrete ordered categories rather than a continuous normal variable, the researcher fits an ordinal regression (logit link) in SPSS.",
    "topic": "inferential",
    "subtopic": "Threshold vs Location rows in Ordinal Regression",
    "lectureRef": "L6, Slides 99-100",
    "difficulty": "exam",
    "question": "Which row of the SPSS Parameter Estimates table below tests whether the explanatory variable significantly affects conservation support?",
    "table": {
      "caption": "Parameter Estimates (Ordinal Regression, Link: Logit)",
      "headers": ["Section", "Parameter", "Estimate", "Std. Error", "Wald", "df", "Sig."],
      "rows": [
        ["Threshold", "[deg_support = 1.00]", "20.470", "10.212", "4.018", "1", ".045"],
        ["Threshold", "[deg_support = 2.00]", "21.144", "10.324", "4.194", "1", ".041"],
        ["Threshold", "[deg_support = 3.00]", "24.411", "11.184", "4.764", "1", ".029"],
        ["Location", "income", ".001", ".001", "4.481", "1", ".034"]
      ]
    },
    "options": [
      "Threshold [deg_support = 3.00] (Wald = 4.764, P = 0.029)",
      "Threshold [deg_support = 1.00] (Wald = 4.018, P = 0.045)",
      "Threshold [deg_support = 2.00] (Wald = 4.194, P = 0.041)",
      "Location income (Wald = 4.481, df = 1, P = 0.034)"
    ],
    "answerIndex": 3,
    "explanation": "In SPSS Ordinal Regression, Threshold rows are category intercepts/cutpoints, whereas the explanatory variable effect is tested in the Location row: income has Wald = 4.481, df = 1, Sig. = .034 (<= 0.05). Options A, B, and C read threshold intercepts instead of the predictor."
  },
  {
    "id": 125,
    "type": "mc",
    "caseId": "case05",
    "caseTitle": "Household Income and Support for Biodiversity Conservation",
    "caseStem": "A policy researcher investigates whether monthly personal income (HKD, continuous ratio, right-skewed) predicts citizens' degree of support for government biodiversity conservation, measured by a single 1-to-5 ordered rating item (1 = strongly oppose to 5 = strongly support). Twelve citizens are randomly sampled across Hong Kong (N = 12, income range 16,845 to 21,009 HKD/month). Because the response consists of 5 discrete ordered categories rather than a continuous normal variable, the researcher fits an ordinal regression (logit link) in SPSS.",
    "topic": "inferential",
    "subtopic": "Reporting Ordinal Regression direction and scale",
    "lectureRef": "L6, Slide 100",
    "difficulty": "apply",
    "question": "A classmate says 'Estimate = .001 is tiny, so income has no real effect.' Why is that claim misleading for these data?",
    "options": [
      "Estimate = .001 is a P-value, showing high significance.",
      "Estimate = .001 means income explains 0.1% of variance.",
      "Estimate = .001 is per 1 HKD; income varies by thousands.",
      "Estimate = .001 applies to the Threshold rows, not income."
    ],
    "answerIndex": 2,
    "explanation": "Because income is measured in single HKD (spanning over 4,000 HKD here), a slope of +0.001 per 1 HKD translates to +1.0 on the logit scale per 1,000 HKD increase, and is statistically significant (Wald chi-square = 4.48, P = 0.034). Option A mistakes Estimate for P; Option B mistakes it for R^2; Option D mislocates it."
  }
];
