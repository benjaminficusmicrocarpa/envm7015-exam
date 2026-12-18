#!/usr/bin/env python3
"""
Automated acceptance linter for ENVM7015 question bank batches.
Implements the checks in AUTHORING_GUIDE.md Section 4.
"""

import json
import re
import sys
from collections import Counter
from pathlib import Path

ABSOLUTIST_WORDS = [
    r"\balways\b",
    r"\bnever\b",
    r"\bonly\b",
    r"\bcannot\b",
    r"\bforbidden\b",
    r"\bguarantees?\b",
    r"\bentirely\b",
    r"\bevery\b",
]

STOPWORDS = {
    "which", "following", "statement", "statements", "correct", "incorrect",
    "would", "should", "could", "about", "there", "their", "these", "those",
    "where", "while", "using", "based", "below", "table", "output", "study",
    "research", "report", "sample", "value", "values", "between", "under",
    "after", "before", "because", "other", "first", "second", "third",
    "written", "paper", "author", "authors", "group", "groups", "model",
    "test", "tests", "means", "result", "results", "level", "data", "from",
    "with", "that", "this", "have", "were", "been", "does", "what", "when",
    "most", "more", "than", "into", "over", "each", "both", "same", "true",
    "false", "student", "sentence", "entry", "reference", "citation", "hong",
    "kong", "environmental", "management",
}


def load_js_array(path: Path):
    """Load an exported JS array of question objects (JSON-formatted array inside export const X = [...];)."""
    text = path.read_text(encoding="utf-8")
    # Strip // line comments outside strings
    lines = []
    for line in text.splitlines():
        if line.strip().startswith("//"):
            continue
        lines.append(line)
    cleaned = "\n".join(lines)
    match = re.search(r"export\s+const\s+\w+\s*=\s*(\[.*\])\s*;", cleaned, re.S)
    if not match:
        raise ValueError(f"Could not find exported array in {path}")
    raw = match.group(1)
    # Try direct JSON parse first (batch files are valid JSON arrays)
    return json.loads(raw)


def tokenize(text: str):
    return set(re.findall(r"[a-zA-Z]{5,}", text.lower())) - STOPWORDS


def extract_primary_number(text: str):
    if len(text.split()) > 6:
        return None
    nums = re.findall(r"(?<![A-Za-z])-?\d+(?:\.\d+)?(?![A-Za-z])", text)
    if len(nums) == 1:
        return float(nums[0])
    return None


def lint_items(items, label="batch"):
    mc_items = [q for q in items if q.get("type", "mc") == "mc"]
    tf_items = [q for q in items if q.get("type") == "tf"]

    key_counts = Counter()
    longest_key_ids = []
    spread_fail = []
    absolutist_fail = []
    echo_fail = []
    numeric_spread_fail = []
    missing_meta = []

    tier_counts = Counter(q.get("difficulty", "unknown") for q in items)
    topic_counts = Counter(q.get("topic", "unknown") for q in items)

    for q in items:
        qid = q["id"]
        if not q.get("lectureRef") or not q.get("explanation"):
            missing_meta.append(qid)

        qtype = q.get("type", "mc")
        opts = q["options"]
        key_idx = q["answerIndex"]

        if qtype == "tf":
            if opts != ["True", "False"] or key_idx not in (0, 1):
                missing_meta.append(f"{qid}(bad-tf)")
            continue

        # MC checks
        key_counts[["A", "B", "C", "D"][key_idx]] += 1

        lengths = [len(o) for o in opts]
        max_len = max(lengths)
        min_len = max(1, min(lengths))
        ratio = max_len / min_len
        if lengths[key_idx] == max_len and min(lengths) < max_len:
            longest_key_ids.append(qid)
        if ratio > 1.35:
            spread_fail.append((qid, round(ratio, 2), lengths))

        # Absolutist words in distractors (unless key also has absolutist)
        key_abs = any(re.search(p, opts[key_idx], re.I) for p in ABSOLUTIST_WORDS)
        dist_abs = []
        if not key_abs:
            for i, o in enumerate(opts):
                if i == key_idx:
                    continue
                for p in ABSOLUTIST_WORDS:
                    m = re.search(p, o, re.I)
                    if m:
                        dist_abs.append((i, m.group(0)))
        if dist_abs:
            absolutist_fail.append((qid, dist_abs))

        # Stem keyword echoed in key ONLY (0 distractors)
        stem_words = tokenize(q["question"])
        opt_words = [tokenize(o) for o in opts]
        key_only_echo = []
        for w in stem_words:
            in_key = w in opt_words[key_idx]
            in_dist = any(w in opt_words[i] for i in range(len(opts)) if i != key_idx)
            if in_key and not in_dist:
                key_only_echo.append(w)
        if key_only_echo:
            echo_fail.append((qid, sorted(key_only_echo)))

        # Numeric spread check
        nums = [extract_primary_number(o) for o in opts]
        if all(n is not None and n > 0 for n in nums):
            nratio = max(nums) / min(nums)
            if nratio > 3.0:
                numeric_spread_fail.append((qid, round(nratio, 2), nums))

    n_mc = max(1, len(mc_items))
    longest_pct = (len(longest_key_ids) / n_mc) * 100
    abs_pct = (len(absolutist_fail) / n_mc) * 100
    neg_stems = [q["id"] for q in mc_items if re.search(r"\b(NOT|INCORRECT|EXCEPT|LEAST)\b", q["question"])]

    # Case-study structural checks if caseId is present
    case_items = [q for q in items if q.get("caseId")]
    case_errors = []
    if case_items:
        by_case = {}
        for q in case_items:
            by_case.setdefault(q["caseId"], []).append(q)
        for cid, group in sorted(by_case.items()):
            if len(group) != 5:
                case_errors.append(f"{cid}: count={len(group)} (need 5)")
            if len({g.get("caseStem") for g in group}) != 1:
                case_errors.append(f"{cid}: mismatched caseStem")
            if len({g.get("caseTitle") for g in group}) != 1:
                case_errors.append(f"{cid}: mismatched caseTitle")
            n_tables = sum(1 for g in group if g.get("table"))
            if n_tables < 2:
                case_errors.append(f"{cid}: tables={n_tables} (need >= 2)")
            n_topics = len({g.get("topic") for g in group})
            if n_topics < 3:
                case_errors.append(f"{cid}: topics={n_topics} (need >= 3)")
            if any(g.get("difficulty") == "recall" for g in group):
                case_errors.append(f"{cid}: has recall tier item")

    print(f"=== LINT REPORT: {label} ===")
    print(f"Total items: {len(items)} (MC: {len(mc_items)}, T/F: {len(tf_items)})")
    print(f"Topics: {dict(topic_counts)}")
    print(f"Tiers:  {dict(tier_counts)}")
    print(f"MC Key balance: {dict(sorted(key_counts.items()))}")
    print(f"Key is (tied-)longest: {len(longest_key_ids)}/{len(mc_items)} ({longest_pct:.1f}%) [target <= 25%] -> {longest_key_ids}")
    print(f"Length spread > 1.35x: {len(spread_fail)} -> {spread_fail}")
    print(f"Absolutist distractors: {len(absolutist_fail)}/{len(mc_items)} ({abs_pct:.1f}%) [target <= 8%] -> {absolutist_fail}")
    print(f"Stem-word key-only echo: {len(echo_fail)} [target 0] -> {echo_fail}")
    print(f"Numeric spread > 3x: {len(numeric_spread_fail)} -> {numeric_spread_fail}")
    print(f"Negative stems: {len(neg_stems)}/{len(mc_items)} ({len(neg_stems)/n_mc*100:.1f}%) [target <= 10%] -> {neg_stems}")
    if case_items:
        print(f"Case studies: {len({q['caseId'] for q in case_items})} cases ({len(case_items)} items), errors: {case_errors}")
    print(f"Missing metadata: {missing_meta}")

    passed = (
        longest_pct <= 25.0
        and len(spread_fail) == 0
        and abs_pct <= 8.0
        and len(echo_fail) == 0
        and len(numeric_spread_fail) == 0
        and len(missing_meta) == 0
        and len(case_errors) == 0
    )
    print(f"OVERALL: {'PASS' if passed else 'NEEDS FIXES'}")
    return passed


def main():
    if len(sys.argv) < 2:
        print("Usage: lint_questions.py <batch_file.js> [...]")
        sys.exit(1)
    all_items = []
    for arg in sys.argv[1:]:
        p = Path(arg)
        items = load_js_array(p)
        all_items.extend(items)
    ok = lint_items(all_items, label=", ".join(sys.argv[1:]))
    sys.exit(0 if ok else 2)


if __name__ == "__main__":
    main()
