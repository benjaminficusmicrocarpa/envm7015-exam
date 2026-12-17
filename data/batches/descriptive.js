export const DESCRIPTIVE_QUESTIONS = [
  {
    "id": 51,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Skewed distribution summary pairing",
    "lectureRef": "L4, Slides 24-39",
    "difficulty": "recall",
    "question": "A survey of monthly household income is strongly right-skewed with a few extreme high earners. Which pair of statistics best summarizes its center and spread?",
    "options": [
      "Arithmetic mean and standard deviation",
      "Median and interquartile range",
      "Range midpoint and sample variance",
      "Sample mode and standard error"
    ],
    "answerIndex": 1,
    "explanation": "Extreme outliers pull the arithmetic mean, variance, and standard deviation upward. The median and interquartile range (IQR) are resistant to skewness and outliers, making them the preferred pair. Mode ignores overall spread, and standard error measures precision of the mean rather than data spread."
  },
  {
    "id": 52,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Bessel's correction rationale",
    "lectureRef": "L4, Slides 38-44",
    "difficulty": "recall",
    "question": "In the sample variance formula s^2 = sum((xi - mean)^2) / (n - 1), why is the sum of squared deviations divided by (n - 1) rather than n?",
    "options": [
      "To prevent negative deviations from cancelling positive ones",
      "To convert the squared units back into original data units",
      "To remove the single largest outlier from the calculation",
      "To give an unbiased estimate of population dispersion"
    ],
    "answerIndex": 3,
    "explanation": "Dividing by (n - 1) is Bessel's correction, which corrects the downward bias when estimating population variance from a sample. Squaring (not dividing by n - 1) prevents cancellation; taking the square root converts back to original units; no outlier is removed."
  },
  {
    "id": 53,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Median and IQR calculation",
    "lectureRef": "L4, Slides 28-36",
    "difficulty": "apply",
    "question": "Nine air-monitoring stations recorded the sorted PM2.5 concentrations (ug/m3) below. Using the course percentile rule Position = k(N - 1)/100 + 1, what are the Median and IQR?",
    "table": {
      "caption": "Sorted PM2.5 Concentrations (ug/m3), N = 9",
      "headers": ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
      "rows": [
        ["12", "15", "18", "20", "24", "28", "32", "36", "45"]
      ]
    },
    "options": [
      "Median 24, IQR 14",
      "Median 24, IQR 15.25",
      "Median 24, IQR 16.5",
      "Median 24, IQR 18"
    ],
    "answerIndex": 0,
    "explanation": "With N = 9: Median position = 50(8)/100 + 1 = 5th value (24); Q1 position = 25(8)/100 + 1 = 3rd value (18); Q3 position = 75(8)/100 + 1 = 7th value (32). Thus IQR = 32 - 18 = 14. Distractor 15.25 uses k*N/100 without +1; 16.5 uses N instead of N - 1; 18 misreads Q3 at rank 8."
  },
  {
    "id": 54,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Percentile linear interpolation",
    "lectureRef": "L4, Slides 29-31",
    "difficulty": "apply",
    "question": "Eight stream samples yielded the sorted turbidity readings (NTU) below. Using Position = k(N - 1)/100 + 1 with linear interpolation, what is the 75th percentile (Q3)?",
    "table": {
      "caption": "Sorted Stream Turbidity (NTU), N = 8",
      "headers": ["1", "2", "3", "4", "5", "6", "7", "8"],
      "rows": [
        ["4", "6", "8", "10", "14", "18", "22", "30"]
      ]
    },
    "options": [
      "18.0 NTU",
      "20.0 NTU",
      "19.0 NTU",
      "21.0 NTU"
    ],
    "answerIndex": 2,
    "explanation": "Position = 75(8 - 1)/100 + 1 = 5.25 + 1 = 6.25. Interpolating between the 6th value (18) and 7th value (22) gives 18 + 0.25 x (22 - 18) = 19.0 NTU. Distractor 18.0 truncates to rank 6; 20.0 takes the midpoint of ranks 6 and 7; 21.0 uses k(N + 1)/100 = 6.75."
  },
  {
    "id": 55,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Sample variance and SD calculation",
    "lectureRef": "L4, Slides 40-44",
    "difficulty": "apply",
    "question": "Five coastal water samples gave dissolved oxygen readings (mg/L) of 4, 4, 8, 12, and 12. What are the sample variance (s^2) and sample standard deviation (s)?",
    "options": [
      "s^2 = 12.8, s = 3.58",
      "s^2 = 16.0, s = 4.00",
      "s^2 = 16.0, s = 8.00",
      "s^2 = 12.8, s = 6.40"
    ],
    "answerIndex": 1,
    "explanation": "Mean = 40/5 = 8. Squared deviations sum to 16 + 16 + 0 + 16 + 16 = 64. Dividing by n - 1 = 4 gives s^2 = 16.0 and s = sqrt(16.0) = 4.00. Distractor 12.8 / 3.58 divides by n = 5 instead of n - 1; 8.00 and 6.40 halve the variance instead of taking the square root."
  },
  {
    "id": 56,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Standard Error calculation",
    "lectureRef": "L5, Slides 33-38",
    "difficulty": "apply",
    "question": "A forestry survey measures canopy height across n = 16 trees and obtains a sample SD of 4.8 m. What is the Standard Error (SE) of the mean?",
    "options": [
      "0.60 m",
      "0.80 m",
      "1.60 m",
      "1.20 m"
    ],
    "answerIndex": 3,
    "explanation": "SE = SD / sqrt(n) = 4.8 / sqrt(16) = 4.8 / 4 = 1.20 m. Distractors 0.60, 0.80, and 1.60 result from dividing SD by 8, 6, or 3 instead of sqrt(16) = 4."
  },
  {
    "id": 57,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Histogram class count and width",
    "lectureRef": "L4, Slides 49-53",
    "difficulty": "apply",
    "question": "A soil survey collected N = 36 pH measurements with Min = 4.2 and Max = 7.8. Using ENVM7015 rules (# classes = sqrt(N); width = Range / # classes), what are the class count and width?",
    "options": [
      "6 classes; width = 0.60 pH",
      "6 classes; width = 1.30 pH",
      "9 classes; width = 0.40 pH",
      "5 classes; width = 0.72 pH"
    ],
    "answerIndex": 0,
    "explanation": "Number of classes = sqrt(36) = 6; Range = 7.8 - 4.2 = 3.6; Class width = 3.6 / 6 = 0.60 pH. Distractor 1.30 divides Max (7.8) by 6 instead of Range; 9 classes divides N by 4 instead of taking sqrt(N); 5 classes uses an incorrect class count."
  },
  {
    "id": 58,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Geometric mean calculation",
    "lectureRef": "L4, Slides 32-34",
    "difficulty": "apply",
    "question": "Three sediment samples yielded microplastic concentrations of 2, 8, and 32 particles/kg. What is the geometric mean of these three readings?",
    "options": [
      "14.0 particles/kg",
      "12.0 particles/kg",
      "8.0 particles/kg",
      "17.0 particles/kg"
    ],
    "answerIndex": 2,
    "explanation": "Geometric mean = (2 x 8 x 32)^(1/3) = 512^(1/3) = 8.0 particles/kg. Distractor 14.0 is the arithmetic mean (42/3); 17.0 is the range midpoint (2 + 32)/2; 12.0 averages the geometric and arithmetic means."
  },
  {
    "id": 59,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Geometric mean data constraints",
    "lectureRef": "L4, Slides 32-34",
    "difficulty": "apply",
    "question": "A student tries to compute the geometric mean of ten winter air temperatures (-2, 0, 1, 3, 4, 5, 6, 7, 8, 9 C). Why does this statistic fail on these data?",
    "options": [
      "Sample size N = 10 is too small for root extraction.",
      "It needs positive ratio data; zero collapses the product.",
      "Temperature data are skewed and require the sample mode.",
      "Interval data yield a geometric mean above the mean."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 4 notes that the geometric mean applies to positive ratio data only: multiplying by 0 forces the entire product to 0, and negative numbers break even-root extraction. Sample size 10 is fine for positive ratio data, and the geometric mean is never above the arithmetic mean."
  },
  {
    "id": 60,
    "type": "tf",
    "topic": "descriptive",
    "subtopic": "Deviations around mean and zero SD",
    "lectureRef": "L4, Slides 40-44",
    "difficulty": "apply",
    "question": "True or False: For any numeric sample, the raw deviations around the arithmetic mean sum to zero, and a sample standard deviation of zero implies every observation is identical.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. Positive and negative deviations from the arithmetic mean cancel out to 0 (which is why variance squares them), and s = 0 happens if and only if every value equals the mean."
  },
  {
    "id": 61,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Reverse calculation: SD and SE to n",
    "lectureRef": "L5, Slides 33-38",
    "difficulty": "exam",
    "question": "A mangrove report lists mean tree height = 3.40 m, sample SD = 1.80 m, and SE = 0.30 m, but omits the sample size n. What sample size was used?",
    "options": [
      "n = 18 trees",
      "n = 25 trees",
      "n = 30 trees",
      "n = 36 trees"
    ],
    "answerIndex": 3,
    "explanation": "Rearranging SE = SD / sqrt(n) gives sqrt(n) = SD / SE = 1.80 / 0.30 = 6, so n = 6^2 = 36 trees. Distractor 18 multiplies 6 by 3; 25 squares 5; 30 confuses SE = 0.30 with n = 30."
  },
  {
    "id": 62,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Effect of fixing an outlier on Mean vs Median",
    "lectureRef": "L4, Slides 24-36",
    "difficulty": "exam",
    "question": "Five stream nitrate readings (mg/L) were entered as 10, 12, 14, 16, and 48 (Mean = 20.0, Median = 14.0). Lab logs show 48 was a typo for 18. After correcting 48 to 18, what happens?",
    "options": [
      "Mean drops to 14.0; Median stays 14.0",
      "Mean drops to 14.0; Median drops to 12.0",
      "Mean drops to 16.0; Median stays 14.0",
      "Mean drops to 18.0; Median stays 14.0"
    ],
    "answerIndex": 0,
    "explanation": "Replacing 48 with 18 reduces the sum by 30 (from 100 to 70), so the new Mean = 70 / 5 = 14.0 mg/L. The sorted order remains 10, 12, 14, 16, 18, so the 3rd value (Median) stays 14.0 mg/L. Distractors miscompute the mean drop or wrongly shift the median."
  },
  {
    "id": 63,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Reverse histogram calculation",
    "lectureRef": "L4, Slides 49-53",
    "difficulty": "exam",
    "question": "A noise-level histogram has Min = 48.0 dB, Max = 80.0 dB, and class width = 4.0 dB, built strictly by ENVM7015 rules (# classes = sqrt(N); width = Range / # classes). What was N?",
    "options": [
      "N = 32 readings",
      "N = 64 readings",
      "N = 49 readings",
      "N = 81 readings"
    ],
    "answerIndex": 1,
    "explanation": "Range = 80.0 - 48.0 = 32.0 dB. Number of classes = Range / width = 32.0 / 4.0 = 8. Since # classes = sqrt(N), N = 8^2 = 64 readings. Distractor 32 stops at the range; 49 uses 7 classes; 81 uses 9 classes."
  },
  {
    "id": 64,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Spot the error: SE vs SD in SPSS Descriptives",
    "lectureRef": "L4, Slides 40-44; L5, Slides 33-38",
    "difficulty": "exam",
    "question": "From the SPSS output below, a student writes: 'Individual water samples varied by about 0.80 mg/L around the mean.' What is wrong with this sentence?",
    "table": {
      "caption": "SPSS Descriptives: Dissolved Oxygen (mg/L), N = 25",
      "headers": ["Mean", "Std. Error", "Median", "Variance", "Std. Deviation", "IQR"],
      "rows": [
        ["18.40", "0.80", "17.90", "16.00", "4.00", "5.20"]
      ]
    },
    "options": [
      "It should cite 16.00, which is the spread in mg/L.",
      "It should cite 5.20, which measures spread around the mean.",
      "It cites SE (0.80) instead of SD (4.00) for sample spread.",
      "It cites SE (0.80), which exceeds SD when N = 25."
    ],
    "answerIndex": 2,
    "explanation": "Standard Deviation (4.00 mg/L) describes how individual observations spread around the sample mean, whereas Standard Error (0.80 mg/L) describes the precision of the sample mean itself. Variance (16.00) is in squared units; IQR pairs with the median; SE is smaller than SD."
  },
  {
    "id": 65,
    "type": "mc",
    "topic": "descriptive",
    "subtopic": "Two-step IQR after dropping a sensor fault",
    "lectureRef": "L4, Slides 28-36",
    "difficulty": "exam",
    "question": "Eight unsorted turbidity readings (NTU) were logged below; lab QC flags 99 as a sensor fault to drop before analysis. Using k(N - 1)/100 + 1 on the remaining data, what are Median and IQR?",
    "table": {
      "caption": "Raw Turbidity Log (NTU), N = 8 before QC",
      "headers": ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"],
      "rows": [
        ["14", "8", "22", "6", "30", "10", "18", "99"]
      ]
    },
    "options": [
      "Median 14, IQR 12.5",
      "Median 14, IQR 14.0",
      "Median 14, IQR 10.0",
      "Median 14, IQR 11.0"
    ],
    "answerIndex": 3,
    "explanation": "After dropping 99, N = 7 sorted values are: 6, 8, 10, 14, 18, 22, 30. Median = 4th value (14). Q1 position = 25(6)/100 + 1 = 2.5 -> (8 + 10)/2 = 9.0. Q3 position = 75(6)/100 + 1 = 5.5 -> (18 + 22)/2 = 20.0. Thus IQR = 20.0 - 9.0 = 11.0. Distractor 14.0 uses ranks 2 and 6 (22 - 8); 10.0 uses 18 - 8; 12.5 mis-interpolates."
  },
  {
    "id": 66,
    "type": "tf",
    "topic": "descriptive",
    "subtopic": "Geometric vs arithmetic mean inequality",
    "lectureRef": "L4, Slides 32-34",
    "difficulty": "exam",
    "question": "True or False: For a right-skewed dataset of positive pollutant concentrations, the geometric mean is larger than the arithmetic mean because multiplying large values amplifies the upper tail.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. By the AM-GM inequality taught in Lecture 4, the geometric mean is always less than or equal to the arithmetic mean, and it is less pulled by extreme upper values than the arithmetic mean."
  }
];
