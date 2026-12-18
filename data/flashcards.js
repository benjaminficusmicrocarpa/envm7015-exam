export const FLASHCARD_CATEGORIES = [
  { id: 'all', label: 'All card types' },
  { id: 'trap', label: 'Face-plant traps' },
  { id: 'caveat', label: 'Nuances & caveats' },
  { id: 'spss', label: 'SPSS output traps' },
  { id: 'formula', label: 'Formulas & df' },
  { id: 'core', label: 'Core exam rules' }
];

export const FLASHCARDS = [
  // =========================================================================
  // 1. CITATION, PLAGIARISM & ACADEMIC WRITING (16 cards: FC1 - FC16)
  // =========================================================================
  {
    id: 'FC01',
    topic: 'citation',
    category: 'core',
    lectureRef: 'L1, Slides 74-78, 90',
    front: 'In the ENVM7015 Name-Year system, when do you use "et al." in-text, and is there a comma after "et al."?',
    back: 'Use "et al." for 3 or more authors right from the very first citation: (Ho et al. 2024). Do NOT put a comma after "et al." (that is APA style, not ENVM7015 style). For 2 authors, always list both surnames: (Yeung & Williams 2002) or (Yeung and Williams 2002).',
    caveat: 'In the Reference List (unlike in-text), list all authors of a 3-author paper rather than abbreviating to et al.'
  },
  {
    id: 'FC02',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slide 91; L10, Slide 26',
    front: 'When collapsing multiple years in-text like (AFCD 2016, 2022) or (Chan et al. 2020, 2023), what subtle authorship caveat must hold?',
    back: 'You can collapse years under one author label ONLY if the entire author group (every co-author in order) is identical. If Chan, Lee & Wong (2020) and Chan, Ho & Ng (2023) have different co-authors, do not collapse them as if they were the exact same author team.',
    caveat: 'Always list collapsed years for the same author team in chronological order (oldest first): (Sakai 1939, 1976), never (Sakai 1976, 1939).'
  },
  {
    id: 'FC03',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 72-79',
    front: 'How are two papers by the exact same author(s) in the same year assigned "a" and "b" (e.g., Leung 2022a, 2022b)?',
    back: 'Letters "a" and "b" are assigned by the ALPHABETICAL order of their article titles in the Reference List, NOT by the order in which they first appear in your body text.',
    caveat: 'It is completely valid for (Leung 2022b) to appear in Paragraph 1 of your Introduction before (Leung 2022a) appears in Paragraph 3.'
  },
  {
    id: 'FC04',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slide 81 & 92',
    front: 'You read Chan (2015), which quotes a finding from Corlett (2000) that you could not access. What goes in-text AND what goes in the Reference List?',
    back: 'In-text: (Corlett, 2000, as cited in Chan, 2015). Reference List: include ONLY Chan (2015), the source you actually read.',
    caveat: 'Never copy Corlett (2000) from Chan\'s bibliography into your Reference List. Every Reference List entry must be a work you directly consulted, and secondary citations should be avoided whenever the original is obtainable.'
  },
  {
    id: 'FC05',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slide 85',
    front: 'How are personal communications (emails, phone calls, unpublished conversations) cited in-text and in the Reference List?',
    back: 'Cite in-text with initials and surname, e.g., DM Paterson (pers. comm.) or (DM Paterson, pers. comm.). Omit completely from the Reference List.',
    caveat: 'Because readers cannot retrieve private correspondence, putting a personal communication in the Reference List is a formatting error.'
  },
  {
    id: 'FC06',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 84, 99-100',
    front: 'What are the two mandatory rules for citing a Chinese-language source in an English ENVM7015 report?',
    back: '1. Use the official English title or translate the title into English (NEVER use Hanyu Pinyin like "Xianggang...").\n2. Append the original language notation in brackets at the end: [Written in Chinese].',
    caveat: 'Both errors are tested: Pinyin with [Written in Chinese] is wrong, and an English translation without [Written in Chinese] is also incomplete.'
  },
  {
    id: 'FC07',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 93-97',
    front: 'In a Name-Year Reference List, when are journal issue numbers, page ranges, and access dates required or optional?',
    back: '- Journal issue numbers: NOT required.\n- Page numbers: can be replaced by an article number (e.g., 128259) or a DOI. When a DOI is given, volume, issue, pages, and article number are not required.\n- Internet sources: MUST include Date of access + full URL.',
    caveat: 'Also ensure a strict 1-to-1 match: every in-text citation (except pers. comm.) must appear in the Reference List, and every Reference List item must be cited in-text.'
  },
  {
    id: 'FC08',
    topic: 'citation',
    category: 'core',
    lectureRef: 'L1, Slides 86-89',
    front: 'In the Citation-Sequence (numbered) system, what happens when Source [2] from the Introduction is cited again in the Discussion?',
    back: 'It keeps its original number [2] (or superscript 2) every time it is cited, and appears only ONCE at position 2 in the Reference List.',
    caveat: 'Consecutive citations in one spot are collapsed with an en-dash/hyphen: [1-4] or superscript 1-4. Never assign a second number [5] to an already-cited paper.'
  },
  {
    id: 'FC09',
    topic: 'citation',
    category: 'core',
    lectureRef: 'L2, Slide 41',
    front: 'Rank the 6 acceptable scientific reference types from highest to lowest quality, and name the 3 explicitly UNACCEPTABLE sources.',
    back: 'Acceptable (high -> low):\n1. Peer-reviewed journal papers\n2. Books / book chapters (recognized publishers)\n3. Conference proceedings\n4. Published reports (NGO / government)\n5. Theses / dissertations\n6. Personal communications (lowest)\n\nUnacceptable: News articles, Wikipedia, and university lecture handouts/slides.',
    caveat: 'Notice conference proceedings outrank published government/NGO reports, and NGO/govt reports outrank MPhil/PhD theses!'
  },
  {
    id: 'FC10',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 53-63, 101-102',
    front: 'Does lack of intent, minor synonym swapping, or lending your draft to a friend excuse plagiarism at HKU?',
    back: 'No on all three:\n- Plagiarism is "yes / no" (copying + absence of proper acknowledgement), regardless of intent.\n- Close paraphrasing with minor word edits without credit is plagiarism.\n- If you lend your work to another student who copies it, BOTH students are punished (collusion).',
    caveat: 'Translating someone else\'s work (or your own previously graded Chinese thesis) into English without acknowledgement is ALSO plagiarism (uncredited translation + self-plagiarism).'
  },
  {
    id: 'FC11',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 58-63',
    front: 'Is screenshotting a graph or table from a published paper and writing "Source: Cheung (2023)" underneath acceptable in ENVM7015?',
    back: 'No. Directly pasting published figures or tables is improper even with a citation. You must recreate, redraw, or digitize the figure/table yourself and acknowledge the original source.',
    caveat: 'Similarly, in Stage 2 / Results reports, never paste raw default SPSS output tables into the main text; format clean summary tables/figures in the body and put raw SPSS screenshots in the Appendix.'
  },
  {
    id: 'FC12',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slide 103',
    front: 'What is the "passing" Turnitin similarity percentage in ENVM7015, and does Turnitin count the Reference List?',
    back: 'There is NO fixed "passing" percentage on Turnitin (even 5-10% can contain blatant plagiarism, while 25% might be harmless terminology). Turnitin ignores the Reference List automatically; teachers inspect matched passages qualitatively.',
    caveat: 'Any exam option claiming "< 15% guarantees zero plagiarism" is false.'
  },
  {
    id: 'FC13',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L10, Slides 34-37',
    front: 'Can a part-time MSc student use data collected during their paid employment in their HKU dissertation?',
    back: 'Yes, ONLY if three conditions hold:\n1. Formal employer permission is obtained (accepted HKU dissertations become publicly accessible in the library).\n2. The source is explicitly declared in the signed Disclosure Statement.\n3. You perform NEW analysis and interpretation (repackaging work already done for your job as "original contribution" is unacceptable).',
    caveat: 'A signed Disclosure Statement is a mandatory front-matter element of an MSc dissertation.'
  },
  {
    id: 'FC14',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L1, Slides 107-110',
    front: 'Under ENVM7015 Generative AI rules, what must a student include in an assignment if they used GenAI?',
    back: '1. Verify and fact-check all AI-generated claims and references.\n2. Explicitly state how GenAI was used in the assignment and include a few lines of reflection on the experience.\n3. Protect private/unpublished data (only HKU-sanctioned GenAI tools guarantee university data-security protocols).',
    caveat: 'You remain 100% accountable for fabricated citations ("hallucinations") or copyright-infringing text produced by GenAI.'
  },
  {
    id: 'FC15',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L10, Slides 26-29',
    front: 'What three academic writing-style corrections were highlighted in Lecture 10 Assignment I feedback?',
    back: '1. Focus on the scientific finding, not the author: write "Take-away food drives household waste (Lee & Chan 2021)" rather than "Lee & Chan (2021) reported...".\n2. Use directional verbs ("intensified", "reduced", "increased") instead of vague "impacted" or "affected".\n3. Italicize Latin species names properly (Genus capitalized, species lowercase, e.g., Magallana hongkongensis).',
    caveat: 'Also ensure the cited paper directly proves the specific claim made, and narrow Introductions from broad problem context (problem-driven, not location-driven) down to the specific research gap.'
  },
  {
    id: 'FC16',
    topic: 'citation',
    category: 'caveat',
    lectureRef: 'L9, Slide 15; L10, Slide 32; L12, Slides 87-92',
    front: 'How do an MSc Dissertation (ENVM8004) and a Project Report (ENVM8021) differ in front-matter, word count, and marking?',
    back: '- Dissertation: has Abstract + signed Disclosure Statement, ~15,000-25,000 words (excluding references/appendices), marked by TWO examiners (90% report, 10% presentation).\n- Project Report: has Summary + Project Process section, ~8,000 words, marked by supervisor(s) (50% creative/written output, 50% presentations).',
    caveat: 'Appendices and Reference Lists do not count toward main-body word/page limits (e.g., SPSS screenshots in Appendix).'
  },

  // =========================================================================
  // 2. SAMPLING PLAN, STUDY DESIGN & QUESTIONNAIRE SURVEYS (20 cards: FC17 - FC36)
  // =========================================================================
  {
    id: 'FC17',
    topic: 'sampling',
    category: 'core',
    lectureRef: 'L9, Slide 17; L10, Slide 22',
    front: 'What is the exact difference between "Methods" and "Methodology", and what makes a rationale valid?',
    back: '- Methods: the specific tools, instruments, and procedures used to collect and analyze data.\n- Methodology: the overarching research strategy and rationale justifying WHY those methods fit your study.',
    caveat: 'Generic textbook rationales ("questionnaires are cheap and fast") lose marks! Rationales must be specific to your study context and linked directly to every research objective.'
  },
  {
    id: 'FC18',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slide 9; L10, Slides 18-24',
    front: 'How does a Research Aim differ from Research Objectives, and why is "To give policy recommendations" usually a bad objective?',
    back: '- Aim: one broad statement of overall purpose.\n- Objectives: several specific, measurable steps to achieve the aim.\n"Give recommendations" is not a valid research objective unless you specify a formal, systematic evaluation framework to translate results into recommendations (Result != Recommendation).',
    caveat: 'Also do not confuse a methodological task ("To conduct 50 questionnaires") with a research objective ("To assess residents\' attitudes toward...").'
  },
  {
    id: 'FC19',
    topic: 'sampling',
    category: 'core',
    lectureRef: 'L9, Slide 18',
    front: 'What 5 elements must a quantitative Materials & Methods / Stage 1 plan specify so another researcher can replicate (or simulate) it?',
    back: '1. Sampling plan (probability/non-probability, spatial/temporal structure)\n2. Response (dependent) variable(s)\n3. Explanatory (independent) variable(s)\n4. Sample size (n per group/stratum and total N)\n5. Data types & units (continuous ratio, integer count, binary, ordinal, etc.)',
    caveat: 'Omitting explanatory variables or units/thresholds (e.g., saying "high vs low pollution" without numeric cutoffs) makes replication impossible.'
  },
  {
    id: 'FC20',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L9, Slides 10 & 25',
    front: 'If you propose One-Way ANOVA in Stage 1, but your collected Stage 2 data turn out strongly skewed with unequal variances, must you stick to ANOVA?',
    back: 'NO! Lecture 9 explicitly states: "Research does not always go as planned!" You may and should change the statistical analysis approach after exploring the obtained dataset (e.g., switch to GzLM or Kruskal-Wallis) and justify the change.',
    caveat: 'Never delete valid extreme observations just to force Shapiro-Wilk Sig. > 0.05.'
  },
  {
    id: 'FC21',
    topic: 'sampling',
    category: 'core',
    lectureRef: 'L3, Slides 43-51; L9, Slides 19-23',
    front: 'Contrast Kumar\'s (2011) three study designs by nature of investigation: Experimental, Quasi-experimental, and Non-experimental.',
    back: '- Experimental: researcher introduces intervention + control group + RANDOM assignment -> tests cause-and-effect.\n- Quasi- (semi-) experimental: intervention + comparison group, but NON-RANDOM assignment (by age, self-signup, existing location).\n- Non-experimental: observation/survey with no control group -> starts from effects to trace causes; shows association only, NEVER true causation.',
    caveat: 'Even N = 10,000 and P < 0.0001 in a non-experimental survey cannot establish true cause-and-effect due to unmeasured confounders.'
  },
  {
    id: 'FC22',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 43-47',
    front: 'Classify studies by number of contacts (1, 2, >=3) and reference period, and name the signature bias of >=3 contacts.',
    back: '- Contacts: 1 = Cross-sectional; 2 = Before-and-after; >= 3 on the same subjects = Longitudinal.\n- Reference period: Retrospective (past records/recall), Prospective (wait for future outcome), Retrospective-prospective (past archives + ongoing future monitoring).',
    caveat: 'Longitudinal studies suffer from the CONDITIONING EFFECT: being surveyed/monitored repeatedly changes participants\' awareness, behavior, or answers in later waves.'
  },
  {
    id: 'FC23',
    topic: 'sampling',
    category: 'core',
    lectureRef: 'L3, Slides 69-73',
    front: 'What defines Probability Sampling, and what are the three defining properties of Simple Random Sampling?',
    back: 'Probability sampling requires a complete SAMPLING FRAME so every unit in the target population has a known, non-zero probability of selection.\nSimple Random Sampling selects units:\n1. With equal probability\n2. Independently of one another\n3. Without replacement (a unit is not picked twice).',
    caveat: 'Replacing a non-responding household by knocking on the next-door neighbor\'s flat breaks random selection and injects convenience/clustering bias!'
  },
  {
    id: 'FC24',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 74-75',
    front: 'How does Systematic Sampling work, and what exact physical or list feature breaks it?',
    back: 'Pick a random starting point, then select every K-th unit (K = N_pop / n).\nCaveat: If the sampling frame or habitat has a hidden PERIODIC / CYCLICAL pattern matching K (e.g., tidal pools every 5 m, bus stops every 200 m, corner flats every 8th unit), the sample becomes severely biased.',
    caveat: 'Notice the first unit in systematic sampling MUST still be chosen at random, not fixed at unit #1.'
  },
  {
    id: 'FC25',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 76-79; L9, Slide 24',
    front: 'What is the razor-sharp difference between Stratified Random Sampling, Single-Stage Cluster Sampling, and Two-Stage Cluster Sampling?',
    back: '- Stratified Random: divide population by shared traits (age, district, time slot) and randomly sample from EVERY stratum.\n- Single-Stage Cluster: randomly pick SOME naturally occurring groups (e.g., 8 of 450 schools) and survey ALL members inside chosen clusters.\n- Two-Stage Cluster: randomly pick SOME clusters, then randomly subsample units inside those chosen clusters.',
    caveat: 'Proportionate stratified allocation sets stratum sample size n_h = N_sample x (N_h / N_total).'
  },
  {
    id: 'FC26',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 81-86',
    front: 'Contrast Convenience, Voluntary Response, and Snowball sampling, and state whether increasing sample size N fixes their bias.',
    back: '- Convenience: approaching easy-to-reach units (e.g., one MTR exit) -> location/selection bias.\n- Voluntary response: open QR code / newsletter link -> strong/extreme-opinion bias (bimodal 1s and 5s).\n- Snowball: referrals from initial contacts -> ONLY appropriate for hidden/hard-to-reach groups (e.g., illegal wildlife traders).',
    caveat: 'Increasing N reduces random sampling error, but NEVER removes systematic selection bias in non-probability samples!'
  },
  {
    id: 'FC27',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L5, Slide 20; L6, Slide 12',
    front: 'What is Pseudoreplication, and how do you spot it in field ecology or waste audits?',
    back: 'Pseudoreplication occurs when multiple sub-measurements are taken from the SAME experimental unit and treated as independent replicates (e.g., 20 leaves from 1 tree, 10 branches on 1 banyan, or weighing 1 household for 10 weeks).',
    caveat: 'It violates the independence assumption ("one data point cannot affect another data point") and artificially inflates degrees of freedom.'
  },
  {
    id: 'FC28',
    topic: 'sampling',
    category: 'core',
    lectureRef: 'L3, Slides 88-95',
    front: 'Contrast Validity vs Reliability, and give the ENVM7015 Cronbach\'s alpha cutoffs.',
    back: '- Validity = accuracy (hitting the true target concept/value; absence of systematic bias).\n- Reliability = consistency / repeatability across retests or items (tight spread).\n- Cronbach\'s alpha (0 to 1, internal consistency of multi-item scales): > 0.80 = very good; < 0.50 = very unreliable (revise/drop misaligned items).',
    caveat: 'High reliability NEVER guarantees high validity! A miscalibrated probe reading +8.0 high every time (or a consistent scale measuring the wrong trait) has high reliability but low validity.'
  },
  {
    id: 'FC29',
    topic: 'sampling',
    category: 'spss',
    lectureRef: 'L3, Slides 93-95',
    front: 'In SPSS Reliability Analysis, what causes a negative "Corrected Item-Total Correlation" and a big jump in "Cronbach\'s Alpha if Item Deleted"?',
    back: 'A negatively/reverse-worded Likert item was entered into SPSS without reverse-coding (e.g., 1->5, 2->4), or an off-topic item is polluting the latent construct.',
    caveat: 'Reverse-code negatively worded items BEFORE summing a Likert scale or computing Cronbach\'s alpha!'
  },
  {
    id: 'FC30',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 15-20, 38-41',
    front: 'Name 6 classic questionnaire wording flaws tested in Lecture 3.',
    back: '1. Double-barreled: asking two things at once ("how often AND how much?").\n2. > 3 clauses: too complex; split into separate questions.\n3. Negative / double-negative wording ("should NOT be abolished?").\n4. Jargon ("grey water", "Bivalvia") without plain definition.\n5. Missing or overly wide time frame ("internet hours annually?").\n6. Leading / biased tone ("Wouldn\'t you agree... is the right one?").',
    caveat: 'Respondents must understand the question on first read without guessing hidden assumptions.'
  },
  {
    id: 'FC31',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 26-28, 38-41',
    front: 'What 4 answer-option design errors ruin closed-ended survey questions?',
    back: '1. Not mutually exclusive brackets: "$20-40" and "$40-60" overlap at $40!\n2. Not exhaustive options: listing only "McDonald\'s" and "KFC" with no "Other".\n3. Unbalanced rating scale: "Excellent, Very good, Good, Undecided, Poor" (3 positive vs 1 negative; must be bipolar balanced around a neutral midpoint).\n4. Too many ranking items: asking respondents to rank 10 items from 1 to 10.',
    caveat: 'Use filter/contingency questions ("1. Have you gone clam digging? -> 1a. If yes...") so unqualified respondents are not forced to guess.'
  },
  {
    id: 'FC32',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 22-23',
    front: 'What are the 3 indirect questioning techniques in Lecture 3 for sensitive or illegal behaviors (e.g., littering)?',
    back: '1. Number card approach: ask respondent to circle action code(s) from a mixed list of neutral and sensitive behaviors.\n2. Everybody approach: normalize first ("Littering is found to be quite common. Has this happened to you?").\n3. Other people (vignette) approach: present a scenario ("Peter throws garbage on the street. How wrong is this / what penalty fits?").',
    caveat: 'Direct blunt questions ("Have you ever stolen stationery from work?") trigger social-desirability lying or non-response.'
  },
  {
    id: 'FC33',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 30-36, 51',
    front: 'What is the proper ordering of sections in a questionnaire, and what MUST pre-testing include?',
    back: 'Order: Informed Consent -> Socio-demographics (ask ONLY what you need!) -> Main questions ordered general to particular, easy to difficult, factual to abstract, starting with relevant closed questions -> Thank you.\nPre-testing MUST test both question clarity AND a trial run of data entry + statistical analysis!',
    caveat: 'Data richness trade-off (L3 Slide 51): exact age/income is richer (Ratio) than brackets (Ordinal), but respondents may refuse sensitive exact figures.'
  },
  {
    id: 'FC34',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L3, Slides 54-63',
    front: 'During questionnaire data cleaning, how do "Out-of-range values" differ from "Extreme values (outliers)"?',
    back: '- Out-of-range value: physically/logically impossible under variable rules (e.g., Age = 160, Likert item = 8 on a 1-5 scale) -> definite typo/error; fix or drop.\n- Extreme value (outlier): unusual but possible in reality (e.g., Age = 90, monthly income = HK$500,000) -> inspect cautiously; do not delete blindly!',
    caveat: 'When coding closed answers into numbers before collection, keep higher codes aligned intuitively with more positive/higher attitudes (e.g., 1 = strongly disagree to 5 = strongly agree).'
  },
  {
    id: 'FC35',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L9, Slides 27-33',
    front: 'In Lecture 9\'s cha chaan teng bio-degradable straw case, contrast Methods A vs Methods B in design, N, and statistical model.',
    back: '- Methods A (Non-experimental / observational): give all diners bio-straws; stratified random by 3 meal slots x 3 days x n=10 (N = 90); test Yes/No vs Age (Binomial GzLM) & 1-5 rating vs Age (Ordinal regression).\n- Methods B (Experimental): randomly assign n=30 to plastic (control) and n=30 to bio-straw (treatment) (N = 60); test 1-5 rating by straw type (Ordinal regression comparing groups).',
    caveat: 'Always subtract discarded/blank forms when computing usable N from field logs!'
  },
  {
    id: 'FC36',
    topic: 'sampling',
    category: 'caveat',
    lectureRef: 'L4, Slides 8-14',
    front: 'Distinguish the 4 sources of variation in environmental datasets, and state which ONE shrinks simply by increasing sample size n.',
    back: '1. Natural/real variation: inherent biological/physical variability among units.\n2. Explainable/confounding variation: systematic spatial/temporal shifts (e.g., ebb vs flood tide, monsoon).\n3. Non-sampling error: uncalibrated instruments, bad survey wording, coding typos.\n4. Sampling error: chance difference between sample estimate and true population value -> ONLY this one shrinks as n increases!',
    caveat: 'Sampling Shore A at ebb tide and Shore B at flood tide is explainable confounding variation, NOT random sampling error.'
  },

  // =========================================================================
  // 3. BASIC CONCEPTS, DISTRIBUTIONS & GRAPH PLOTTING (18 cards: FC37 - FC54)
  // =========================================================================
  {
    id: 'FC37',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L2, Slides 51-65',
    front: 'Why are Temperature in Celsius (C) and Calendar Year Interval data rather than Ratio data, and what happens if Nominal categories are coded 1, 2, 3?',
    back: '- 0 C and Year 0 are arbitrary zeros (not the total absence of heat or time), so ratios ("20 C is twice as hot as 10 C") are invalid -> Interval.\n- Coding districts 1 = HKI, 2 = KLN, 3 = NT is purely a convenience label -> data remain Nominal (computing a "mean district of 2.1" is meaningless!).',
    caveat: 'Kelvin (0 K = absolute zero), rainfall (0 mm), mass (0 kg), and count (0 crabs) are true Ratio data.'
  },
  {
    id: 'FC38',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L3, Slides 44-50; L6, Slides 94-98',
    front: 'Carefully distinguish the measurement scales of: (a) a Ranking question, (b) a single 1-to-5 Likert item, and (c) a summed multi-item Likert scale.',
    back: '(a) Ranking question (rank 5 parks from 1st to 5th): Ordinal (gaps between ranks are unknown/unequal).\n(b) Single 1-to-5 Likert item: single statement with 5 ordered discrete categories -> analyzed via Ordinal Regression in L6.\n(c) Multi-item Likert scale: total sum of all related Likert items (e.g., 3 items -> score 3 to 15) -> explicitly classified as INTERVAL in ENVM7015 L3!',
    caveat: 'Never sum unrelated Likert items from different topics into one composite score; that pollutes the latent variable.'
  },
  {
    id: 'FC39',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slides 24-29',
    front: 'When is a variable X deterministic rather than a Random Variable, and why is the Sample Mean itself a random variable?',
    back: '- If X can take only 1 fixed value with probability = 1, it is deterministic (not random). A random variable takes different values across draws according to a probability distribution.\n- Because each random sample drawn from a population yields a slightly different sample mean, the sample mean is itself a random variable (whose SD across repeated samples is SE)!',
    caveat: 'Population parameters (true mu, true sigma) are fixed constants; sample statistics (x-bar, s) are random variables.'
  },
  {
    id: 'FC40',
    topic: 'concepts',
    category: 'core',
    lectureRef: 'L4, Slides 56-68; L6, Slides 54-60',
    front: 'Across Normal, Poisson, Binomial, Beta, and Gamma distributions, how does variance relate to the mean in each?',
    back: '- Normal (-inf to +inf, 2 params): ONLY one where variance is independent of the mean!\n- Poisson (integer counts >= 0, 1 param): variance rises linearly with mean.\n- Gamma (positive continuous > 0, 2 params): variance rises with mean^2.\n- Binomial (Yes/No 0 to n, 2 params) & Beta (proportions 0 to 1, 2 params): variance is LOWEST near 0 or 1 and peaks in the middle (0.5).',
    caveat: 'Seeing group variance jump 9x when group mean triples (3x) is the textbook signature of Gamma (mean^2 scaling), violating normal ANOVA!'
  },
  {
    id: 'FC41',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L4, Slides 58 & 62; L6, Slide 62',
    front: 'Can a Gamma distribution model continuous pollutant concentrations that include exact 0.0 ppm (non-detects)?',
    back: 'No! In ENVM7015 (L4 Slide 62, L6 Slide 62), Gamma applies strictly to POSITIVE real measurements (> 0). Exact zeros lie outside the standard Gamma domain (whereas Poisson counts include 0, 1, 2...).',
    caveat: 'Similarly, standard Beta models proportions between 0 and 1, while Binomial models binary 0 or 1 (or k successes out of n trials).'
  },
  {
    id: 'FC42',
    topic: 'concepts',
    category: 'core',
    lectureRef: 'L4, Slides 78-87',
    front: 'Why does scientific hypothesis testing attempt to falsify H0 rather than prove Ha, and which logic is deductive vs inductive?',
    back: '- Falsifying H0 = DEDUCTIVE reasoning (one clear contradictory dataset refutes H0).\n- Trying to prove Ha = INDUCTIVE reasoning (observing 100 white swans never proves all swans are white). Hence we never "prove" Ha or H0.',
    caveat: 'Even when P < 0.001, write "we reject H0 / data support Ha", never "we proved Ha with 100% certainty".'
  },
  {
    id: 'FC43',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L4, Slides 86-98',
    front: 'What is the exact definition of a P-value, and what are the THREE most common wrong definitions used as MC distractors?',
    back: 'Correct: P = P(Data | H0): assuming H0 is true, the probability of obtaining results at least as extreme as the observed sample.\nWrong distractors:\n1. "Probability that H0 is true" -> P(H0 | Data)\n2. "1 - P is the probability Ha is true"\n3. "Probability that the observed difference was due to chance" (unconditional everyday phrasing!).',
    caveat: 'In ENVM7015, reject H0 when P <= 0.05 (at or below 0.05).'
  },
  {
    id: 'FC44',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L4, Slides 86-102',
    front: 'What does P > 0.05 (e.g., P = 0.24) NOT mean, and what does P < 0.001 NOT mean?',
    back: '- P > 0.05 ("fail to reject H0") does NOT mean H0 is proven true or that group means are identical (sample size n may simply be too small -> low power / Type II error).\n- P < 0.001 does NOT mean a large or ecologically important effect (a huge n = 5,000 can make a tiny 0.08 C difference yield P = 0.002).',
    caveat: 'Always distinguish statistical significance (P-value, driven by both effect size AND n) from practical magnitude (mean difference or slope B).'
  },
  {
    id: 'FC45',
    topic: 'concepts',
    category: 'core',
    lectureRef: 'L4, Slides 103-112',
    front: 'Define Type I error (alpha) and Type II error (beta) in environmental compliance terms.',
    back: '- Type I error (alpha, false positive): rejecting H0 when H0 is actually TRUE (e.g., fining a clean compliant factory).\n- Type II error (beta, false negative): failing to reject H0 when H0 is actually FALSE (e.g., clearing a polluting factory that exceeds limits).',
    caveat: 'Statistical power = 1 - beta (the probability of correctly detecting a real effect when H0 is false).'
  },
  {
    id: 'FC46',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L4, Slides 113-116',
    front: 'What happens to Type II error (beta) if you tighten alpha from 0.05 to 0.01 at fixed n, and how do you reduce BOTH alpha and beta together?',
    back: 'At fixed sample size n, lowering alpha makes it harder to reject H0, which INCREASES beta (more false negatives).\nTo reduce BOTH Type I (alpha) and Type II (beta) errors simultaneously, you must lower alpha AND increase sample size n.',
    caveat: 'Switching from a parametric test to a rank-based non-parametric test on normal data loses resolution and increases beta.'
  },
  {
    id: 'FC47',
    topic: 'concepts',
    category: 'core',
    lectureRef: 'L6, Slides 51-52',
    front: 'How are General Linear Models (GLM) related to Generalized Linear Models (GzLM)?',
    back: 'General Linear Models (t-tests, ANOVA, ordinary linear regression) assume a Normal response distribution with homogeneous variance, making them a special normal-only SUBSET of Generalized Linear Models (GzLM), which cover Normal plus Poisson, Binomial, Beta, Gamma, and Multinomial distributions.',
    caveat: 'Watch the spelling in exam stems: "General" (normal only) vs "Generalized" (GzLM, any parametric exponential-family distribution + link function).'
  },
  {
    id: 'FC48',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slides 76-81',
    front: 'When choosing a GzLM distribution, do you check the distribution of the explanatory variable X, the response variable Y, or both?',
    back: 'Strictly the RESPONSE (dependent) variable Y! Explanatory variables X in a GzLM (or OLS regression) can be categorical, binary, skewed income, or fixed experimental levels without needing X to be normal.',
    caveat: 'For example, predicting binary survival (0/1) from skewed continuous soil moisture uses Binomial GzLM because Y is binary.'
  },
  {
    id: 'FC49',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slides 4-14',
    front: 'In Lecture 12 scientific bar charts, what are the 4 Excel formatting caveats you must follow?',
    back: '1. Error bars: NEVER use Excel\'s default standard error bar (it applies one pooled bar to all groups); select Custom -> specify each group\'s own calculated SD or SE.\n2. Caption rule: ALWAYS state in the figure caption whether error bars show +/- SD or +/- SE (and give n).\n3. Axes: Excel defaults to "No Line", so manually add solid axis lines (~1.5 pt), add ticks, and delete background gridlines.\n4. Presentation font size: axis labels at least 20-22 pt for slides.',
    caveat: 'Remember SE is always smaller than SD (for n > 1); plotting SE makes bars look tighter, showing mean precision rather than raw data spread.'
  },
  {
    id: 'FC50',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slides 15-22',
    front: 'In Lecture 12 scatterplots, which variable goes on which axis, and when are you allowed to draw a regression trendline + R^2?',
    back: '- Horizontal (X) axis: Explanatory / independent variable.\n- Vertical (Y) axis: Response / dependent variable.\n- Add a fitted trendline, regression equation, and R^2 value ONLY if the regression is statistically significant (P <= 0.05)!',
    caveat: 'Start/end axes at sensible values so points fill the plot clearly rather than bunching in one corner, and use distinct symbols/colors for different factor levels.'
  },
  {
    id: 'FC51',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L6, Slides 8-10',
    front: 'What is the difference between a Linear relationship, a Monotonic Non-Linear relationship, and a Non-Monotonic relationship?',
    back: '- Linear: Y changes at a constant rate with X (straight line) -> Pearson\'s r AND Spearman\'s rs work.\n- Monotonic non-linear: as X rises, Y consistently rises (or consistently falls) without reversing direction, even if curved/plateauing -> Spearman\'s rs works; Pearson\'s r fails linearity.\n- Non-monotonic: direction reverses (hump / U-shape / wave) -> BOTH Pearson\'s r and Spearman\'s rs can be near 0 despite a strong curved pattern!',
    caveat: 'Always inspect the X-Y scatterplot visually first!'
  },
  {
    id: 'FC52',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slides 51-54',
    front: 'If you run two regressions on Mai Po mangroves (TreeHeight on LeafSize vs LeafSize on TreeHeight), why must you NOT pick whichever looks better?',
    back: 'Because regression is asymmetric (L12 Slide 53: slopes 0.983 vs 0.864 are NOT reciprocals of each other unless r = +/-1!). You must decide A PRIORI from biological/physical theory which variable is explanatory (X) and which is response (Y).',
    caveat: 'If neither variable can be justified a priori as cause/predictor, use correlation (Pearson\'s r or Spearman\'s rs) instead of regression.'
  },
  {
    id: 'FC53',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L5, Slides 12-18',
    front: 'When is a one-tailed hypothesis test valid, and why can you NEVER switch from two-tailed (P = 0.08) to one-tailed (P = 0.04) after seeing SPSS output?',
    back: 'A one-tailed test puts all alpha = 0.05 into ONE directional tail and is valid ONLY when chosen a priori before looking at the data based on strong directional theory/impossibility of the opposite direction.\nSwitching post hoc after peeking at the direction effectively tests alpha = 0.10 (5% in each tail depending on which way the data fell), doubling your false-positive Type I error rate!',
    caveat: 'Also: if data fall in the OPPOSITE tail of an a-priori one-tailed prediction, you can NEVER reject H0 regardless of how large |t| is!'
  },
  {
    id: 'FC54',
    topic: 'concepts',
    category: 'caveat',
    lectureRef: 'L12, Slide 85',
    front: 'Name the 4 assumption tests in the "Lazy Person\'s Guide" (L12 Slide 85) where P > 0.05 means the assumption is SATISFIED (H0 = "good")!',
    back: '1. Kolmogorov-Smirnov (K-S) test -> H0: data/residuals are Normal.\n2. Shapiro-Wilk (S-W) test -> H0: data/residuals are Normal.\n3. Levene\'s test -> H0: group variances are Equal (homogeneous).\n4. Test of Parallel Lines -> H0: ordinal regression slopes are Equal across thresholds.',
    caveat: 'Students constantly flip these! For all 4 assumption checks: Sig. > 0.05 = PASS (keep H0); Sig. <= 0.05 = FAIL (assumption violated).'
  },

  // =========================================================================
  // 4. DESCRIPTIVE STATISTICS & HAND-CALCULATION NUANCES (16 cards: FC55 - FC70)
  // =========================================================================
  {
    id: 'FC55',
    topic: 'descriptive',
    category: 'core',
    lectureRef: 'L4, Slides 24-39',
    front: 'Which central-tendency and spread measures pair together for (a) symmetric normal data vs (b) skewed data or data with extreme outliers?',
    back: '(a) Symmetric / normal: Arithmetic Mean + Standard Deviation (SD).\n(b) Skewed / outliers: Median (Q2, 50th percentile) + Interquartile Range (IQR = Q3 - Q1).',
    caveat: 'Never pair Mean with IQR or Median with SD as your primary summary pair, and note that Range Midpoint is rarely used because 1 extreme outlier shifts it completely.'
  },
  {
    id: 'FC56',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 28-31',
    front: 'What is the EXACT ENVM7015 percentile position formula, and how does it differ from k(N+1)/100 used in some textbooks?',
    back: 'ENVM7015 formula (L4 Slide 29):\nPosition = k(N - 1)/100 + 1\nExample (N = 8, Q3 at k = 75): Position = 75(7)/100 + 1 = 6.25 -> interpolate 25% of the way from 6th to 7th sorted value: x6 + 0.25(x7 - x6).',
    caveat: 'Exam MC distractors specifically trap k(N+1)/100 (= 6.75) and kN/100 (= 6.0)! Always sort ascending AND drop invalid QC faults BEFORE counting N!'
  },
  {
    id: 'FC57',
    topic: 'descriptive',
    category: 'caveat',
    lectureRef: 'L4, Slides 24-31',
    front: 'If the single highest observation in a sorted dataset of N >= 5 is corrected downward (still remaining the highest), how do Mean, Median, and IQR change?',
    back: '- Mean: decreases by (Delta_value / N).\n- Median: UNCHANGED (middle rank is unaffected).\n- IQR (Q3 - Q1): UNCHANGED for N >= 5 (at N = 5, Q3 position is 0.75(4) + 1 = 4.0, so the maximum 5th rank does not enter Q3 or Q1).',
    caveat: 'Watch tiny samples of N = 4: there Q3 position is 0.75(3) + 1 = 3.25, which DOES interpolate into the 4th (maximum) value! For all N >= 5, both Median and IQR stay completely unchanged.'
  },
  {
    id: 'FC58',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 32-34',
    front: 'Give the Geometric Mean formula, its 2 strict data requirements, and its exact inequality against the Arithmetic Mean.',
    back: 'GM = (x1 * x2 * ... * xn)^(1/n).\nRequirements:\n1. Ratio scale data (true absolute zero).\n2. Strictly POSITIVE values (> 0): a single 0 forces the entire product to 0, and negative values fail even roots.\nInequality: GM <= Arithmetic Mean ALWAYS (equal if and only if all values are identical).',
    caveat: 'Because GM dampens extreme high values, for right-skewed positive pollutant data GM is strictly SMALLER than the arithmetic mean.'
  },
  {
    id: 'FC59',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 38-44',
    front: 'Why do raw deviations sum(xi - x_bar) equal zero, and why does sample variance divide by (n - 1) instead of n?',
    back: '- Positive and negative deviations around the arithmetic mean always cancel to 0, so we square them.\n- Dividing by (n - 1) is Bessel\'s correction: because sample deviations are measured around the sample mean x_bar (which sits closer to the sample points than true mu), dividing by n underestimates sigma^2; (n - 1) gives an unbiased estimator.',
    caveat: 'On a calculator, use the sample SD key (s or sigma_{n-1}), NEVER the population SD key (sigma_n)!'
  },
  {
    id: 'FC60',
    topic: 'descriptive',
    category: 'caveat',
    lectureRef: 'L4, Slides 40-44',
    front: 'What are the units of Sample Variance (s^2) vs Sample SD (s), and when can s equal zero or be negative?',
    back: '- Variance s^2 is in SQUARED units (e.g., kg^2, mg^2/L^2); SD s = sqrt(s^2) restores ORIGINAL units (kg, mg/L).\n- Both s^2 and s are ALWAYS >= 0 (never negative). They equal 0 if and only if every observation in the sample is identical.',
    caveat: 'Can SD be larger than the Mean? YES! For strongly right-skewed positive data (like Shore 1 nitrate with extreme spikes), SD > Mean is completely valid.'
  },
  {
    id: 'FC61',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L5, Slides 33-38',
    front: 'Give the forward formula for Standard Error (SE) and the reverse formula to find sample size n from SD and SE.',
    back: '- Forward: SE = SD / sqrt(n)\n- Reverse: n = (SD / SE)^2\nExample: SD = 1.80 m, SE = 0.30 m -> n = (1.80 / 0.30)^2 = 6^2 = 36 (NOT 6!).',
    caveat: 'Because of sqrt(n), to cut SE in half (2x more precise), you must QUADRUPLE the sample size (4x larger n)!'
  },
  {
    id: 'FC62',
    topic: 'descriptive',
    category: 'caveat',
    lectureRef: 'L5, Slides 33-38',
    front: 'As sample size n increases from 10 to 10,000, what happens to Sample SD vs Standard Error (SE)?',
    back: '- Sample SD does NOT shrink to zero; it stabilizes around the true population spread sigma.\n- Standard Error (SE = SD / sqrt(n)) shrinks steadily toward ZERO as n -> infinity.',
    caveat: 'In SPSS Descriptives, never report SE as "how much individual samples varied around the mean"; that is SD! SE measures uncertainty of the sample mean.'
  },
  {
    id: 'FC63',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 49-53',
    front: 'What are the ENVM7015 rules of thumb for constructing a frequency histogram, and how do you invert them to find N?',
    back: '- Number of classes = sqrt(N) (rounded to a whole integer; e.g. N = 37 -> sqrt(37) = 6.08 -> 6 classes).\n- Class size (width) = Range / # of classes = (Max - Min) / # of classes.\n- Reverse: # of classes = Range / width -> N = (Range / width)^2.',
    caveat: 'Watch the trap distractor that divides Max by # of classes instead of (Max - Min) by # of classes!'
  },
  {
    id: 'FC64',
    topic: 'descriptive',
    category: 'caveat',
    lectureRef: 'L4, Slides 24-39',
    front: 'When is the Mode useful in environmental research, and what happens if all values in a continuous sample are unique?',
    back: 'Mode (most frequent value) is the ONLY central-tendency measure valid for Nominal data (e.g., modal transport type or dominant species), and detects bimodal distributions. In small continuous samples where every reading is unique, no mode exists (or it is uninformative).',
    caveat: 'For Nominal data: Mode only. For Ordinal data: Median & Mode (no Mean). For Interval/Ratio: Mean, Median, and Mode (Geometric Mean for positive Ratio only).'
  },
  {
    id: 'FC65',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 40-44',
    front: 'If every value in a sample is multiplied by a constant c (e.g., converting meters to cm, x 100), how do Mean, SD, and Variance scale?',
    back: '- Mean multiplies by c (x 100).\n- SD (and IQR and SE) multiplies by |c| (x 100).\n- Variance s^2 multiplies by c^2 (x 10,000)!',
    caveat: 'Adding a constant +k to every value (e.g., +273.15 from C to K) shifts the Mean and Median by +k, but leaves Range, IQR, SD, Variance, and SE COMPLETELY UNCHANGED!'
  },
  {
    id: 'FC66',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 40-44',
    front: 'In a two-group comparison, Group A has SD = 0.16 and Group B has SD = 0.08. How many times larger is Group A\'s variance than Group B\'s variance?',
    back: '4.0 times larger! Variance = SD^2, so (0.16)^2 / (0.08)^2 = 0.0256 / 0.0064 = (0.16 / 0.08)^2 = 2^2 = 4.0.',
    caveat: 'Doubling SD quadruples variance; tripling SD multiplies variance by 9.'
  },
  {
    id: 'FC67',
    topic: 'descriptive',
    category: 'spss',
    lectureRef: 'L4, Slides 24-44; L7 Lab',
    front: 'In SPSS Explore / Descriptives output, where do you find SE, SD, Variance, and IQR, and which ones share original units?',
    back: 'Mean, Std. Error, Median, Std. Deviation, IQR, Min, Max, and Range are ALL in the original measurement units. ONLY Variance is in squared units.',
    caveat: 'Note that SPSS\'s default weighted-average percentile algorithm (HAVERAGE, k(N+1)/100) can differ slightly from the hand-calculation lecture formula k(N-1)/100 + 1; on hand-calculation exam items, ALWAYS use the lecture formula k(N-1)/100 + 1!'
  },
  {
    id: 'FC68',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L4, Slides 24-27',
    front: 'How do you find the combined overall mean when Group 1 has n1 = 10, mean1 = 6.0 and Group 2 has n2 = 30, mean2 = 10.0?',
    back: 'Use the sample-size weighted mean, NOT the simple average of 6.0 and 10.0!\nOverall Mean = (10*6.0 + 30*10.0) / (10 + 30) = (60 + 300) / 40 = 9.0 (simple average 8.0 is wrong whenever n1 != n2).',
    caveat: 'Unweighted averaging of group means is only valid when all groups have equal sample size n.'
  },
  {
    id: 'FC69',
    topic: 'descriptive',
    category: 'caveat',
    lectureRef: 'L4, Slides 24-39',
    front: 'In a right-skewed distribution (long upper tail, like household income or storm-drain bacteria counts), what is the typical ordering of Mode, Median, and Mean?',
    back: 'Mode < Median < Arithmetic Mean (the long right tail pulls the Arithmetic Mean furthest to the right, while the Median sits in between). For left-skewed data, Mean < Median < Mode.',
    caveat: 'Whenever an SPSS Descriptives table shows Mean >> Median (e.g., Mean = 8.40 vs Median = 4.10), suspect strong right skew / high outliers and check Shapiro-Wilk normality!'
  },
  {
    id: 'FC70',
    topic: 'descriptive',
    category: 'formula',
    lectureRef: 'L5, Slides 39-48',
    front: 'From an SPSS One-Sample Test table showing Test Value = 25.0, df = 19, Mean Difference = -2.80, and t = -2.45, what were n, the sample mean, and SE?',
    back: '- Sample size: n = df + 1 = 20.\n- Sample mean: Test Value + Mean Difference = 25.0 + (-2.80) = 22.20 (watch the minus sign!).\n- Standard Error: SE = Mean Difference / t = -2.80 / -2.45 = 1.143.',
    caveat: 'Mean Difference in SPSS One-Sample Test is ALWAYS (Sample Mean - Test Value), so a negative Mean Difference means the sample mean is BELOW the reference value.'
  },

  // =========================================================================
  // 5. INFERENTIAL STATISTICS, GzLM & SPSS OUTPUT TRAPS (26 cards: FC71 - FC96)
  // =========================================================================
  {
    id: 'FC71',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L12, Slides 65-71',
    front: 'Where exactly do you run Shapiro-Wilk / K-S normality tests for: (a) Independent t / ANOVA, (b) Paired t-test, and (c) Linear Regression?',
    back: '(a) Independent t / ANOVA: within EACH group separately (not pooled across groups with different means!).\n(b) Paired t-test: on the PAIRED DIFFERENCES (Before - After), not the raw pre/post columns.\n(c) Linear regression (continuous X): on the MODEL RESIDUALS (observed - predicted), because each unique X value often has only n = 1!',
    caveat: 'In all three cases, Sig. > 0.05 means normality is satisfied.'
  },
  {
    id: 'FC72',
    topic: 'inferential',
    category: 'formula',
    lectureRef: 'L5, Slides 54-61',
    front: 'Fifteen river stations are sampled before and after a storm, but 1 post-storm bottle breaks. What test applies and what is df?',
    back: 'Paired-samples t-test on the 14 complete station pairs -> df = n_pairs - 1 = 14 - 1 = 13!',
    caveat: 'Three classic exam traps: df = 14 (forgot the broken bottle), df = 27 (used independent df = 15 + 14 - 2), and df = 28 (used 2*15 - 2).'
  },
  {
    id: 'FC73',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L5, Slides 54-61; L8 Lab',
    front: 'In SPSS Paired-Samples T Test output, why do students frequently report the WRONG P-value, and how do you read the sign of Mean Difference?',
    back: 'SPSS prints "Paired Samples Correlations" (testing whether Before & After correlate, NOT whether the mean changed!) right above "Paired Samples Test". Ignore the Correlation Sig. and read "Paired Samples Test" -> Sig. (2-tailed)!\nAlso check subtraction order: if (Before - After) = -1.45, then After is 1.45 HIGHER than Before!',
    caveat: 'A high pre-post correlation can have Sig. = .001 while the mean difference has Sig. = .822 (no change), or vice versa!'
  },
  {
    id: 'FC74',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L5, Slides 69-78',
    front: 'Walk through the exact two-step reading of an SPSS Independent Samples Test table (Levene\'s test -> t-test row).',
    back: 'Step 1: Look at Levene\'s Test for Equality of Variances "Sig.".\n- If Levene Sig. > 0.05 -> variances are equal -> read TOP row ("Equal variances assumed", integer df = n1 + n2 - 2).\n- If Levene Sig. <= 0.05 -> variances are unequal -> read BOTTOM Welch row ("Equal variances not assumed", fractional df).\nStep 2: Read "Sig. (2-tailed)" in that chosen row to test H0: mean1 = mean2!',
    caveat: 'Never report Levene\'s Sig. as the P-value for the difference in group means, and do not fear fractional df (like df = 18.42), which comes from Welch\'s adjustment!'
  },
  {
    id: 'FC75',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L5, Slides 74-78; L12, Slide 64 & 85',
    front: 'For 2 independent groups, what are your 4 options when assumptions fail: (a) Normal but unequal variance vs (b) Non-normal?',
    back: '(a) Normal + unequal variance (Levene Sig. <= 0.05): Welch\'s t-test (preferred, bottom SPSS row), data transformation (e.g., log), Mann-Whitney U, or GzLM.\n(b) Non-normal: GzLM (comparing groups, matching Y\'s distribution), data transformation, or Mann-Whitney U test.',
    caveat: 'Notice in the "Lazy Person\'s Guide" (L12 Slide 85): Welch\'s t-test still assumes Independence and Normality, just NOT homogeneity of variance!'
  },
  {
    id: 'FC76',
    topic: 'inferential',
    category: 'formula',
    lectureRef: 'L5, Slides 81-91',
    front: 'Why use One-Way ANOVA instead of multiple t-tests for k > 2 groups? Give the exact Type I error inflation formula and ANOVA df formulas.',
    back: '- Running m = k(k - 1)/2 pairwise t-tests inflates family-wise Type I error to: 1 - (1 - alpha)^m (for k = 4 groups -> m = 6 tests -> 1 - 0.95^6 = 0.265 = 26.5%!).\n- ANOVA formulas: df1 (Between) = k - 1; df2 (Within/Residual) = N - k; Total df = N - 1; MS = SS / df; F = MS_between / MS_within.',
    caveat: 'ANOVA\'s F-test is ALWAYS one-tailed (only rejecting H0 when MS_between >> MS_within, i.e., F > 1), and slight departure from normality is tolerated if variances are homogeneous.'
  },
  {
    id: 'FC77',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L5, Slides 92-100',
    front: 'In SPSS One-Way ANOVA, when do you inspect Tukey HSD, and how do you read the "Homogeneous Subsets" table?',
    back: '- Inspect Tukey HSD ONLY after the omnibus ANOVA F-test is significant (Sig. <= 0.05).\n- In Homogeneous Subsets: groups whose means appear in the SAME subset column do NOT differ significantly (the column\'s bottom Sig. > 0.05 confirms internal homogeneity); groups placed in non-overlapping columns DO differ significantly!',
    caveat: 'Do not mistake the bottom "Sig." row inside a Homogeneous Subset column (e.g., .680) for a failure to find differences across separate subsets!'
  },
  {
    id: 'FC78',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L5, Slides 76-78, 101-103',
    front: 'Match Mann-Whitney U and Kruskal-Wallis H to their parametric counterparts, state their H0, and name their SPSS reading trap & drawback.',
    back: '- 2 independent groups -> Mann-Whitney U; >2 independent groups -> Kruskal-Wallis H.\n- Both convert raw values to ranks (testing H0: equal medians / rank distributions when shapes match).\n- Drawback: ranking discards exact metric distances (loss of data resolution / lower statistical power).\n- SPSS trap: "Mean Rank" (e.g., 16.50) is the average RANK position (1 to N), NOT the group mean in original units!',
    caveat: 'Also ignore the negative sign on Z in Mann-Whitney (SPSS always makes Z <= 0); check which group has the higher Mean Rank!'
  },
  {
    id: 'FC79',
    topic: 'inferential',
    category: 'formula',
    lectureRef: 'L5, Slides 106-119',
    front: 'Give the 3 mandatory assumptions of a Chi-Squared contingency test, plus the formulas for Expected Count (E), Chi-Square, and df.',
    back: 'Assumptions:\n1. Independent observations (each subject counted once).\n2. Mutually exclusive & exhaustive categories.\n3. Expected cell frequencies E >= 5 (NOT observed counts >= 5!).\nFormulas: E = (Row Total x Col Total) / Grand Total; chi^2 = sum((O - E)^2 / E); df = (r - 1)(c - 1).',
    caveat: 'An observed count of 2 or 3 is totally fine as long as that cell\'s EXPECTED count E is >= 5! Conversely, observed = 6 with expected = 3.2 VIOLATES the assumption.'
  },
  {
    id: 'FC80',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L5, Slides 109, 114-119; L8 Lab',
    front: 'In an SPSS 2 x 2 Chi-Square Tests table, when do you report "Pearson Chi-Square" vs "Fisher\'s Exact Test"?',
    back: 'Check the footnote directly beneath the table ("X cells have expected count less than 5. The minimum expected count is..."):\n- If 0 cells have expected count < 5 (min expected >= 5.0) -> report the top "Pearson Chi-Square" row.\n- If any cell in the 2 x 2 table has expected count < 5 -> report "Fisher\'s Exact Test"!',
    caveat: 'Chi-squared tests association only (symmetric); if you want to PREDICT a categorical outcome Y from X, the decision tree routes you to GzLM (Binomial/Multinomial/Ordinal regression), not Chi-squared!'
  },
  {
    id: 'FC81',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 18-19, 28-29',
    front: 'How must SPSS "Sig. = .000" be written in a report, and what is n in a Correlation or Paired-t table?',
    back: '- Write P < 0.001, NEVER "P = 0.000" or "P = 0" (SPSS merely rounds 0.0004 down to 3 decimals; a P-value under a continuous distribution is never literally zero).\n- Report n = number of PAIRS (e.g., 20 trees -> n = 20, NOT n = 40 measurements!).',
    caveat: 'Under H0 (no association), the expected value of Pearson\'s r (and Spearman\'s rs) is 0, and both are unitless numbers bounded in [-1, +1].'
  },
  {
    id: 'FC82',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L6, Slides 24-29',
    front: 'How does Spearman\'s rank correlation (rs) compute its coefficient, and can you use rs = 0.77 to predict Y at X = 25?',
    back: 'Spearman ranks X from 1 to n within X, ranks Y from 1 to n separately within Y, and computes Pearson\'s correlation formula on those rank pairs (Rx, Ry).\nYou CANNOT predict Y from X using Spearman\'s rs (or Pearson\'s r), because correlation yields no slope or intercept!',
    caveat: 'Note from Lecture 9 Slide 8: in Assignment II, Spearman\'s correlation was the ONLY non-parametric test permitted when testing monotonic associations.'
  },
  {
    id: 'FC83',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L6, Slide 47; L12, Slides 46-54',
    front: 'State the 4 crisp differences between Pearson\'s Correlation and Simple Linear Regression.',
    back: '1. Symmetry: Correlation is symmetric (r_XY = r_YX); Regression is asymmetric (swapping X and Y changes the line).\n2. Variable roles: Correlation treats X and Y equally; Regression designates Y (dependent) and X (independent) a priori.\n3. Prediction: Regression predicts Y = a + bX; Correlation cannot predict.\n4. Test statistic: Correlation tests r; Regression ANOVA tests F (with H0: slope b = 0).',
    caveat: 'In simple linear regression (1 predictor), Model Summary R equals |r|, and R Square equals r^2!'
  },
  {
    id: 'FC84',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 39-48',
    front: 'In SPSS Linear Regression Coefficients, distinguish three traps: (1) Change Delta-Y vs Predicted Level Y-hat, (2) Unstandardized B vs Beta, and (3) Intercept meaning.',
    back: 'Given Y = 12.40 + 4.85*X (Beta = 0.885):\n1. Predicted CHANGE when X rises by +3 units: Delta-Y = 4.85 x 3 = +14.55 (DO NOT add the intercept 12.40!).\n2. Predicted LEVEL at X = 3: Y-hat = 12.40 + 4.85(3) = 26.95.\n3. Always use Unstandardized B (4.85) for physical units, NEVER Standardized Beta (0.885, which is in SD units)!',
    caveat: 'Intercept a (Constant B = 12.40) is predicted Y when X = 0; be cautious extrapolating outside the observed X range!'
  },
  {
    id: 'FC85',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 41-43; L12, Slides 56-62',
    front: 'In Multiple Linear Regression Y = a + bX1 + cX2 across N observations, what are the ANOVA df values, and why use Adjusted R^2 over R^2?',
    back: '- With p predictors (here p = 2, fitting a 3D plane): Regression df1 = p; Residual df2 = N - p - 1; Total df = N - 1 (report F_{p, N-p-1}).\n- Raw R^2 never decreases when adding extra predictors (even random noise); Adjusted R^2 penalizes extra predictors so models with different p can be compared fairly.',
    caveat: 'Each predictor\'s partial slope B represents the change in Y per 1-unit increase in that predictor while holding the other predictor(s) constant.'
  },
  {
    id: 'FC86',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L6, Slide 45; L12, Slides 69-71',
    front: 'When inspecting a Residuals (observed - predicted) vs X (or fitted Y) plot in linear regression, what do (a) ideal, (b) U-shape, and (c) funnel shape indicate?',
    back: '(a) Ideal: random scatter centered around 0 with NO trend and ROUGHLY EQUAL vertical spread.\n(b) U-shaped or curved band: linearity assumption is violated.\n(c) Funnel / cone fanning out: homogeneity of variance (homoscedasticity) is violated.',
    caveat: 'If normality or constant variance of residuals fails and transformation does not fix it, the decision tree routes you to GzLM (regression model)!'
  },
  {
    id: 'FC87',
    topic: 'inferential',
    category: 'core',
    lectureRef: 'L6, Slides 62-66; L12, Slide 79',
    front: 'Recite the complete 5-row ENVM7015 GzLM table: Response Type -> Distribution -> Canonical Link Function!',
    back: '1. Counts (non-negative integers 0, 1, 2...) -> Poisson -> Log\n2. Proportions (continuous between 0 and 1) -> Beta -> Logit\n3. Binary Yes/No (0 or 1) -> Binomial -> Logit\n4. Multiple / Ordered categories (e.g. 1-5 item) -> Multinomial / Ordinal -> Logit\n5. Positive continuous real numbers (> 0) -> Gamma -> Negative inverse',
    caveat: ' #1 Exam Trap: Gamma uses NEGATIVE INVERSE (-1/mu), NOT Log! Memorize that cold!'
  },
  {
    id: 'FC88',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L6, Slides 63-68',
    front: 'What does a GzLM Link Function g(.) actually transform (the raw data Y_i or the expected mean E(Y)), and why does that matter when Y = 0?',
    back: 'A GzLM link function transforms the EXPECTED MEAN mu = E(Y): g(mu) = a + bX, mapping constrained means onto (-inf, +inf).\nBecause it transforms the mean (e.g. ln(5.6)) rather than taking ln(Y_i) on individual rows, Poisson GzLM handles individual count observations of Y_i = 0 effortlessly (whereas raw log-transformation ln(0) is undefined)!',
    caveat: 'Also, GzLM models the natural variance-mean scaling of that distribution directly instead of forcing constant normal variance.'
  },
  {
    id: 'FC89',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L6, Slides 72-75, 84, 91, 101',
    front: 'What are the 3 GzLM model structures taught in Lecture 6, and which normal test does each parallel?',
    back: '1. GzLM Intercept-only: g(Y) = a (no explanatory variable X; tests mean against a reference value via offset) -> parallels One-sample t-test.\n2. GzLM Comparing groups: categorical factor X -> parallels Independent t-test / One-way ANOVA.\n3. GzLM Regression model: continuous (or mixed) predictor X -> parallels Linear regression.',
    caveat: 'All three GzLM structures use Wald Chi-Square (with df and Sig.) for hypothesis testing in SPSS.'
  },
  {
    id: 'FC90',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 78-82',
    front: 'In an SPSS Intercept-Only Poisson GzLM (Log link) testing H0: mean count = 3 when sample mean = 5.6, what is the OFFSET and what does Intercept B = .630 equal?',
    back: '- Because of the Log link, the offset entered in SPSS MUST be ln(3) = 1.0986 (NOT raw 3!).\n- Intercept B = ln(sample mean) - ln(reference) = ln(5.6) - ln(3) = 1.7287 - 1.0986 = 0.630.\n- Because B > 0 and Wald Chi-Square = 67.10, df = 1, Sig. = .000, the mean count is significantly GREATER than 3!',
    caveat: 'If B were negative with Sig. <= 0.05, the sample mean would be significantly BELOW the reference value 3.'
  },
  {
    id: 'FC91',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 88-89',
    front: 'In an SPSS GzLM comparing 3 districts (HK, KLN, NT), Parameter Estimates shows [district=NT] B = 0a and [district=HK] Sig. = .079, while Tests of Model Effects shows district Sig. = .199. Which do you read?',
    back: '- Read "Tests of Model Effects (Type III)" -> district row (Wald Chi-Square = 3.23, df = 2, P = 0.199) for the overall omnibus test across all 3 districts!\n- [district=NT] B = 0a ("redundant") simply means NT is the baseline reference category; [district=HK] Sig. = .079 only compares HK against NT.',
    caveat: 'Never report the (Intercept) row in Tests of Model Effects as the group comparison, and never report a single Parameter row as the 3-group omnibus test!'
  },
  {
    id: 'FC92',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 66-67, 84-89',
    front: 'In a Binomial Logistic GzLM (Logit link), SPSS reports B = +0.405 and Exp(B) = 1.50 for Soil Moisture (%). How do you interpret Exp(B) = 1.50?',
    back: 'B = +0.405 is log-odds change; Exp(B) = e^0.405 = 1.50 is the ODDS RATIO: each 1% rise in soil moisture multiplies the odds of survival/yes by 1.50 (a +50% increase in odds).\n- Exp(B) = 1.0 (B = 0) means NO effect.\n- Exp(B) < 1.0 (B < 0, e.g., 0.60) means lower odds (-40% in odds).',
    caveat: 'Trap: Exp(B) = 1.50 does NOT mean "+150% probability" and does NOT mean "+1.50 surviving trees"!'
  },
  {
    id: 'FC93',
    topic: 'inferential',
    category: 'spss',
    lectureRef: 'L6, Slides 98-100; L12, Slides 83-85',
    front: 'Walk through the exact 3-step reading of SPSS Ordinal Regression output!',
    back: 'Step 1: Check "Test of Parallel Lines" -> require Sig. > 0.05 (H0: equal slopes across all ordinal thresholds). If Sig. <= 0.05, stop: the proportional-odds assumption is violated!\nStep 2: Go to "Parameter Estimates" -> skip "Threshold" rows (cutpoints) and read the "Location" row for your explanatory variable (Wald, df, Sig.).\nStep 3: Check the sign of Location Estimate (+ means higher X shifts responses toward higher ordinal categories).',
    caveat: 'If income is in single HKD, Location Estimate = .001 looks tiny only because 1 HKD is tiny (+1,000 HKD gives +1.0 logit shift); always judge significance by Wald & Sig. (.034 <= 0.05)!'
  },
  {
    id: 'FC94',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L12, Slide 85',
    front: 'According to the "Lazy Person\'s Guide" (L12 Slide 85), which tests DO vs DO NOT assume Homogeneity of Variance and Normality?',
    back: '- Assume BOTH Normality & Homogeneity of Variance: Independent-sample t-test, One-way ANOVA, Linear regression (on residuals).\n- Assume Normality ONLY (single sample/diff or unequal var allowed): One-sample t-test, Paired-sample t-test (on diffs), Welch\'s t-test (unequal var OK!), Pearson\'s correlation (both vars normal + linear).\n- Assume NEITHER Normality nor Homogeneity of Variance: Chi-squared test, Spearman\'s correlation, Mann-Whitney U, Kruskal-Wallis H, GzLM (uses response\'s own parametric distribution).',
    caveat: 'EVERY single inferential test in the table still requires INDEPENDENCE of observations!'
  },
  {
    id: 'FC95',
    topic: 'inferential',
    category: 'core',
    lectureRef: 'L5, L6, L12',
    front: 'How do you format a complete scientific statistical conclusion sentence in ENVM7015 across t-test, ANOVA, Correlation, Regression, and GzLM?',
    back: 'State direction + actual pattern + (Test name, test statistic with df, P-value, n):\n- Indep t: "...higher at Site A than Site B (Independent t-test, t18 = 5.00, P < 0.001)."\n- ANOVA: "...differed across habitats (One-way ANOVA, F2,27 = 10.79, P < 0.001)."\n- Corr: "...positively correlated (Pearson\'s correlation, r = 0.92, P < 0.001, n = 20)."\n- Reg: "...each +1 C added 98.6 W (Linear regression, F1,18 = 490, P < 0.001, R^2 = 0.97, n = 20)."\n- GzLM: "...exceeded 3 (Poisson GzLM, Wald chi^2_1 = 67.1, P < 0.001)."',
    caveat: 'Dr. Chiu\'s handwritten note on L6 Slide 46: "Provide actual nos.!" Always give the quantitative change/direction, not just "there was a significant relationship".'
  },
  {
    id: 'FC96',
    topic: 'inferential',
    category: 'caveat',
    lectureRef: 'L12, Slides 153-156',
    front: 'What are the exact exam-room logistics and OMR caveats for ENVM7015 tonight (19 Dec 2026, 6:30-8:30 p.m.)?',
    back: '- 50 questions in 2 hours (35% weight): Section A = 16 True/False; Section B = 34 Multiple Choice.\n- 1 mark each, NO penalty for wrong/unanswered -> NEVER leave any OMR bubble blank!\n- Open book: ONLY 1 piece of A4 paper (printed or handwritten, both sides allowed) + approved calculator.\n- OMR sheet requires HB PENCIL ONLY (no pen!).',
    caveat: 'Double-check every negative stem ("NOT", "INCORRECT"), every Levene/Parallel-Lines inequality (> 0.05 = OK), and every df after dropped/lost samples before shading!'
  },

  // =========================================================================
  // 6. EXAM FACE-PLANT TRAPS (24 dedicated cards: FC97 - FC120)
  // =========================================================================
  {
    id: 'FC97',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 8-10, 17',
    front: 'FACE-PLANT TRAP: "Pearson\'s r = 0.02 (P = 0.91) proves X and Y have no relationship of any kind." True or False?',
    back: 'FALSE! Pearson\'s r = 0 only rules out a LINEAR relationship. A strong non-monotonic U-shaped or hump-shaped curve (e.g., enzyme activity vs temperature) can yield r = 0 AND Spearman\'s rs = 0!',
    caveat: 'Always plot the X-Y scatterplot before concluding two variables are unrelated.'
  },
  {
    id: 'FC98',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 16, 37',
    front: 'FACE-PLANT TRAP: If you convert tree height from meters (m) to centimeters (cm, x 100), what happens to Pearson\'s r, R^2, and the regression slope b (where X = height)?',
    back: '- Pearson\'s r and R^2: COMPLETELY UNCHANGED (they are unitless and scale-invariant)!\n- Regression slope b (change in Y per 1 cm instead of per 1 m): divides by 100 (0.01x)!',
    caveat: 'Students constantly multiply r by 100 or forget that rescaling X changes Unstandardized B while leaving Standardized Beta, r, t, F, and P untouched.'
  },
  {
    id: 'FC99',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 16-17',
    front: 'FACE-PLANT TRAP: Which correlation shows a STRONGER linear association: r = +0.62 or r = -0.86?',
    back: 'r = -0.86 is much stronger! Strength depends strictly on the absolute magnitude |r| (0.86 > 0.62; R^2 = 74% vs 38%). The minus sign only indicates negative direction (Y falls as X rises).',
    caveat: 'In fast T/F scans, students see -0.86 < +0.62 and fall for "weaker".'
  },
  {
    id: 'FC100',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 39-41',
    front: 'FACE-PLANT TRAP: An SPSS simple regression shows Slope B = -4.20 and Model Summary R = .900, R Square = .810. What is Pearson\'s r?',
    back: 'r = -0.900 (NEGATIVE)! SPSS Model Summary always prints multiple R as a positive number (.900), so in simple regression you MUST attach the sign of the slope B (-4.20) to get r = -0.900!',
    caveat: 'Taking +sqrt(0.810) = +0.900 without checking the sign of B is a classic MC face-plant.'
  },
  {
    id: 'FC101',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 37-44',
    front: 'FACE-PLANT TRAP: From Wattage = 1078 + 98.6 * AirTemp fitted across summer days (14 C to 36 C), can you conclude AC units draw 1078 W during a 0 C freeze?',
    back: 'NO! While a = 1078 is the mathematical Y-intercept at X = 0, predicting at 0 C when data only span 14 C to 36 C is INVALID EXTRAPOLATION outside the observed domain (AC units would be turned off!).',
    caveat: 'Also watch the cousin trap: when asked for the CHANGE in Wattage from 25 C to 28 C (+3 C), never add 1078! Change = 3 x 98.6 = +295.8 W.'
  },
  {
    id: 'FC102',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 24-28, 70; L12, Slide 85',
    front: 'FACE-PLANT TRAP: You run Shapiro-Wilk (Sig. = .018), Levene\'s test (Sig. = .009), and One-Way ANOVA (Sig. = .002). A student cheers: "All three P < 0.05, so everything is significant and valid!"',
    back: 'TOTAL FACE-PLANT! You want Sig. > 0.05 on Shapiro-Wilk AND Sig. > 0.05 on Levene\'s test, and ONLY want Sig. <= 0.05 on the ANOVA F-test! Here BOTH normality (.018) and equal variance (.009) FAILED!',
    caveat: 'Before shading any SPSS item, ask: "Is this table testing an ASSUMPTION (want P > 0.05) or an EFFECT (want P <= 0.05)?"'
  },
  {
    id: 'FC103',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 81-100',
    front: 'FACE-PLANT TRAP: "A significant One-Way ANOVA across 4 beaches (F3,36 = 9.4, P < 0.001) proves all 4 beaches have different mean litter levels." True or False?',
    back: 'FALSE! Rejecting H0 in ANOVA only means AT LEAST ONE beach mean differs from at least one other (e.g., Beach 1 could be high while Beaches 2, 3, and 4 are virtually identical). You need Tukey HSD to see which pairs differ.',
    caveat: 'Equally deadly reverse trap: if omnibus ANOVA has P = 0.18 (> 0.05), do NOT cherry-pick a post-hoc pair with P = 0.04; stop at the non-significant omnibus F!'
  },
  {
    id: 'FC104',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 54-72',
    front: 'FACE-PLANT TRAP: Researchers measure 30 random hikers at Robin\'s Nest Park in 2024 and return to measure 30 random hikers at the SAME park in 2026. Paired t-test or Independent t-test?',
    back: 'INDEPENDENT-samples t-test (df = 30 + 30 - 2 = 58)! Even though it is "before and after" at the same park, the 30 hikers in 2026 are DIFFERENT individuals, not matched pairs!',
    caveat: 'Paired t-test (df = 29) would ONLY apply if the exact same 30 hikers (or same 30 fixed permanent trail plots) were re-measured in both years!'
  },
  {
    id: 'FC105',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 54-61',
    front: 'FACE-PLANT TRAP: Before an intervention, 20 rivers average 15.0 +/- 12.0 mg/L (SD); after, the same 20 rivers average 16.5 +/- 12.0 mg/L (SD). Since SD (12.0) dwarfs the 1.5 shift, must Paired t be non-significant?',
    back: 'NO! A paired t-test ignores between-river SD (12.0) and divides ONLY by the SE of the WITHIN-RIVER DIFFERENCES! If every single river rose steadily by ~1.5 +/- 0.4 mg/L, t = 1.5 / (0.4/sqrt(20)) = 16.8, P < 0.001!',
    caveat: 'That is the whole point of pairing: removing huge baseline variation across rivers/subjects!'
  },
  {
    id: 'FC106',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 106-119',
    front: 'FACE-PLANT TRAP: Can you run a Chi-Squared test on a 2 x 3 table of PERCENTAGES (e.g., 60% vs 40%) or group MEANS (e.g., 6.1 kg vs 8.2 kg)?',
    back: 'NEVER! Chi-squared contingency tests operate strictly on RAW FREQUENCY COUNTS of independent units. Feeding percentages into Chi-squared fabricates a fake sample size of 100 per row/column, and continuous means require t-test/ANOVA/GzLM.',
    caveat: 'Also verify each respondent contributes to ONLY ONE cell (if 50 people "tick all recycling bins they use", cells are non-independent and Chi-squared is invalid!).'
  },
  {
    id: 'FC107',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 110-118',
    front: 'FACE-PLANT TRAP: A 2 x 3 Chi-Squared survey interviews N = 300 citizens. Is df = 299, df = 294, df = 6, or df = 2?',
    back: 'df = 2! In a contingency table, df = (r - 1)(c - 1) = (2 - 1)(3 - 1) = 2; sample size N = 300 does NOT enter the df formula at all!',
    caveat: 'Contrast with a 1-variable Chi-squared Goodness-of-Fit test across k categories (e.g., testing equal preference across 4 bins): there df = k - 1 = 3.'
  },
  {
    id: 'FC108',
    topic: 'concepts',
    category: 'trap',
    lectureRef: 'L4, Slides 58-60; L6, Slides 62-66',
    front: 'FACE-PLANT TRAP: You count how many of 8 planted mangrove propagules survive in each plot (integers 0, 1, ..., 8). Count data -> Poisson GzLM?',
    back: 'NO: BINOMIAL GzLM (Logit link)! Because each plot has a fixed ceiling of n = 8 binary survival trials ("k out of n"), it follows a Binomial distribution. Poisson (Log link) is for UNBOUNDED counts (0, 1, 2, ... with no fixed upper trial limit, like crabs per quadrat)!',
    caveat: 'Ask yourself on every count question: "Is there a fixed n trials per unit (Binomial) or an open-ended event count (Poisson)?"'
  },
  {
    id: 'FC109',
    topic: 'concepts',
    category: 'trap',
    lectureRef: 'L4, Slides 61-62; L6, Slides 62-66',
    front: 'FACE-PLANT TRAP: Household waste recycling share is recorded as percentages from 5.2% to 88.4% (all > 0). Positive continuous numbers -> Gamma GzLM?',
    back: 'NO: BETA GzLM (Logit link)! Percentages/proportions (0% to 100%, rescaled to 0 to 1) are bounded at BOTH ends (0 and 1), so variance shrinks near 100% as well as 0%. Gamma is only for unbounded-above positive measurements (kg, ppm, HKD > 0)!',
    caveat: 'Seeing "%" or "proportion of time / share of waste" is your instant cue for Beta (Logit link).'
  },
  {
    id: 'FC110',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 76-78, 101-103',
    front: 'FACE-PLANT TRAP: "Mann-Whitney U and Kruskal-Wallis H test the null hypothesis that the group ARITHMETIC MEANS are equal." True or False?',
    back: 'FALSE! Rank-based non-parametric tests evaluate MEDIANS / ranked distributions (H0: Median_A = Median_B), NOT arithmetic means!',
    caveat: 'Watch Section A True/False statements that sneak the word "means" into a Mann-Whitney or Kruskal-Wallis definition.'
  },
  {
    id: 'FC111',
    topic: 'concepts',
    category: 'trap',
    lectureRef: 'L4, Slides 103-112',
    front: 'FACE-PLANT TRAP: Suppose in reality Site A truly IS more polluted than Site B (so H0 is FALSE). If you test at alpha = 0.05, what is the chance you commit a Type I error?',
    back: 'ZERO (0%)! A Type I error (false positive) is rejecting a TRUE H0. When H0 is actually FALSE, it is logically impossible to commit a Type I error; the only error possible is a Type II error (beta, failing to detect the real pollution)!',
    caveat: 'Conversely, when H0 is actually TRUE, it is impossible to commit a Type II error!'
  },
  {
    id: 'FC112',
    topic: 'sampling',
    category: 'trap',
    lectureRef: 'L3, Slides 71-73, 81-83',
    front: 'FACE-PLANT TRAP: "Surveyors stood outside Central MTR and approached passersby at random without preference, so this is Simple Random Sampling." True or False?',
    back: 'FALSE! Everyday "at random" street intercepting without a complete population SAMPLING FRAME and random-number selection is CONVENIENCE SAMPLING (non-probability), never Simple Random Sampling!',
    caveat: 'If there is no sampling frame (or fixed systematic interval across all entrants), it cannot be Simple Random Sampling.'
  },
  {
    id: 'FC113',
    topic: 'sampling',
    category: 'trap',
    lectureRef: 'L3, Slides 76-79',
    front: 'FACE-PLANT TRAP: A team groups all HK secondary schools into 18 districts, randomly picks 3 districts, and surveys every student in those 3 districts. Stratified or Cluster?',
    back: 'CLUSTER sampling! Because 15 districts were left completely unsampled and all members inside the 3 chosen districts were surveyed, the districts acted as clusters. Stratified sampling MUST sample from ALL 18 districts!',
    caveat: 'Quick memory hook: Stratified = SOME from ALL groups; Single-stage Cluster = ALL from SOME groups!'
  },
  {
    id: 'FC114',
    topic: 'citation',
    category: 'trap',
    lectureRef: 'L1, Slides 74-78, 90',
    front: 'FACE-PLANT TRAP: A 2023 paper has TWO authors (Yeung and Williams). In-text, a student writes "(Yeung et al. 2023)" on second mention to save words. Valid?',
    back: 'INVALID! "et al." ("et alii" = and others, plural) is ONLY used for 3 or more authors. A 2-author paper MUST write both surnames "(Yeung & Williams 2023)" on EVERY single mention throughout the entire report!',
    caveat: 'Also check punctuation: no comma before the year in (Yeung & Williams 2023) is standard in ENVM7015 slides, and never (Yeung et al., 2023).'
  },
  {
    id: 'FC115',
    topic: 'citation',
    category: 'trap',
    lectureRef: 'L1, Slides 58-63',
    front: 'FACE-PLANT TRAP: "Because I completely redrew Cheung\'s (2023) conceptual diagram from scratch in PowerPoint, it is now my own artwork and needs no citation." True or False?',
    back: 'FALSE (PLAGIARISM)! You need BOTH steps: (1) redraw/recreate the figure yourself (do not screenshot-paste), AND (2) cite the original author in the caption (e.g., "Adapted/modified from Cheung 2023"). Skipping EITHER step violates L1 rules!',
    caveat: 'Copying someone else\'s ideas, structure, or data visualization without acknowledgement is plagiarism even when re-illustrated.'
  },
  {
    id: 'FC116',
    topic: 'descriptive',
    category: 'trap',
    lectureRef: 'L4, Slides 28-31',
    front: 'FACE-PLANT TRAP: An exam table shows 7 stations: [14, 8, 22, 6, 30, 10, 18]. Under time pressure, a student picks the 4th number (6) as the Median!',
    back: 'CLASSIC FACE-PLANT! The raw table is UNSORTED! Always sort ascending FIRST: [6, 8, 10, 14, 18, 22, 30] -> 4th number = 14 (and Q1 = 2.5th = 9.0, Q3 = 5.5th = 20.0 -> IQR = 11.0)!',
    caveat: 'Make sorting your automatic Step 0 whenever you see a row of numbers on the exam paper!'
  },
  {
    id: 'FC117',
    topic: 'descriptive',
    category: 'trap',
    lectureRef: 'L4, Slides 40-44',
    front: 'FACE-PLANT TRAP: SPSS prints "Std. Deviation = 0.50 mg/L". What is the Sample Variance s^2: 0.25 or 0.71?',
    back: '0.25 mg^2/L^2! Variance = SD^2 = (0.50)^2 = 0.25! When SD < 1.0, squaring makes Variance SMALLER than SD; students panic and take sqrt(0.50) = 0.71 backwards!',
    caveat: 'Check BOTH ways: if SD = 4.0 -> Variance = 16.0 (not 2.0!); if SD = 0.5 -> Variance = 0.25 (not 0.71!).'
  },
  {
    id: 'FC118',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 65-66',
    front: 'FACE-PLANT TRAP: In Lecture 6 Slide 65, mean = 286.5 for positive real data maps to -0.0035 under the Gamma link function. Why is it NEGATIVE?',
    back: 'Because ENVM7015 uses the canonical NEGATIVE INVERSE link for Gamma: g(mu) = -1 / mu = -1 / 286.5 = -0.0035! Notice -1/mu is preserve-ordered: as mu INCREASES (from 100 to 286.5), -1/mu INCREASES (from -0.0100 toward 0 at -0.0035)!',
    caveat: 'Plain inverse (+1/mu) flips direction, whereas NEGATIVE inverse (-1/mu) preserves direction (larger positive B -> larger mean Y)!'
  },
  {
    id: 'FC119',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L6, Slides 98-100; L12, Slides 83-85',
    front: 'FACE-PLANT TRAP: In SPSS Ordinal Regression, Threshold [support=1.00] has Sig. = .012 while Location [income] has Sig. = .280 (Parallel Lines Sig. = .410). Does income affect support?',
    back: 'NO! Threshold rows (.012) only test whether category cutpoints differ from zero and say NOTHING about your predictor! Read ONLY the Location row for income: Sig. = .280 (> 0.05) -> income has NO significant effect!',
    caveat: 'Conversely, if Location [income] has Sig. = .012 but Test of Parallel Lines has Sig. = .003 (<= 0.05), the model is INVALID because equal slopes failed!'
  },
  {
    id: 'FC120',
    topic: 'concepts',
    category: 'trap',
    lectureRef: 'L12, Slides 153-156',
    front: 'FACE-PLANT TRAP: How are Section A True/False questions engineered to trip up fast readers, and what is your 5-second defense?',
    back: 'Half-true compound sentences! Clause 1 quotes a true lecture slide verbatim ("Dividing by n - 1 gives an unbiased variance estimate..."), while Clause 2 sneaks in one false twist ("...and ensures data follow a normal distribution").\nDefense: Split every T/F sentence at commas/conjunctions ("and", "because", "so", "whereas"). If ANY part is false, shade FALSE!',
    caveat: 'Scan extra hard for 7 poison words: "proves H0", "causes" (in surveys), "means" (in Mann-Whitney/Kruskal), "Log link" (with Gamma), "P = 0.000", "in the reference list" (with pers. comm. / unread original), and "eliminates selection bias" (with larger n)!'
  },
  {
    id: 'FC121',
    topic: 'concepts',
    category: 'trap',
    lectureRef: 'L2, Slides 16-24; L6, Slides 84-89',
    front: 'FACE-PLANT TRAP: District is coded in SPSS as 1 = HK Island, 2 = Kowloon, 3 = New Territories. A student runs Pearson\'s correlation between District (1-3) and Waste (kg) and gets r = 0.44, P = 0.015. Valid?',
    back: 'COMPLETELY INVALID! Numeric codes 1, 2, and 3 on a Nominal variable are arbitrary labels with no quantitative order or distance (swapping 1, 2, 3 would completely flip r!). District MUST be treated as a categorical Factor (One-Way ANOVA or GzLM comparing groups), never as a continuous predictor or mean ("Mean District = 2.1").',
    caveat: 'Always check "What type of data is it?" (L12 Slide 155 red note!) before looking at numbers in an SPSS column.'
  },
  {
    id: 'FC122',
    topic: 'sampling',
    category: 'trap',
    lectureRef: 'L3, Slides 71-86',
    front: 'FACE-PLANT TRAP: Poll A collects n = 6,500 voluntary online responses across HK; Survey B collects n = 320 responses via Stratified Random Sampling across all 18 districts. Which gives a more valid estimate of HK public opinion?',
    back: 'Survey B (n = 320 Stratified Random)! Increasing n to 6,500 in a voluntary/convenience poll only shrinks Standard Error around a BIASED, self-selected sample (people with strong opinions). Larger n shrinks random sampling error, NEVER non-random selection bias!',
    caveat: 'Do not fall for huge sample sizes when the sampling method is voluntary or convenience.'
  },
  {
    id: 'FC123',
    topic: 'descriptive',
    category: 'trap',
    lectureRef: 'L4, Slides 40-44',
    front: 'FACE-PLANT TRAP: For n = 5 readings [2, 4, 6, 8, 10], a student presses their calculator\'s population SD key and picks 2.83. What is the true Sample SD (s), and why was 2.83 in the options?',
    back: 'True Sample SD s = sqrt(40 / (5 - 1)) = sqrt(10) = 3.16! Distractor 2.83 comes from dividing by n = 5 (sqrt(40 / 5) = sqrt(8) = 2.83, population sigma_n), while 10.0 and 8.0 are the variances (forgot square root)!',
    caveat: 'On every small-n hand calculation, verify your calculator is using s (x_sigma_{n-1}), where s is ALWAYS slightly larger than sigma_n!'
  },
  {
    id: 'FC124',
    topic: 'descriptive',
    category: 'trap',
    lectureRef: 'L4, Slides 28-31',
    front: 'FACE-PLANT TRAP: Given N = 8 sorted values [10, 14, 18, 20, 24, 30, 36, 50], what is Q1 (25th percentile) under the ENVM7015 formula, and what two wrong formulas generate the trap distractors?',
    back: 'ENVM7015 formula: Position = 25(8 - 1)/100 + 1 = 2.75 -> 14 + 0.75(18 - 14) = 17.0!\nTrap distractors:\n- Using k(N + 1)/100 = 2.25 -> 14 + 0.25(4) = 15.0.\n- Using kN/100 = 2.0 -> 14.0 (or midpoint 16.0).',
    caveat: 'Write Position = k(N - 1)/100 + 1 in big letters on your 1-sheet A4 open-book note!'
  },
  {
    id: 'FC125',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 86-91',
    front: 'FACE-PLANT TRAP: An incomplete One-Way ANOVA table across k = 4 country parks (N = 28 plots total) gives SS_Between = 90 and SS_Within = 120. A student computes F = 90 / 120 = 0.75. Spot the face-plant!',
    back: 'Never divide SS_Between by SS_Within directly! Divide each by its df FIRST:\n- df_Between = k - 1 = 3 -> MS_Between = 90 / 3 = 30.0\n- df_Within = N - k = 24 -> MS_Within = 120 / 24 = 5.0\n- True F_{3,24} = 30.0 / 5.0 = 6.00 (highly significant, NOT 0.75)!',
    caveat: 'Also remember Total df = df_Between + df_Within = 3 + 24 = 27 = N - 1 (so total sample size N is ALWAYS Total df + 1 = 28, not 27!).'
  },
  {
    id: 'FC126',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L5, Slides 109-118',
    front: 'FACE-PLANT TRAP: A 2 x 2 contingency table (N = 100, row totals 30 & 70, column totals 40 & 60) has an OBSERVED count of 3 in the top-left cell. Must you abandon Pearson Chi-Square for Fisher\'s Exact Test?',
    back: 'NO! Check the EXPECTED count, NEVER the observed count! Top-left Expected E = (30 x 40) / 100 = 12.0 (>= 5), and the smallest expected cell in the entire table is (30 x 40) / 100 = 12.0 (>= 5)! Because ALL expected counts >= 5, Pearson Chi-Square is 100% valid!',
    caveat: 'Seeing an observed 0, 1, 2, or 3 with a large expected count (like 12.0) actually signals a strong deviation (O - E)^2 / E, NOT an assumption failure!'
  },
  {
    id: 'FC127',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L12, Slides 68-71',
    front: 'FACE-PLANT TRAP: An experiment fixes 5 temperature treatments (15, 20, 25, 30, 35 C, n = 6 tanks each). Shapiro-Wilk on Temperature X gives P = 0.011, and on pooled Oxygen Consumption Y gives P = 0.038, while Residuals give P = 0.64. Switch to Spearman?',
    back: 'NO: keep Linear Regression! OLS Linear Regression does NOT assume X is normal (fixed experimental levels are uniform by design!) and does NOT assume raw pooled Y is normal across X levels; it ONLY assumes the RESIDUALS (Y - Y_hat) are normal (P = 0.64 > 0.05 = PASS!) with homogeneous variance!',
    caveat: 'Running Shapiro-Wilk on fixed X levels or raw unadjusted Y instead of model residuals is one of Lecture 12\'s top assumption traps.'
  },
  {
    id: 'FC128',
    topic: 'inferential',
    category: 'trap',
    lectureRef: 'L3, Slides 42-48; L6, Slides 17, 46',
    front: 'FACE-PLANT TRAP: An observational cross-sectional survey across 40 urban estates finds Linear Regression F1,38 = 38.2, P < 0.001, R^2 = 0.50 between Green-Space % (X) and Asthma Visits (Y, B = -1.8). Can you conclude "Adding 10% green space causes 18 fewer asthma visits"?',
    back: 'NO! Despite using Regression with high R^2 and P < 0.001, the study is a NON-EXPERIMENTAL observational survey without manipulation or control of confounders (e.g., estate income, building age, highway proximity). Observational regression quantifies predictive association, NEVER proof of direct causation!',
    caveat: 'Eliminate any MC interpretation option that says an observational survey "proves X causes Y" or "guarantees reducing X will eliminate Y".'
  },
  {
    id: 'FC129',
    topic: 'citation',
    category: 'trap',
    lectureRef: 'L1, Slides 72-86, 90-93',
    front: 'FACE-PLANT TRAP: In a Name-Year report, a student numbers their Reference List 1 to 24, splits it into "Journal Articles" vs "Government Websites", and lists "(EPD 2024)" under "The Government of the HKSAR...". How many errors?',
    back: 'THREE errors!\n1. Name-Year Reference Lists are strictly ALPHABETICAL by first author surname/organization (never numbered 1-24; numbering belongs to Citation-Sequence).\n2. Never split references into sub-lists by source type (journals, books, and reports go in ONE single A-Z list).\n3. In-text author label "(EPD 2024)" must match the alphabetical lead entry in the Reference List so readers can find it immediately under E!',
    caveat: 'Every in-text citation (except pers. comm.) must have an exact 1-to-1 match in the Reference List, and every Reference List item must be cited in-text.'
  },
  {
    id: 'FC130',
    topic: 'sampling',
    category: 'trap',
    lectureRef: 'L3, Slides 90-94; L9, Slides 24-36',
    front: 'FACE-PLANT TRAP: To test whether a sewage outfall raises coastal E. coli, a student collects 25 water bottles from 1 outfall bay and 25 bottles from 1 reference bay, running an independent t-test with df = 48, P = 0.0003. Why does this study fail?',
    back: 'CLASSIC PSEUDOREPLICATION! The treatment factor (Outfall vs Reference) only has n = 1 bay per condition! The 25 bottles inside one bay are spatial subsamples measuring within-bay variation, NOT independent replicates of the outfall treatment (confounding outfall effect with bay-specific currents/geography)!',
    caveat: 'Fix: sample multiple independent outfall bays vs multiple independent reference bays (averaging subsamples within each bay so experimental unit n = number of bays)!'
  }
];
