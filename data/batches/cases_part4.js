export const CASES_PART4_QUESTIONS = [
  // =========================================================================
  // CASE 16: Urban Tree Carbon Plots Across Two Districts (IDs 176-180)
  // =========================================================================
  {
    "id": 176,
    "type": "mc",
    "caseId": "case16",
    "caseTitle": "Urban Tree Carbon Storage Across Two Hong Kong Districts",
    "caseStem": "An urban forestry team compares above-ground tree carbon density (tC/ha, continuous ratio) between an older greened district (District A) and a newly developed district (District B). Using GIS park polygons as a sampling frame, they randomly establish 10 independent circular plots in District A and 10 independent plots in District B (N = 20). A field assistant suggests saving time by measuring 10 large branches on a single mature banyan tree in each district instead. Shapiro-Wilk normality passes in both districts (Sig. > 0.30), so the team runs an independent-samples t-test in SPSS.",
    "topic": "sampling",
    "subtopic": "Experimental unit vs pseudoreplication on one tree",
    "lectureRef": "L3, Slide 71; L5, Slide 20",
    "difficulty": "exam",
    "question": "Why does measuring 10 branches on one banyan tree per district invalidate the independent-samples t-test?",
    "options": [
      "One tree's branches are pseudoreplicates, not units.",
      "Measuring branches converts carbon density into nominal labels.",
      "One tree per district raises the degrees of freedom to 20.",
      "Independent t-tests fail unless each district has 30 plots."
    ],
    "answerIndex": 0,
    "explanation": "Ten branches on a single tree share the same root system, soil, and age, so they are pseudoreplicates of n = 1 tree rather than 10 independent plots (violating the independence assumption). Option B misstates scale; Option C miscomputes df; Option D invents an n = 30 cutoff."
  },
  {
    "id": 177,
    "type": "mc",
    "caseId": "case16",
    "caseTitle": "Urban Tree Carbon Storage Across Two Hong Kong Districts",
    "caseStem": "An urban forestry team compares above-ground tree carbon density (tC/ha, continuous ratio) between an older greened district (District A) and a newly developed district (District B). Using GIS park polygons as a sampling frame, they randomly establish 10 independent circular plots in District A and 10 independent plots in District B (N = 20). A field assistant suggests saving time by measuring 10 large branches on a single mature banyan tree in each district instead. Shapiro-Wilk normality passes in both districts (Sig. > 0.30), so the team runs an independent-samples t-test in SPSS.",
    "topic": "descriptive",
    "subtopic": "Reverse calculation from SD and target SE to n",
    "lectureRef": "L5, Slides 33-38",
    "difficulty": "exam",
    "question": "From the pilot Group Statistics below (District A SD = 0.45 tC/ha), how many plots n per district would be needed in a follow-up survey to shrink SE to 0.09 tC/ha?",
    "table": {
      "caption": "Group Statistics: Urban Tree Carbon Density (tC/ha)",
      "headers": ["District", "N", "Mean", "Std. Deviation", "Std. Error Mean"],
      "rows": [
        ["District A", "10", "4.824", "0.450", "0.142"],
        ["District B", "10", "3.820", "0.448", "0.142"]
      ]
    },
    "options": [
      "n = 15 plots",
      "n = 20 plots",
      "n = 30 plots",
      "n = 25 plots"
    ],
    "answerIndex": 3,
    "explanation": "Rearranging SE = SD / sqrt(n) gives sqrt(n) = SD / SE = 0.45 / 0.09 = 5, so n = 5^2 = 25 plots per district. Options A, B, and C fail to square the SD/SE ratio properly."
  },
  {
    "id": 178,
    "type": "mc",
    "caseId": "case16",
    "caseTitle": "Urban Tree Carbon Storage Across Two Hong Kong Districts",
    "caseStem": "An urban forestry team compares above-ground tree carbon density (tC/ha, continuous ratio) between an older greened district (District A) and a newly developed district (District B). Using GIS park polygons as a sampling frame, they randomly establish 10 independent circular plots in District A and 10 independent plots in District B (N = 20). A field assistant suggests saving time by measuring 10 large branches on a single mature banyan tree in each district instead. Shapiro-Wilk normality passes in both districts (Sig. > 0.30), so the team runs an independent-samples t-test in SPSS.",
    "topic": "inferential",
    "subtopic": "Choosing equal-variance row via Levene Sig. = .905",
    "lectureRef": "L5, Slides 69-78",
    "difficulty": "exam",
    "question": "From the SPSS Independent Samples Test output below, which row should be reported and what is the conclusion?",
    "table": {
      "caption": "Independent Samples Test (Tree Carbon Density, tC/ha)",
      "headers": ["Variance Row", "Levene F", "Levene Sig.", "t", "df", "Sig. (2-tailed)", "Mean Diff"],
      "rows": [
        ["Equal variances assumed", ".015", ".905", "5.003", "18", ".000", "1.004"],
        ["Equal variances not assumed", "", "", "5.003", "17.99", ".000", "1.004"]
      ]
    },
    "options": [
      "Bottom row (df = 17.99), since Levene Sig. = .905 > 0.05.",
      "Top row (df = 18); no difference because Levene Sig. = .905.",
      "Top row (t18 = 5.00, P < 0.001); District A exceeds B.",
      "Bottom row (t = 5.00, P = 0.000); variances are unequal."
    ],
    "answerIndex": 2,
    "explanation": "Levene's Sig. = .905 (> 0.05) confirms equal variances, so read the top row ('Equal variances assumed'): t18 = 5.00, P < 0.001, Mean Diff = +1.004 tC/ha (District A higher). Option A reverses Levene's rule; Option B confuses Levene's P with the t-test P; Option D prints literal P = 0.000 and reverses Levene."
  },
  {
    "id": 179,
    "type": "mc",
    "caseId": "case16",
    "caseTitle": "Urban Tree Carbon Storage Across Two Hong Kong Districts",
    "caseStem": "An urban forestry team compares above-ground tree carbon density (tC/ha, continuous ratio) between an older greened district (District A) and a newly developed district (District B). Using GIS park polygons as a sampling frame, they randomly establish 10 independent circular plots in District A and 10 independent plots in District B (N = 20). A field assistant suggests saving time by measuring 10 large branches on a single mature banyan tree in each district instead. Shapiro-Wilk normality passes in both districts (Sig. > 0.30), so the team runs an independent-samples t-test in SPSS.",
    "topic": "inferential",
    "subtopic": "Independent-samples t-test df formula",
    "lectureRef": "L5, Slides 65-72",
    "difficulty": "apply",
    "question": "Why does the top row report df = 18 rather than df = 9 or df = 19?",
    "options": [
      "Because two plots were dropped for failing normality.",
      "Because independent t-tests use df = n1 + n2 - 2.",
      "Because paired plots use df = N - 2 across districts.",
      "Because Levene's test subtracts 2 from sample size."
    ],
    "answerIndex": 1,
    "explanation": "An independent-samples t-test with equal variances has df = n1 + n2 - 2 = 10 + 10 - 2 = 18 (1 df lost per group mean estimated). Option A invents dropped plots; Option C describes paired designs (which use n_pairs - 1 = 9); Option D misattributes df to Levene's test."
  },
  {
    "id": 180,
    "type": "mc",
    "caseId": "case16",
    "caseTitle": "Urban Tree Carbon Storage Across Two Hong Kong Districts",
    "caseStem": "An urban forestry team compares above-ground tree carbon density (tC/ha, continuous ratio) between an older greened district (District A) and a newly developed district (District B). Using GIS park polygons as a sampling frame, they randomly establish 10 independent circular plots in District A and 10 independent plots in District B (N = 20). A field assistant suggests saving time by measuring 10 large branches on a single mature banyan tree in each district instead. Shapiro-Wilk normality passes in both districts (Sig. > 0.30), so the team runs an independent-samples t-test in SPSS.",
    "topic": "concepts",
    "subtopic": "Switching to Welch's row when Levene fails",
    "lectureRef": "L5, Slides 74-78",
    "difficulty": "exam",
    "question": "If District B had been much more variable so that Levene's Sig. dropped to .008 while normality still held, how should the analysis change?",
    "options": [
      "Use Welch's bottom row with adjusted fractional df.",
      "Switch immediately to a paired-samples t-test (df = 9).",
      "Keep the top row because both districts have n = 10.",
      "Run a Chi-squared test on the mean carbon densities."
    ],
    "answerIndex": 0,
    "explanation": "When normality holds for 2 independent groups but Levene's Sig. <= 0.05 (unequal variances), the decision tree selects Welch's t-test ('Equal variances not assumed', bottom SPSS row with fractional df). Option B uses a paired test; Option C ignores Levene; Option D uses Chi-squared on continuous means."
  },

  // =========================================================================
  // CASE 17: Vegan Diet Choice and Gender Survey (IDs 181-185)
  // =========================================================================
  {
    "id": 181,
    "type": "mc",
    "caseId": "case17",
    "caseTitle": "Vegan Diet Adoption and Gender Survey",
    "caseStem": "A sustainable-food researcher examines whether following a vegan diet (Yes / No, nominal binary) is associated with respondent gender (Male / Female, nominal binary) in Hong Kong. Eighty respondents (40 Male, 40 Female; N = 80) were recruited outside a weekend vegetarian food festival in Wan Chai, yielding 16 vegans and 64 non-vegans overall. The researcher runs a 2 x 2 Chi-squared contingency analysis in SPSS, which prints Pearson Chi-Square, Continuity Correction, and Fisher's Exact Test rows.",
    "topic": "concepts",
    "subtopic": "2 x 2 contingency table df and test choice",
    "lectureRef": "L5, Slides 106-116",
    "difficulty": "apply",
    "question": "Why does this 2 x 2 gender-by-diet table have df = 1 in the Pearson Chi-Square test?",
    "options": [
      "Because there is 1 categorical response variable in SPSS.",
      "Because 1 of the 4 cells is used as the reference group.",
      "Because df = r + c - 3 for any binary survey table.",
      "Because df = (r - 1)(c - 1) = (2 - 1)(2 - 1) = 1."
    ],
    "answerIndex": 3,
    "explanation": "Contingency table degrees of freedom equal (r - 1)(c - 1) = (2 - 1)(2 - 1) = 1. Options A, B, and C give incorrect derivations of contingency-table df."
  },
  {
    "id": 182,
    "type": "mc",
    "caseId": "case17",
    "caseTitle": "Vegan Diet Adoption and Gender Survey",
    "caseStem": "A sustainable-food researcher examines whether following a vegan diet (Yes / No, nominal binary) is associated with respondent gender (Male / Female, nominal binary) in Hong Kong. Eighty respondents (40 Male, 40 Female; N = 80) were recruited outside a weekend vegetarian food festival in Wan Chai, yielding 16 vegans and 64 non-vegans overall. The researcher runs a 2 x 2 Chi-squared contingency analysis in SPSS, which prints Pearson Chi-Square, Continuity Correction, and Fisher's Exact Test rows.",
    "topic": "descriptive",
    "subtopic": "Computing minimum expected count in a 2 x 2 table",
    "lectureRef": "L5, Slides 110-116",
    "difficulty": "exam",
    "question": "From the observed 2 x 2 crosstab below (N = 80), what is the minimum expected cell count under H0 of independence?",
    "table": {
      "caption": "Gender x Vegan Diet Crosstabulation (N = 80)",
      "headers": ["Gender", "Vegan (Yes)", "Non-Vegan (No)", "Row Total"],
      "rows": [
        ["Male", "6", "34", "40"],
        ["Female", "10", "30", "40"],
        ["Column Total", "16", "64", "80"]
      ]
    },
    "options": [
      "6.00 respondents",
      "10.00 respondents",
      "8.00 respondents",
      "12.00 respondents"
    ],
    "answerIndex": 2,
    "explanation": "The smallest expected count occurs in the Vegan column: E = (Row Total x Column Total) / N = (40 x 16) / 80 = 8.00 respondents (for both Male-Vegan and Female-Vegan). Option A is the observed Male-Vegan count (6); Option B is observed Female-Vegan (10); Option D miscomputes the ratio."
  },
  {
    "id": 183,
    "type": "mc",
    "caseId": "case17",
    "caseTitle": "Vegan Diet Adoption and Gender Survey",
    "caseStem": "A sustainable-food researcher examines whether following a vegan diet (Yes / No, nominal binary) is associated with respondent gender (Male / Female, nominal binary) in Hong Kong. Eighty respondents (40 Male, 40 Female; N = 80) were recruited outside a weekend vegetarian food festival in Wan Chai, yielding 16 vegans and 64 non-vegans overall. The researcher runs a 2 x 2 Chi-squared contingency analysis in SPSS, which prints Pearson Chi-Square, Continuity Correction, and Fisher's Exact Test rows.",
    "topic": "inferential",
    "subtopic": "Choosing Pearson Chi-Square vs Fisher's Exact in SPSS",
    "lectureRef": "L5, Slides 114-119",
    "difficulty": "exam",
    "question": "Based on the SPSS Chi-Square Tests output below, which row is standard to report and what is the conclusion?",
    "table": {
      "caption": "Chi-Square Tests (0 cells [0.0%] have expected count < 5; minimum expected count is 8.00)",
      "headers": ["Test", "Value", "df", "Asymp. Sig. (2-sided)", "Exact Sig. (2-sided)"],
      "rows": [
        ["Pearson Chi-Square", "1.364", "1", ".243", ""],
        ["Continuity Correction", ".882", "1", ".348", ""],
        ["Fisher's Exact Test", "", "", "", ".352"]
      ]
    },
    "options": [
      "Pearson Chi-Square (1.36, df = 1, P = 0.243); no link.",
      "Pearson Chi-Square (1.36, df = 1, P = 0.243); significant.",
      "Continuity Correction (0.88, P = 0.348); significant link.",
      "Fisher's Exact Test (P = 0.352), since min expected is 8."
    ],
    "answerIndex": 0,
    "explanation": "Because 0 cells have expected count < 5 (min expected = 8.00 >= 5), the Pearson Chi-Square row is valid: chi-square = 1.36, df = 1, P = 0.243 (> 0.05), showing no significant association between gender and vegan diet. Options B and C misclassify P > 0.05 as significant; Option D unnecessarily switches to Fisher's Exact."
  },
  {
    "id": 184,
    "type": "mc",
    "caseId": "case17",
    "caseTitle": "Vegan Diet Adoption and Gender Survey",
    "caseStem": "A sustainable-food researcher examines whether following a vegan diet (Yes / No, nominal binary) is associated with respondent gender (Male / Female, nominal binary) in Hong Kong. Eighty respondents (40 Male, 40 Female; N = 80) were recruited outside a weekend vegetarian food festival in Wan Chai, yielding 16 vegans and 64 non-vegans overall. The researcher runs a 2 x 2 Chi-squared contingency analysis in SPSS, which prints Pearson Chi-Square, Continuity Correction, and Fisher's Exact Test rows.",
    "topic": "inferential",
    "subtopic": "When to switch from Pearson Chi-Square to Fisher's Exact",
    "lectureRef": "L5, Slide 109",
    "difficulty": "exam",
    "question": "Under what table condition would you switch from the Pearson Chi-Square row to Fisher's Exact Test in a 2 x 2 analysis?",
    "options": [
      "When Pearson Chi-Square Sig. exceeds the 0.05 threshold.",
      "When Male and Female row totals are unequal (e.g. 50 vs 30).",
      "When total sample size N exceeds 80 survey respondents.",
      "When at least one cell has an expected count below 5."
    ],
    "answerIndex": 3,
    "explanation": "Pearson Chi-Square requires expected cell counts >= 5; if any cell in a 2 x 2 table has expected count < 5, Fisher's Exact Test is used instead. Options A, B, and C do not violate Pearson Chi-Square assumptions."
  },
  {
    "id": 185,
    "type": "mc",
    "caseId": "case17",
    "caseTitle": "Vegan Diet Adoption and Gender Survey",
    "caseStem": "A sustainable-food researcher examines whether following a vegan diet (Yes / No, nominal binary) is associated with respondent gender (Male / Female, nominal binary) in Hong Kong. Eighty respondents (40 Male, 40 Female; N = 80) were recruited outside a weekend vegetarian food festival in Wan Chai, yielding 16 vegans and 64 non-vegans overall. The researcher runs a 2 x 2 Chi-squared contingency analysis in SPSS, which prints Pearson Chi-Square, Continuity Correction, and Fisher's Exact Test rows.",
    "topic": "sampling",
    "subtopic": "Location bias from sampling outside a vegetarian festival",
    "lectureRef": "L3, Slides 81-86",
    "difficulty": "apply",
    "question": "Why is the observed 20% vegan share (16 / 80) unlikely to represent Hong Kong's general population?",
    "options": [
      "Chi-squared surveys underestimate minority diet groups.",
      "Festival recruiting creates venue selection bias.",
      "Sampling 40 men and 40 women distorts diet proportions.",
      "A sample of N = 80 does not estimate binary percentages."
    ],
    "answerIndex": 1,
    "explanation": "Recruiting pedestrians outside a vegetarian food festival is convenience sampling at a venue that strongly attracts vegans, inflating the observed proportion via selection bias. Options A, C, and D misidentify the cause of bias."
  },

  // =========================================================================
  // CASE 18: Household Waste Resurvey After Campaign (IDs 186-190)
  // =========================================================================
  {
    "id": 186,
    "type": "mc",
    "caseId": "case18",
    "caseTitle": "Household Waste Resurvey After a Community Recycling Campaign",
    "caseStem": "An estate management office evaluates a one-month recycling campaign by weighing weekly household waste (kg, continuous ratio) from the exact same 52 randomly selected flats before and after the campaign. No control estate is monitored. Two flats moved out before the post-campaign weigh-in, leaving 50 complete before-and-after pairs (N = 50). The office runs a paired-samples t-test in SPSS, which prints both a 'Paired Samples Correlations' table (r = .163, Sig. = .260) and a 'Paired Samples Test' table (t = .226, df = 49, Sig. = .822).",
    "topic": "sampling",
    "subtopic": "Before-and-after design classification and attrition",
    "lectureRef": "L3, Slides 43-47; L5, Slides 54-56",
    "difficulty": "apply",
    "question": "Under Kumar (2011) contact-frequency categories, what study design is this and how are the 2 moved-out flats handled in the paired test?",
    "options": [
      "Cross-sectional design; keep the 2 pre-campaign weights.",
      "Longitudinal design; impute zeros for the 2 moved flats.",
      "Before-and-after; drop the 2 incomplete pairs.",
      "True experimental design; treat the 2 flats as controls."
    ],
    "answerIndex": 2,
    "explanation": "Measuring the same population twice (pre- and post-campaign) is a before-and-after study. A paired t-test requires complete before-and-after differences, so the 2 flats lacking post-campaign weights are excluded, leaving 50 complete pairs. Option A has 1 contact; Option B has 3+ contacts; Option D lacks a randomized control group."
  },
  {
    "id": 187,
    "type": "mc",
    "caseId": "case18",
    "caseTitle": "Household Waste Resurvey After a Community Recycling Campaign",
    "caseStem": "An estate management office evaluates a one-month recycling campaign by weighing weekly household waste (kg, continuous ratio) from the exact same 52 randomly selected flats before and after the campaign. No control estate is monitored. Two flats moved out before the post-campaign weigh-in, leaving 50 complete before-and-after pairs (N = 50). The office runs a paired-samples t-test in SPSS, which prints both a 'Paired Samples Correlations' table (r = .163, Sig. = .260) and a 'Paired Samples Test' table (t = .226, df = 49, Sig. = .822).",
    "topic": "inferential",
    "subtopic": "Paired t-test degrees of freedom after attrition",
    "lectureRef": "L5, Slides 54-61",
    "difficulty": "exam",
    "question": "From the Paired Samples Statistics summary below, why does the paired t-test report df = 49 instead of 51, 98, or 100?",
    "table": {
      "caption": "Paired Samples Statistics (Weekly Waste, kg)",
      "headers": ["Period", "Mean", "N", "Std. Deviation", "Std. Error Mean"],
      "rows": [
        ["Before Campaign", "7.42", "50", "1.65", "0.233"],
        ["After Campaign", "7.35", "50", "1.70", "0.240"]
      ]
    },
    "options": [
      "It runs a one-sample t-test on 50 differences (50 - 1).",
      "It subtracts 3 for the two dropped flats plus one mean.",
      "It uses independent-group df on 25 flats per period.",
      "It drops the highest and lowest waste pair from 52 flats."
    ],
    "answerIndex": 0,
    "explanation": "A paired-samples t-test computes 1 difference (Before - After) per complete pair (50 pairs) and runs a one-sample t-test on those 50 differences, giving df = n_pairs - 1 = 50 - 1 = 49. Options B, C, and D invent wrong df rules."
  },
  {
    "id": 188,
    "type": "mc",
    "caseId": "case18",
    "caseTitle": "Household Waste Resurvey After a Community Recycling Campaign",
    "caseStem": "An estate management office evaluates a one-month recycling campaign by weighing weekly household waste (kg, continuous ratio) from the exact same 52 randomly selected flats before and after the campaign. No control estate is monitored. Two flats moved out before the post-campaign weigh-in, leaving 50 complete before-and-after pairs (N = 50). The office runs a paired-samples t-test in SPSS, which prints both a 'Paired Samples Correlations' table (r = .163, Sig. = .260) and a 'Paired Samples Test' table (t = .226, df = 49, Sig. = .822).",
    "topic": "inferential",
    "subtopic": "SPSS trap: Paired Samples Correlations Sig. vs Paired Test Sig.",
    "lectureRef": "L5, Slides 54-61; L8 Lab",
    "difficulty": "exam",
    "question": "Examine the two SPSS tables below. A student reports 'P = 0.260' as the test of whether household waste changed after the campaign. What error did the student make?",
    "table": {
      "caption": "SPSS Paired Samples Output (N = 50 Pairs)",
      "headers": ["SPSS Table", "Statistic", "df", "Sig. (2-tailed)"],
      "rows": [
        ["Paired Samples Correlations", "r = .163", "-", ".260"],
        ["Paired Samples Test (Before - After)", "t = .226", "49", ".822"]
      ]
    },
    "options": [
      "P = 0.260 is a one-tailed value and must be doubled.",
      "P = 0.260 tests Levene's equal-variance assumption.",
      "The student should report t = .226 as the P-value.",
      "Sig. = .260 is correlation; the test P is .822."
    ],
    "answerIndex": 3,
    "explanation": "SPSS prints 'Paired Samples Correlations' (Sig. = .260) right above 'Paired Samples Test' (Sig. = .822). The before-after mean difference test is in the Paired Samples Test table (t49 = 0.226, P = 0.822). Options A, B, and C misidentify the two tables."
  },
  {
    "id": 189,
    "type": "mc",
    "caseId": "case18",
    "caseTitle": "Household Waste Resurvey After a Community Recycling Campaign",
    "caseStem": "An estate management office evaluates a one-month recycling campaign by weighing weekly household waste (kg, continuous ratio) from the exact same 52 randomly selected flats before and after the campaign. No control estate is monitored. Two flats moved out before the post-campaign weigh-in, leaving 50 complete before-and-after pairs (N = 50). The office runs a paired-samples t-test in SPSS, which prints both a 'Paired Samples Correlations' table (r = .163, Sig. = .260) and a 'Paired Samples Test' table (t = .226, df = 49, Sig. = .822).",
    "topic": "concepts",
    "subtopic": "Checking normality on paired differences",
    "lectureRef": "L5, Slides 54-61; L6, Slide 4",
    "difficulty": "exam",
    "question": "Before running this paired-samples t-test, on which variable must Shapiro-Wilk normality be checked?",
    "options": [
      "The 100 pooled raw before-and-after waste weights.",
      "The 50 before-minus-after waste differences.",
      "The 52 pre-campaign baseline weights alone.",
      "The 50 post-campaign weights divided by 50."
    ],
    "answerIndex": 1,
    "explanation": "Because a paired-samples t-test reduces each pair to one difference (Before - After) and runs a one-sample t-test on those differences, normality is checked on the 50 paired differences (decision tree: 2 means -> Paired -> Calculate difference -> Normal?). Options A, C, and D test the wrong variable."
  },
  {
    "id": 190,
    "type": "mc",
    "caseId": "case18",
    "caseTitle": "Household Waste Resurvey After a Community Recycling Campaign",
    "caseStem": "An estate management office evaluates a one-month recycling campaign by weighing weekly household waste (kg, continuous ratio) from the exact same 52 randomly selected flats before and after the campaign. No control estate is monitored. Two flats moved out before the post-campaign weigh-in, leaving 50 complete before-and-after pairs (N = 50). The office runs a paired-samples t-test in SPSS, which prints both a 'Paired Samples Correlations' table (r = .163, Sig. = .260) and a 'Paired Samples Test' table (t = .226, df = 49, Sig. = .822).",
    "topic": "concepts",
    "subtopic": "Accurate wording for non-significant paired-t result",
    "lectureRef": "L4, Slides 86-102; L5, Slide 61",
    "difficulty": "exam",
    "question": "Which report sentence accurately summarizes the paired-samples t-test result (t49 = 0.226, P = 0.822)?",
    "options": [
      "The campaign proved zero waste reduction in the flats.",
      "There is an 82.2% chance the campaign had zero effect.",
      "No significant change was found (t49 = 0.23, P = 0.82).",
      "Waste dropped significantly by 0.226 kg (df = 49, P = 0.82)."
    ],
    "answerIndex": 2,
    "explanation": "With P = 0.822 (> 0.05), we fail to reject H0 and report that no statistically significant change in weekly waste was detected (t49 = 0.23, P = 0.82). Option A equates non-significance with proving H0; Option B misreads P as P(H0 | Data); Option D confuses t with kg and calls P = 0.82 significant."
  },

  // =========================================================================
  // CASE 19: Proportion of Vegetarian Meals Across Faculties (IDs 191-195)
  // =========================================================================
  {
    "id": 191,
    "type": "mc",
    "caseId": "case19",
    "caseTitle": "Proportion of Vegetarian Meals Among University Students",
    "caseStem": "A campus sustainability study compares the proportion of weekly meals that are vegetarian (continuous values strictly between 0 and 1) between Environmental Science students (n = 20) and Business students (n = 20; total N = 40). Each student logs every meal in a diary for 4 consecutive weeks to track dietary habits. Because the response is bounded between 0 and 1 and variance shrinks sharply in the Business group (whose mean sits near 0.14), the researcher selects a Generalized Linear Model instead of an independent-samples t-test.",
    "topic": "concepts",
    "subtopic": "Beta distribution and Logit link for proportions",
    "lectureRef": "L4, Slide 61; L6, Slides 62-66",
    "difficulty": "apply",
    "question": "Which GzLM distribution and canonical link function match continuous proportions strictly between 0 and 1?",
    "options": [
      "Beta distribution with a Logit link",
      "Poisson distribution with a Log link",
      "Gamma distribution with a Negative inverse link",
      "Normal distribution with an Identity link"
    ],
    "answerIndex": 0,
    "explanation": "Continuous proportions bounded between 0 and 1 follow the Beta distribution with a Logit link function (Lecture 6, Slide 66). Option B fits non-negative integer counts; Option C fits positive reals > 0; Option D assumes unbounded normal responses."
  },
  {
    "id": 192,
    "type": "mc",
    "caseId": "case19",
    "caseTitle": "Proportion of Vegetarian Meals Among University Students",
    "caseStem": "A campus sustainability study compares the proportion of weekly meals that are vegetarian (continuous values strictly between 0 and 1) between Environmental Science students (n = 20) and Business students (n = 20; total N = 40). Each student logs every meal in a diary for 4 consecutive weeks to track dietary habits. Because the response is bounded between 0 and 1 and variance shrinks sharply in the Business group (whose mean sits near 0.14), the researcher selects a Generalized Linear Model instead of an independent-samples t-test.",
    "topic": "concepts",
    "subtopic": "Beta variance behavior near boundaries 0 and 1",
    "lectureRef": "L4, Slides 61-68",
    "difficulty": "exam",
    "question": "How does variance behave in a Beta distribution compared to a Normal distribution?",
    "options": [
      "Beta variance is unrelated to the mean across 0 to 1.",
      "Beta variance rises indefinitely as the mean nears 1.",
      "Beta variance peaks near 0 and 1, shrinking at 0.5.",
      "Beta variance shrinks near 0/1; Gaussian is unrelated."
    ],
    "answerIndex": 3,
    "explanation": "Lecture 4 notes that the Normal distribution is the only one whose variance is independent of the mean; in Beta (and Binomial) distributions, variance is lower near boundaries 0 and 1 and larger toward the middle (0.5). Options A, B, and C misstate the variance-mean relationship."
  },
  {
    "id": 193,
    "type": "mc",
    "caseId": "case19",
    "caseTitle": "Proportion of Vegetarian Meals Among University Students",
    "caseStem": "A campus sustainability study compares the proportion of weekly meals that are vegetarian (continuous values strictly between 0 and 1) between Environmental Science students (n = 20) and Business students (n = 20; total N = 40). Each student logs every meal in a diary for 4 consecutive weeks to track dietary habits. Because the response is bounded between 0 and 1 and variance shrinks sharply in the Business group (whose mean sits near 0.14), the researcher selects a Generalized Linear Model instead of an independent-samples t-test.",
    "topic": "descriptive",
    "subtopic": "Comparing group variances from SD table",
    "lectureRef": "L4, Slides 40-44, 61",
    "difficulty": "exam",
    "question": "From the Descriptives table below, how many times larger is the sample variance of Environmental Science students than that of Business students?",
    "table": {
      "caption": "Descriptives: Weekly Vegetarian Meal Proportion (0 to 1)",
      "headers": ["Faculty", "N", "Mean", "Std. Deviation"],
      "rows": [
        ["Environmental Science", "20", "0.42", "0.16"],
        ["Business", "20", "0.14", "0.08"]
      ]
    },
    "options": [
      "2.0 times larger",
      "3.0 times larger",
      "4.0 times larger",
      "1.5 times larger"
    ],
    "answerIndex": 2,
    "explanation": "Sample variance is SD^2: EnvSci variance = 0.16^2 = 0.0256 and Business variance = 0.08^2 = 0.0064. Ratio = 0.0256 / 0.0064 = 4.0 times larger (since SD is 2x larger, variance is 2^2 = 4x larger). Option A divides SDs (2.0) instead of variances; Option B divides Means (0.42/0.14 = 3.0); Option D miscomputes."
  },
  {
    "id": 194,
    "type": "mc",
    "caseId": "case19",
    "caseTitle": "Proportion of Vegetarian Meals Among University Students",
    "caseStem": "A campus sustainability study compares the proportion of weekly meals that are vegetarian (continuous values strictly between 0 and 1) between Environmental Science students (n = 20) and Business students (n = 20; total N = 40). Each student logs every meal in a diary for 4 consecutive weeks to track dietary habits. Because the response is bounded between 0 and 1 and variance shrinks sharply in the Business group (whose mean sits near 0.14), the researcher selects a Generalized Linear Model instead of an independent-samples t-test.",
    "topic": "inferential",
    "subtopic": "Interpreting GzLM Tests of Model Effects for 2 groups",
    "lectureRef": "L6, Slides 84-89",
    "difficulty": "exam",
    "question": "From the GzLM Tests of Model Effects table below, which conclusion accurately reports the faculty comparison?",
    "table": {
      "caption": "Tests of Model Effects (Type III) - Beta GzLM, Logit Link",
      "headers": ["Source", "Wald Chi-Square", "df", "Sig."],
      "rows": [
        ["(Intercept)", "14.220", "1", ".000"],
        ["Faculty", "11.840", "1", ".001"]
      ]
    },
    "options": [
      "No difference exists because Faculty has df = 1.",
      "EnvSci is higher (Wald = 11.84, P = 0.001).",
      "Read (Intercept) Wald = 14.22 to compare both faculties.",
      "GzLM proves Environmental Science courses cause veganism."
    ],
    "answerIndex": 1,
    "explanation": "The Faculty row in Tests of Model Effects gives Wald chi-square = 11.84, df = 1, P = 0.001 (<= 0.05), confirming Environmental Science students have a significantly higher vegetarian meal proportion (0.42 vs 0.14). Option A misreads df = 1 (expected for 2 groups); Option C reads the intercept; Option D overclaims causation."
  },
  {
    "id": 195,
    "type": "mc",
    "caseId": "case19",
    "caseTitle": "Proportion of Vegetarian Meals Among University Students",
    "caseStem": "A campus sustainability study compares the proportion of weekly meals that are vegetarian (continuous values strictly between 0 and 1) between Environmental Science students (n = 20) and Business students (n = 20; total N = 40). Each student logs every meal in a diary for 4 consecutive weeks to track dietary habits. Because the response is bounded between 0 and 1 and variance shrinks sharply in the Business group (whose mean sits near 0.14), the researcher selects a Generalized Linear Model instead of an independent-samples t-test.",
    "topic": "sampling",
    "subtopic": "Conditioning effect in repeated weekly diaries",
    "lectureRef": "L3, Slides 43-47",
    "difficulty": "apply",
    "question": "Having the exact same 40 students log meals across 4 consecutive weeks creates a longitudinal design. What respondent artifact may bias Weeks 3 and 4?",
    "options": [
      "Periodic bias from a fixed 7-day calendar cycle.",
      "Conditioning effect from repeated self-monitoring.",
      "Snowball bias from students referring classmates.",
      "Sampling error shrinking the variance to zero."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 3 highlights the conditioning effect in longitudinal studies (3+ contacts): repeated questioning or self-tracking makes participants more aware of the topic and alters their subsequent behavior or answers. Options A, C, and D describe unrelated concepts."
  },

  // =========================================================================
  // CASE 20: Dissertation Proposal Critique (IDs 196-200)
  // =========================================================================
  {
    "id": 196,
    "type": "mc",
    "caseId": "case20",
    "caseTitle": "Dissertation Proposal Critique: Urban Wetland Restoration",
    "caseStem": "An MSc student drafts a quantitative research proposal on Hong Kong Wetland Park restoration. Her reference list mixes a peer-reviewed journal paper, a WWF technical report, a Wikipedia article on constructed wetlands, and ENVM7015 Lecture 4 slides. In the Introduction, she pastes a screenshot of a land-use map directly from Lam (2022) with 'Source: Lam (2022)' underneath. To survey general weekend park visitors, she proposes snowball sampling, and her Stage 1 methodology table lists target population, sampling plan, sample size (N = 60), and response variable (bird richness), but omits explanatory variables.",
    "topic": "citation",
    "subtopic": "Auditing reference quality hierarchy in a proposal",
    "lectureRef": "L2, Slide 41",
    "difficulty": "exam",
    "question": "From the proposal's draft source table below, which sources are NOT acceptable as scientific references under ENVM7015 Lecture 2 rules?",
    "table": {
      "caption": "Draft Proposal Reference Sources",
      "headers": ["Code", "Source Type", "Title"],
      "rows": [
        ["R1", "Peer-reviewed journal", "Waterbird foraging in HK wetlands (2024)"],
        ["R2", "Published NGO report", "WWF HK Mai Po Management Review (2023)"],
        ["R3", "Online encyclopedia", "Wikipedia: Constructed wetland (2026)"],
        ["R4", "Course handout", "ENVM7015 Lecture 4 Slides (2026)"]
      ]
    },
    "options": [
      "R2 (NGO report) and R3 (Wikipedia)",
      "R1 (journal) and R4 (lecture slides)",
      "R3 (Wikipedia) alone; R4 is valid",
      "R3 (Wikipedia) and R4 (lecture slides)"
    ],
    "answerIndex": 3,
    "explanation": "Lecture 2 (Slide 41) specifies that peer-reviewed journal papers (R1) and published NGO/government reports (R2) are acceptable scientific references, whereas news articles, Wikipedia (R3), and course lecture handouts/slides (R4) are not acceptable. Options A, B, and C misclassify R2 or R4."
  },
  {
    "id": 197,
    "type": "mc",
    "caseId": "case20",
    "caseTitle": "Dissertation Proposal Critique: Urban Wetland Restoration",
    "caseStem": "An MSc student drafts a quantitative research proposal on Hong Kong Wetland Park restoration. Her reference list mixes a peer-reviewed journal paper, a WWF technical report, a Wikipedia article on constructed wetlands, and ENVM7015 Lecture 4 slides. In the Introduction, she pastes a screenshot of a land-use map directly from Lam (2022) with 'Source: Lam (2022)' underneath. To survey general weekend park visitors, she proposes snowball sampling, and her Stage 1 methodology table lists target population, sampling plan, sample size (N = 60), and response variable (bird richness), but omits explanatory variables.",
    "topic": "citation",
    "subtopic": "Pasting published figures directly vs redrawing",
    "lectureRef": "L1, Slides 58-63",
    "difficulty": "exam",
    "question": "Why does pasting a screenshot of Lam's (2022) land-use map into the Introduction violate ENVM7015 guidelines despite the caption credit?",
    "options": [
      "Direct copying is improper; redraw or digitize and cite.",
      "Maps are exempt from citation when placed in Introductions.",
      "Caption credits require the citation-sequence number [1].",
      "Pasting a map counts as collusion with the journal author."
    ],
    "answerIndex": 0,
    "explanation": "Lecture 1 warns that copying figures or tables directly from published papers is improper even with a citation; students should recreate or digitize the figure themselves and acknowledge the source. Options B, C, and D misstate course integrity rules."
  },
  {
    "id": 198,
    "type": "mc",
    "caseId": "case20",
    "caseTitle": "Dissertation Proposal Critique: Urban Wetland Restoration",
    "caseStem": "An MSc student drafts a quantitative research proposal on Hong Kong Wetland Park restoration. Her reference list mixes a peer-reviewed journal paper, a WWF technical report, a Wikipedia article on constructed wetlands, and ENVM7015 Lecture 4 slides. In the Introduction, she pastes a screenshot of a land-use map directly from Lam (2022) with 'Source: Lam (2022)' underneath. To survey general weekend park visitors, she proposes snowball sampling, and her Stage 1 methodology table lists target population, sampling plan, sample size (N = 60), and response variable (bird richness), but omits explanatory variables.",
    "topic": "sampling",
    "subtopic": "Critiquing mismatched snowball sampling for park visitors",
    "lectureRef": "L3, Slides 74-86; L9, Slides 24-28",
    "difficulty": "exam",
    "question": "Why is snowball sampling a poor fit for surveying general weekend visitors at Hong Kong Wetland Park?",
    "options": [
      "Snowball sampling requires a complete visitor registry first.",
      "Snowball sampling is strictly for experimental control groups.",
      "Snowball is for hidden groups; use stratified or systematic.",
      "Snowball sampling forces total N to remain below 30."
    ],
    "answerIndex": 2,
    "explanation": "Snowball sampling is designed for hidden or hard-to-reach populations (e.g., illegal traders). Weekend visitors entering a public park gate are accessible and better sampled using systematic or stratified random sampling across time slots. Options A, B, and D misstate snowball sampling."
  },
  {
    "id": 199,
    "type": "mc",
    "caseId": "case20",
    "caseTitle": "Dissertation Proposal Critique: Urban Wetland Restoration",
    "caseStem": "An MSc student drafts a quantitative research proposal on Hong Kong Wetland Park restoration. Her reference list mixes a peer-reviewed journal paper, a WWF technical report, a Wikipedia article on constructed wetlands, and ENVM7015 Lecture 4 slides. In the Introduction, she pastes a screenshot of a land-use map directly from Lam (2022) with 'Source: Lam (2022)' underneath. To survey general weekend park visitors, she proposes snowball sampling, and her Stage 1 methodology table lists target population, sampling plan, sample size (N = 60), and response variable (bird richness), but omits explanatory variables.",
    "topic": "sampling",
    "subtopic": "Stage 1 methodology checklist for reproducibility",
    "lectureRef": "L9, Slides 16-18",
    "difficulty": "exam",
    "question": "Inspect the Stage 1 methodology checklist below. Why can the supervisor NOT simulate a dataset or replicate this study yet?",
    "table": {
      "caption": "Submitted Stage 1 Methodology Checklist",
      "headers": ["Element", "Status in Proposal"],
      "rows": [
        ["Target population", "Included (weekend Wetland Park visitors & bird counts)"],
        ["Sampling plan & N", "Included (N = 60)"],
        ["Response variable", "Included (bird species richness, count)"],
        ["Explanatory variables & types", "Omitted"]
      ]
    },
    "options": [
      "Bird species richness is qualitative rather than quantitative.",
      "The proposal omitted the Turnitin similarity percentage.",
      "Sample size N = 60 is too small for any GzLM analysis.",
      "Explanatory variables and data types are still missing."
    ],
    "answerIndex": 3,
    "explanation": "Lecture 9 (Slide 18) requires five elements so another researcher (or instructor simulation) can reproduce the design: sampling plan, response variables, explanatory variables, sample size, and data types. Option A misclassifies counts; Option B is irrelevant to simulation; Option C invents an N > 60 rule."
  },
  {
    "id": 200,
    "type": "mc",
    "caseId": "case20",
    "caseTitle": "Dissertation Proposal Critique: Urban Wetland Restoration",
    "caseStem": "An MSc student drafts a quantitative research proposal on Hong Kong Wetland Park restoration. Her reference list mixes a peer-reviewed journal paper, a WWF technical report, a Wikipedia article on constructed wetlands, and ENVM7015 Lecture 4 slides. In the Introduction, she pastes a screenshot of a land-use map directly from Lam (2022) with 'Source: Lam (2022)' underneath. To survey general weekend park visitors, she proposes snowball sampling, and her Stage 1 methodology table lists target population, sampling plan, sample size (N = 60), and response variable (bird richness), but omits explanatory variables.",
    "topic": "concepts",
    "subtopic": "Methods vs Methodology and adapting Stage 2 tests",
    "lectureRef": "L9, Slides 10, 17, 25",
    "difficulty": "apply",
    "question": "If the student proposes a parametric test in Stage 1 but the actual bird-richness counts turn out non-normal in Stage 2, what should she do?",
    "options": [
      "Switch to an appropriate model (e.g., Poisson GzLM) and justify.",
      "Keep the Stage 1 parametric test to stay loyal to the plan.",
      "Delete skewed high counts until Shapiro-Wilk Sig. > 0.05.",
      "Switch to qualitative interviews because counts failed normality."
    ],
    "answerIndex": 0,
    "explanation": "Lecture 9 (Slides 10 & 25) explicitly instructs students that planned statistical analyses can and should change after exploring the real dataset ('Research does not always go as planned!'), documenting the rationale in Methodology. Option B violates assumptions; Option C fabricates/manipulates data; Option D abandons quantitative analysis unnecessarily."
  }
];
