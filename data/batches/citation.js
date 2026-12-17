export const CITATION_QUESTIONS = [
  {
    "id": 1,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Name-year in-text citation (3+ authors)",
    "lectureRef": "L1, Slides 74-78",
    "difficulty": "recall",
    "question": "A journal article written by three authors (Ho, Li, and Ng) was published in 2024. Under the name-year system taught in ENVM7015, which parenthetical form is correct at the end of a sentence?",
    "options": [
      "(Ho, Li & Ng 2024)",
      "(Ho et al. 2024)",
      "(Ho et al., 2024)",
      "(Ho & Ng, 2024)"
    ],
    "answerIndex": 1,
    "explanation": "In the ENVM7015 name-year format, works with three or more authors use the first surname followed by 'et al.' and the year with no comma: (Ho et al. 2024). Listing all four names applies to two-author works only; adding a comma after 'et al.' follows APA rather than the course convention; listing first and last authors omits the middle authors improperly."
  },
  {
    "id": 2,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Citation-sequence reference ordering",
    "lectureRef": "L1, Slides 87-91",
    "difficulty": "recall",
    "question": "You are preparing a manuscript that uses the numbered citation-sequence style. How should entries in the reference list be ordered?",
    "options": [
      "Alphabetically by the first author's surname",
      "Chronologically from oldest year to newest year",
      "By order of first appearance in the text",
      "By publication category, journals before reports"
    ],
    "answerIndex": 2,
    "explanation": "In the citation-sequence system, references are numbered consecutively in the exact order they first appear in the body text. Alphabetical order belongs to the name-year system; chronological ordering is used within a single author's works in name-year lists; grouping by source type is not used in either system."
  },
  {
    "id": 3,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Personal communications",
    "lectureRef": "L1, Slide 85",
    "difficulty": "recall",
    "question": "Dr. D. M. Paterson emailed you unpublished field measurements of intertidal biofilm thickness. How should this source be handled under ENVM7015 citation rules?",
    "options": [
      "Cite DM Paterson (pers. comm.) in text; omit from reference list.",
      "Cite (Paterson 2026) in text; add his email to reference list.",
      "Cite (Paterson, unpubl.) in text; attach email to reference list.",
      "Cite DM Paterson (pers. comm.) in text; list date in reference list."
    ],
    "answerIndex": 0,
    "explanation": "Personal communications are acknowledged in-text as 'DM Paterson (pers. comm.)' and are not required in the reference list because readers cannot retrieve private correspondence. Listing an email address, using 'unpubl.' with an attachment, or adding a reference-list entry violates the retrievability rule."
  },
  {
    "id": 4,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Same author and same year",
    "lectureRef": "L1, Slides 72-79",
    "difficulty": "apply",
    "question": "Your report cites both 2022 mangrove papers by K. H. Leung listed below. Under the name-year system, how should the paper on sediment carbon be cited in-text and placed in the reference list?",
    "table": {
      "caption": "Draft Sources by K. H. Leung (2022)",
      "headers": ["Order cited in text", "Title", "Journal"],
      "rows": [
        ["Cited 1st", "Tidal flushing in Deep Bay mangroves", "Marine Pollution Bulletin"],
        ["Cited 2nd", "Carbon burial in Mai Po mudflats", "Estuarine, Coastal and Shelf Science"]
      ]
    },
    "options": [
      "Cite as (Leung 2022b); list second by order of citation.",
      "Cite as (Leung 2022-2); list second by order of citation.",
      "Cite as (Leung 2022a); list first by journal impact.",
      "Cite as (Leung 2022a); list first by title alphabet."
    ],
    "answerIndex": 3,
    "explanation": "When the same author publishes two works in the same year, lowercase letters (a, b) follow the alphabetical order of their titles in the reference list: 'Carbon burial...' precedes 'Tidal flushing...', so it is (Leung 2022a) and listed first. Ordering by appearance in text mixes citation-sequence with name-year; hyphenated numbers (-2) are non-standard; journal impact is never used for sorting."
  },
  {
    "id": 5,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Secondary citation",
    "lectureRef": "L1, Slide 81",
    "difficulty": "apply",
    "question": "You read Chan (2015), which summarizes habitat loss estimates from Corlett (2000), a book you could not obtain directly. Which pairing of in-text notation and reference list entry is valid?",
    "options": [
      "In-text: (Corlett 2000, as cited in Chan 2015); list Chan (2015).",
      "In-text: (Corlett 2000, as cited in Chan 2015); list both works.",
      "In-text: (Corlett 2000); list Corlett (2000) from Chan's bibliography.",
      "In-text: (Chan 2015); list both Corlett (2000) and Chan (2015)."
    ],
    "answerIndex": 0,
    "explanation": "A secondary citation credits the original work while naming the source actually read: (Corlett 2000, as cited in Chan 2015), and only the work you actually read (Chan 2015) goes into the reference list. Listing Corlett (2000) without reading it breaks the rule that every reference-list entry must have been directly consulted."
  },
  {
    "id": 6,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Non-English reference formatting",
    "lectureRef": "L1, Slide 84",
    "difficulty": "apply",
    "question": "You are citing a 2024 Chinese-language government water quality report in an English ENVM7015 dissertation. Which title format in the reference list follows course guidelines?",
    "options": [
      "Xianggang Haishui Shuizhi Baogao 2024 [Written in Chinese].",
      "Hong Kong Marine Water Quality Report 2024 (EPD Technical Series).",
      "Hong Kong Marine Water Quality Report 2024 [Written in Chinese].",
      "Xianggang Haishui Shuizhi Baogao 2024 [Translated from Chinese]."
    ],
    "answerIndex": 2,
    "explanation": "Non-English materials must have their titles translated into English (not transliterated into Pinyin) and appended with the language tag '[Written in Chinese]'. Using Pinyin fails the translation requirement; omitting the language tag hides that the source is non-English."
  },
  {
    "id": 7,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Multiple works in one parenthetical block",
    "lectureRef": "L1, Slides 79-80",
    "difficulty": "apply",
    "question": "You want to cite two papers by Sakai (1939 and 1976) alongside a paper by Williams (1994) in one parenthetical block using the name-year system. Which format is correct?",
    "options": [
      "(Sakai 1939; Sakai 1976; Williams 1994)",
      "(Sakai 1939, 1976; Williams 1994)",
      "(Sakai 1939 & 1976, Williams 1994)",
      "(Williams 1994; Sakai 1976, 1939)"
    ],
    "answerIndex": 1,
    "explanation": "Multiple works by the same author are collapsed with commas separating years in chronological order, and different authors are separated by semicolons: (Sakai 1939, 1976; Williams 1994). Repeating the surname unnecessarily, using '&' between years, or reversing chronological order (1976, 1939) violates name-year formatting."
  },
  {
    "id": 8,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Reference quality hierarchy",
    "lectureRef": "L2, Slide 41",
    "difficulty": "apply",
    "question": "A student is evaluating four sources to support a quantitative claim about coral bleaching in Hong Kong. Based on the ENVM7015 reference hierarchy, which source ranks HIGHEST?",
    "table": {
      "caption": "Candidate Sources for Literature Review",
      "headers": ["Code", "Source Type", "Details"],
      "rows": [
        ["S1", "Published NGO report", "WWF Hong Kong Marine Conservation Review (2024)"],
        ["S2", "Conference proceedings", "Proceedings of the 12th Asian Marine Biology Symposium (2023)"],
        ["S3", "Master's thesis", "Unpublished MPhil thesis, HKU (2025)"],
        ["S4", "University handout", "ENVM7015 Lecture 2 course slides (2026)"]
      ]
    },
    "options": [
      "S1: Published NGO conservation report",
      "S3: Unpublished Master's thesis",
      "S4: University lecture slide handout",
      "S2: Symposium conference proceedings"
    ],
    "answerIndex": 3,
    "explanation": "The ENVM7015 reference quality hierarchy ranks: Peer-reviewed journal papers > Books/chapters > Conference proceedings (S2) > Published NGO/government reports (S1) > Theses/dissertations (S3) > Personal communications. Course handouts/slides (S4) are not acceptable scientific references."
  },
  {
    "id": 9,
    "type": "tf",
    "topic": "citation",
    "subtopic": "Turnitin similarity score",
    "lectureRef": "L1, Slides 64-68",
    "difficulty": "apply",
    "question": "True or False: Under ENVM7015 academic integrity guidelines, a Turnitin similarity index below 15% confirms that a submitted report is free of plagiarism.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 1,
    "explanation": "False. Lecture 1 emphasizes that Turnitin has no fixed 'passing' percentage. A report with a low similarity score can still contain unacknowledged copying, close paraphrasing, or uncredited translation, while a higher score may reflect properly quoted or bibliographic text."
  },
  {
    "id": 10,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Reference list audit",
    "lectureRef": "L1, Slides 82-86",
    "difficulty": "exam",
    "question": "A student using the name-year system drafted the four reference-list entries below. Which entry contains a formatting error under ENVM7015 rules?",
    "table": {
      "caption": "Draft Reference List Excerpt (Name-Year System)",
      "headers": ["Entry", "Formatted Reference"],
      "rows": [
        ["E1", "Chan, K. (2023). Coastal microplastics in Tolo Harbour. Marine Pollution Bulletin, 188, 114620."],
        ["E2", "Yeung, C. (2022). Xianggang Shidi Huifu Zhengce [Written in Chinese]. EPD Technical Report."],
        ["E3", "Wong, T. & Lee, S. (2021). Urban heat islands in Kowloon. Building and Environment, 195, doi:10.1016/j.buildenv.2021.107741."],
        ["E4", "Ho, M., Li, R. & Ng, P. (2024). Intertidal biofilm recovery. Marine Ecology Progress Series, 712, 45-58."]
      ]
    },
    "options": [
      "E2: non-English title uses Pinyin instead of English.",
      "E1: article number omits the journal issue number.",
      "E3: DOI replaces a standard journal page range.",
      "E4: three authors are listed instead of et al."
    ],
    "answerIndex": 0,
    "explanation": "E2 violates ENVM7015 rules because non-English titles must be translated into English, not transliterated into Pinyin. E1 is valid (journal issue numbers are not required, and article numbers can replace page ranges); E3 is valid (DOIs can replace page numbers); E4 is valid (reference list entries list all three authors rather than abbreviating to et al.)."
  },
  {
    "id": 11,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Figure reproduction and plagiarism",
    "lectureRef": "L1, Slides 58-63",
    "difficulty": "exam",
    "question": "In the Introduction of her report, a student screenshots a bar chart from Cheung (2023), pastes the image directly into Word, and adds 'Source: Cheung (2023)' to the caption. How does ENVM7015 classify this practice?",
    "options": [
      "Acceptable because the caption credits Cheung (2023).",
      "Improper unless redrawn or digitized with full credit.",
      "Acceptable if moved to the Appendix with full credit.",
      "Improper unless Cheung (2023) is an open-access paper."
    ],
    "answerIndex": 1,
    "explanation": "Lecture 1 specifies that pasting figures or tables directly from published papers is improper even with a caption citation; students should recreate or digitize the data into their own figure and acknowledge the original source. Moving a pasted image to the Appendix or relying on open-access status does not satisfy the recreation requirement."
  },
  {
    "id": 12,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Self-plagiarism and unacknowledged translation",
    "lectureRef": "L1, Slides 54-60",
    "difficulty": "exam",
    "question": "A student translates two paragraphs from his own previously graded Chinese undergraduate dissertation into English and submits them in an ENVM7015 assignment without citation. Which assessment is accurate?",
    "options": [
      "Self-plagiarism alone, since translation changes the wording.",
      "Uncredited translation alone, since he wrote the Chinese text.",
      "Both self-plagiarism and uncredited translation apply here.",
      "No plagiarism, since he translated his own unpublished thesis."
    ],
    "answerIndex": 2,
    "explanation": "Reusing one's own previously graded work without acknowledgement is self-plagiarism, and translating text from another language without citing the source is also plagiarism. Both apply here; translating does not erase self-plagiarism, authorship does not waive translation acknowledgement, and unpublished theses are still covered by plagiarism rules."
  },
  {
    "id": 13,
    "type": "mc",
    "topic": "citation",
    "subtopic": "Citation-sequence repeat citation & range",
    "lectureRef": "L1, Slides 87-91",
    "difficulty": "exam",
    "question": "Using the citation-sequence style, a student cites four new papers together in the Introduction as [1-4]. Later in the Discussion, she cites the second of those four papers again. How should it be numbered?",
    "options": [
      "Assign [5] in the Discussion and add a fifth reference entry.",
      "Write [2] in the Discussion and move it to position five.",
      "Write [1-4] again so the original cited group stays intact.",
      "Reuse [2] in the Discussion and keep its entry at 2."
    ],
    "answerIndex": 3,
    "explanation": "In the citation-sequence system, each source keeps the single number assigned upon its first appearance throughout the entire paper, and appears once in the reference list at that number. Assigning [5] creates a duplicate entry; moving it breaks numbering in the Introduction; repeating [1-4] cites three irrelevant papers."
  },
  {
    "id": 14,
    "type": "tf",
    "topic": "citation",
    "subtopic": "Intent and close paraphrasing",
    "lectureRef": "L1, Slides 53-57",
    "difficulty": "exam",
    "question": "True or False: A student who accidentally forgets an in-text citation while closely paraphrasing a published paragraph with minor synonym swaps has still committed plagiarism.",
    "options": [
      "True",
      "False"
    ],
    "answerIndex": 0,
    "explanation": "True. Lecture 1 defines plagiarism as copying combined with the absence of proper acknowledgement, regardless of intent. Close paraphrasing with minor word edits without acknowledgement still constitutes plagiarism."
  }
];
