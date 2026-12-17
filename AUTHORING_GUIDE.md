# ENVM7015 Question Bank — Hardening Guide (before expanding to 100)

Scope: the 50 MC items in `data/questions.js` (built by agy). Benjamin has done one
full practice pass. Verdict: **the items are not challenging enough because the
options leak the answer through their shape and register, not because the topics are
easy.** This guide fixes the leaks before writing another 50 items.

---

## 1. What is wrong right now (measured, not impression)

| Leak | Measured on the 50 items | Why it makes the item easy |
|---|---|---|
| Answer position | B = 29, C = 11, A = 9, D = 1 | Guessing "B" every time scores **58%**. Options are never shuffled in `app.js`, so the position is fixed and visible. |
| Correct answer is the longest option | **37 / 50 (74%)** are tied-longest; average length 91.7 chars for the key vs 60.2 for distractors | A student who cannot answer the topic can still pick "the long option with the explanation in it". |
| Absolutist distractor wording | **25 / 50 (50%)** have a distractor with *always / never / only / cannot / forbidden / every / guarantee* | The distractor rules itself out grammatically. Real exams make wrong answers sound reasonable. |
| Teaching register in the key | 12 keys contain "because …", ";" or a two-clause justification | Only the key reads like a lecture sentence; the three witnesses read like stubs. |
| Different-category options | Q10, Q15, Q16, Q41, Q42, Q44 mix answer families (e.g. "One-way ANOVA" next to "Chi-squared test" next to "No difference") | Elimination by category membership replaces reasoning. |
| Shared-value options | Q33 has SE = 0.60 m in both A and D; Q28 has the correct median 24 in only one option | Partial work (computing just the median) finishes the item; or the item collapses to 50-50. |
| Keyword echo | Q11 "same 80 hikers… four times", Q13 "every 5th quadrat", Q35 "SAME 15 stations", Q44 "monotonic, non-linear", Q45 "3 m" | The stem names the cue that the correct option repeats; no need to know the decision rule. |
| One-step stems | 25 of 50 are labelled "Core" = pure definition recall (Q6, Q8, Q15, Q30, Q31, Q43) | Open book + 1 A4 cheat sheet makes recall items free marks. |

Difficulty label mix today: Core 25, Applied 15, SPSS 6, Calculation 4. There is no
"hard / exam-level" tier at all.

Other structural gaps against the real paper format (50 Q = 16 T/F + 34 MC, 2 h):

- No True/False items and no "which statement is NOT / which combination is correct".
- No "spot the error in the student's sentence" items.
- No reverse-calculation items (give SE and SD, ask for n) and no two-step items
  (a step that changes n or df before the formula is chosen).
- No items on: failing to reject H0 ≠ H0 proved; P < 0.05 ≠ large effect; CI vs
  P-value; non-significant ≠ "the groups are the same"; one-tailed direction and when
  it is chosen a priori.

---

## 2. Authoring spec (house style)

### 2.1 Stem
1. 1–3 sentences, concrete setting with numbers. A decision must be requested:
   *which test / which row to read / which sentence may be written in the report /
   which value / which statement is correct*.
2. **Remove the spoiler and add a competing cue.** If the design cue is "same
   stations", add "one post-storm sample was lost" so df becomes 14 − 1 = 13, not 14.
   If the cue is "every 5th quadrat", add that the spacing matches a tidal creeks
   feature (makes the periodic-bias trap real rather than stated).
3. Never put the answer's technical term in the stem when the skill being tested is
   choosing the term. Say "the same 15 stations before and after" — do not add
   "paired".
4. Definition-recall wording ("what is the difference between X and Y",
   "which is the highest quality") is not allowed in the new batch except in the
   small recall tier.

### 2.2 Options — the part that matters
1. **Four options, one family, one grammar, similar length** (longest ≤ 1.3× the
   shortest; all complete sentences or all noun phrases; no option carries a
   parenthetical justification the others lack).
2. **Every option must be reachable by a real mistake.** Write the wrong answers as
   the values/sentences produced by specific errors, not as negations of the key:
   - used n instead of n − 1 → 12.8 instead of 16.0 (already good in Q32)
   - read the wrong Levene row; P(H0 | data); df = 2n − 2 for paired; used
     k·N/100 instead of k(N − 1)/100 + 1; treated Beta proportion as Poisson.
3. **Ban the absolutist tell.** No *always, never, only, cannot, strictly forbidden,
   guarantees, entirely, any* in a distractor unless the true answer is equally
   absolute. Say "is not acceptable as a scientific source" instead of "strictly
   forbidden".
4. **No keyword echo.** If a word appears in the stem and in exactly one option, the
   item is broken. Distribute cue words or rename the options.
5. **Parallel numeric packaging.** If the key is a pair (median + IQR), every option
   is a pair of the same shape, and the shared component (the median) is the same in
   all four so the student must finish the hard half. Never let one option be the
   only one with the easy half right.
6. **Same-family numeric options.** For calculations use 4 plausible numbers of the
   same magnitude (18.0 / 19.0 / 20.0 / 21.0 is fine; 14 vs 33 is not). Rough rule:
   every option within 3× of each other and consistent with the units.
7. **Negative stems** ("which is NOT", "which is INCORRECT") limited to ≤ 10% of the
   bank, and never the only exposure of a concept.
8. One best answer, 4 options, no "all of the above", no "none of the above".

### 2.3 Key and explanation
- Key position balanced across the bank (each of A–D within 20–30 per 100). Plus the
  app must shuffle options at render (see §5) so position never carries information.
- Explanation: (a) why the key is right in one sentence, (b) why **each** distractor
  is wrong, named by the error that produces it. This also proves §2.2(2) was met.
- `lectureRef` always filled; `difficulty` becomes a 3-tier field:
  `recall` / `apply` / `exam` (was Core/Applied/SPSS/Calculation).

### 2.4 Question-type menu for the new items
| Type | Share | What the student must do |
|---|---|---|
| A. Design/test selection with two cues | 20% | resolve two competing cues, then pick |
| B. SPSS / table output reading | 20% | pick the row, read the right column, write the report sentence |
| C. Calculation, 1–2 steps | 20% | compute; one distractor is the "skipped-step" value |
| D. Spot the error in a student's sentence | 10% | diagnose a misconception stated confidently |
| E. Statement discrimination / NOT | 10% | compare 4 full statements, none obviously absurd |
| F. Reverse calculation (given SE and SD → n) | 10% | invert a formula |
| G. True/False (paper Section A style) | 10% | 16 items to mirror the real paper; needs app support |
| Recall | 15% of bank max | existing best items only; write no new recall items |

---

## 3. Blueprint for 100 items

| Topic | Current (50) | Target (100) | recall / apply / exam |
|---|---|---|---|
| Citation & plagiarism | 8 | 14 | 3 / 6 / 5 |
| Sampling plan & design | 10 | 20 | 3 / 10 / 7 |
| Basic statistical concepts | 8 | 16 | 3 / 8 / 5 |
| Descriptive statistics | 8 | 16 | 2 / 8 / 6 |
| Inferential statistics | 16 | 34 | 4 / 18 / 12 |
| **Total** | **50** | **100** | **15 / 50 / 35** |

Rules for the expansion:
1. Keep at most 15 of the existing 50 as the recall tier; the other 35 existing items
   are rewritten (not kept) to the spec above.
2. Write in batches of 12–15 by topic, never 100 at once. After each batch: run the
   linter (§4), show 5 items to Benjamin, then continue.
3. At least 60 items must involve a table, an output excerpt, or a computed number.
4. Every SPSS item uses a different table shape than the existing five (add:
   chi-square output, correlation matrix, Mann-Whitney Ranks table, paired-t output,
   ANOVA Descriptives, Model Summary with adjusted R², Exp(B) in a logistic GzLM,
   K-S table).
5. No concept is tested twice with the same distractor set; if a concept is tested
   twice, the second item must be a different type from §2.4.

---

## 4. Automated acceptance checks (run before showing any batch)

| Check | Pass threshold |
|---|---|
| Key position balance | each letter 20–30 of 100 |
| Key is (tied-)longest | ≤ 25 of 100 |
| Option length spread within item | max/min ≤ 1.35 |
| Absolutist words in distractors | ≤ 8 items per 100 |
| Stem word echoed in exactly one option | 0 items |
| Numeric options spread | max/min ≤ 3 (same units) |
| Keyword-cue items ("same X before and after" + option says "paired") | 0 |
| Fast-model leak test: a small LLM answers stems + options with no lecture notes | 25–45% correct; any item the fast model gets right is flagged |
| Answerable test: the same item with the lecture reference text | ≥ 95% correct |

The fast-model test is the most valuable one: it catches shape leaks that a human
linter misses. It can be run with Hermes in a clean prompt (no course content, no
answer key in the prompt).

---

## 5. App changes that come with the expansion
1. **Shuffle options at render** with a per-question seeded permutation kept in
   state (so explanation and review still line up). Without this, the A–D balance is
   cosmetic.
2. **Record which option was picked for each item** in `localStorage`, exposed as a
   per-question distractor table. Any distractor picked by < 5% of wrong answers is a
   dead distractor and gets rewritten.
3. **Difficulty filter** on the new 3-tier field, and a "show only exam-tier" mode.
4. Optional: a T/F question type (Section A) if the final bank includes it.

---

## 6. Worked rewrites (target register)

### 6.1 Q23 — P-value (removes the long-key tell)
Stem: *An independent-samples t-test comparing PM2.5 between two districts gives
P = 0.03. Which statement is the correct reading of this number?*

| Option | Text | Verdict |
|---|---|---|
| A | If H0 is true, results at least this extreme occur 3% of the time. | key |
| B | There is a 3% probability that H0 is true, given these data. | P(H0 \| D) confusion |
| C | There is a 97% probability that Ha is true, given these data. | complement confusion |
| D | There is a 3% probability the difference was due to chance. | the everyday phrasing; wrong |

All four are one sentence, all contain 3% or 97%, none is absurd.

### 6.2 Q28 — Median and IQR (removes the shared-value leak)
Same table (N = 9: 12, 15, 18, 20, 24, 28, 32, 36, 45), ask for Median and IQR.
Every option has median 24:

| Option | Pair | Error that produces it |
|---|---|---|
| A | Median 24, IQR 14 | key |
| B | Median 24, IQR 15.25 | used k·N/100 with no +1, interpolated |
| C | Median 24, IQR 16.5 | used N instead of N − 1 inside the formula |
| D | Median 24, IQR 18 | read Q3 at rank 8 |

The median no longer eliminates anything; only the percentile rule does.

### 6.3 Q1 — In-text citation (all four forms are typographically legal)
Four authors, 2024:

| Option | Text | Rule being tested |
|---|---|---|
| A | (Ho, Chan, Lee & Wong 2024) | all names → only for two authors |
| B | (Ho et al. 2024) | key: 3+ authors, no comma |
| C | (Ho et al., 2024) | APA comma tell |
| D | (Ho & Wong 2024) | first and last only |

### 6.4 New item sketch — paired t-test (two-step stem)
*Turbidity is measured at the same 15 river stations before and after a storm. One
station's post-storm sample was lost. Assuming normality of differences, the test
statistic has how many degrees of freedom?* → 14 observations remain, df = 13.
Distractors: 14 (n − 1 for 15), 27 (2n − 2 on 14), 28 (2 × 15 − 2).
