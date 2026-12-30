#!/usr/bin/env python3
"""Count words, sentences and concrete details in LLM explanations.
Usage: python3 -I count.py FILE...   (fenced code is excluded; a sentence ends at . ! ? before a capital or backtick, or at a line break)"""
import re, sys

DETAILS = {  # concrete facts a correct answer to the prompt should contain
    "AT TIME ZONE": r"AT TIME ZONE",
    "half-open range": r"half-open|\[from, *to\)|< *'?\d{4}-\d\d-\d\d",
    "23:59:59 warning": r"23:59:59",
    "bare date = UTC midnight": r"UTC midnight|00:00 UTC|07:00",
    "index / WHERE warning": r"\bindex",
    "SQL example": r"(?-i:\bSELECT\b|\bWHERE\b.*[<>]=?)",  # case-sensitive: prose "select" is not SQL
}

FENCE = re.compile(r"^[ \t]*```.*?^[ \t]*```[^\n]*$", re.S | re.M)  # fences may be indented in lists

def stats(text):
    code_lines = sum(m.group(0).count("\n") - 1 for m in FENCE.finditer(text))
    prose = FENCE.sub(" ", text)  # sentences are counted on prose only
    # a line break also ends a sentence: headings and list items carry no full stop
    sents = [s for line in prose.splitlines() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z`])", line)
             if re.search(r"\w", s)]
    words = [len(s.split()) for s in sents]
    found = [k for k, rx in DETAILS.items() if re.search(rx, text, re.I)]
    return sum(words), len(sents), round(sum(words) / len(sents), 1), max(words), sum(w > 20 for w in words), found, code_lines

for f in sys.argv[1:]:
    w, n, avg, mx, over, found, code = stats(open(f).read())
    print(f"{f}\tprose words {w}\tsentences {n}\tavg {avg}\tmax {mx}\t>20w {over}\tcode lines {code}\tdetails {len(found)}/{len(DETAILS)}")
