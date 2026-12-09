"""BACK TO 1986 · Part 8 — viewers chose B: buy at one cent. No recap line (new-viewer-first hook). Ends on a new A/B vote."""
TEMPO = 1.15
SCENES = [  # (scene, line, lead-in, tail)
    ("hook", "L1", 0.0, 0.2),
    ("crash", "C1", 0.05, 0.15),
    ("buy", "B1", 0.05, 0.15),
    ("dad", "D1", 0.05, 0.2),
    ("cancel", "T1", 0.05, 0.2),
    ("dead", "F1", 0.05, 0.2),
    ("moon", "G1", 0.05, 0.2),
    ("danny", "K1", 0.05, 0.2),
    ("trap", "Z1", 0.05, 0.3),
    ("vote", "V1", 0.1, 2.2),
]
SEGS = {
    "L1": [("We bought *Bitcoin for one cent.*", 6), ("Then the exchange said:", 4), ("*\"that never happened.\"*", 3), ("And Danny made his *biggest mistake yet.*", 7)],
    "C1": [("*June 19th, 2011.*", 5), ("*5:15* in the evening.", 5), ("Someone started selling", 3), ("*hundreds of thousands* of Bitcoin at once.", 7), ("Within minutes,", 2), ("the price hit *one cent.*", 5)],
    "B1": [("I was *ready.*", 3), ("I bought *every Bitcoin I could.*", 6), ("*300,000* of them.", 5), ("For *$3,000.*", 4)],
    "D1": [("Dad asked *how much I spent.*", 6), ("I said: *\"$3,000.\"*", 5), ("He said:", 2), ("*\"That's the cheapest thing*", 4), ("*you've ever bought.\"*", 3)],
    "T1": [("Then the exchange *shut down.*", 5), ("For *a whole week.*", 4), ("And when it came back,", 5), ("*every trade* from the crash", 5), ("was *cancelled.*", 2), ("*Including mine.*", 2)],
    "F1": [("And here's the *crazy part.*", 5), ("We still had our *150,000 Bitcoin*", 9), ("from the basement.", 3), ("That November,", 2), ("Bitcoin fell to *$2.*", 5), ("Everyone said *it was dead.*", 5)],
    "G1": [("We *didn't sell.*", 3), ("In *April 2013,*", 5), ("Bitcoin hit *over $260.*", 7), ("In *November,*", 2), ("*over a thousand.*", 3), ("Our Bitcoin was worth", 4), ("*over $150 million.*", 6)],
    "K1": [("Then *Danny posted again.*", 4), ("A *screenshot* of his account,", 5), ("on the *same exchange.*", 4), ("*200,000 Bitcoin.*", 4), ("*All of it,*", 3), ("just sitting there.", 3)],
    "Z1": [("And I knew *what Danny didn't.*", 6), ("In *February 2014,*", 5), ("*Mt. Gox would collapse.*", 4), ("And *850,000 Bitcoin*", 6), ("would *disappear.*", 2), ("Either Danny *forgot…*", 3), ("or *it's a trap.*", 4)],
    "V1": [("So.", 1), ("A: *warn Danny,*", 3), ("and *save his Bitcoin.*", 4), ("B: *say nothing,*", 3), ("and let Danny *lose everything.*", 5), ("Comment *A or B.*", 4), ("The most-liked comment", 3), ("decides *Part 9.*", 3)],
}
