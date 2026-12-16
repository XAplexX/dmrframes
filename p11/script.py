"""BACK TO 1986 · Part 11 — the most-liked comment (17 likes) was B: walk away with Dad. The note from old Leo: Dad is gone in 2026; the box takes Leo home once. FINAL BIG CHOICE vote. No re-hooks (user removed them after the Part 10 test)."""
TEMPO = 1.15
SCENES = [
    ("hook", "L1", 0.0, 0.2), ("car", "T1", 0.05, 0.2), ("latch", "B1", 0.05, 0.2), ("note", "N1", 0.05, 0.2),
    ("gone", "W1", 0.05, 0.35), ("time", "D1", 0.05, 0.3),
    ("box", "K1", 0.05, 0.25), ("proud", "Z1", 0.05, 0.4), ("vote", "V1", 0.1, 2.2),
]
SEGS = {
    "L1": [("I walked away", 3), ("from *the only man*", 4), ("*who knew my future.*", 4), ("Then *my dad*", 3), ("*opened the box*", 3), ("he gave me.", 3)],
    "T1": [("We didn't say a word", 5), ("*in the car.*", 3), ("Then Dad said:", 3), ("*\"If he's really*", 3), ("*from the future,*", 3), ("why does he need you", 5), ("*to trust him?\"*", 3)],
    "B1": [("That night,", 2), ("Dad found *a hidden latch*", 5), ("on the box.", 3), ("Inside was", 2), ("*a folded note.*", 3), ("*In my handwriting.*", 3)],
    "N1": [("It said: *\"Leo.*", 3), ("*It's me.*", 2), ("*You, 40 years older.*", 4), ("*Danny told you the truth.*", 5), ("But he doesn't know", 4), ("*why I really sent you back.\"*", 6)],
    "W1": [("*\"In 2026,*", 3), ("*Dad is gone.*", 3), ("He died", 2), ("*the year before you left.*", 5), ("You never got", 3), ("*to say goodbye.*", 3)],
    "D1": [("I didn't send you back", 5), ("*to get rich.*", 3), ("I sent you back", 4), ("*to get more time*", 4), ("*with him.\"*", 2)],
    "K1": [("*\"The box takes you home.*", 5), ("*It works once.*", 3), ("Stay,", 1), ("and you never see", 4), ("*2026 again.\"*", 3)],
    "Z1": [("I looked up.", 3), ("Dad was reading", 3), ("*over my shoulder.*", 3), ("He just said:", 3), ("*\"Whatever you choose,*", 3), ("*I'm proud of you.\"*", 4)],
    "V1": [("So.", 1), ("*This is the last choice.*", 5), ("A: *go home to 2026.*", 6), ("B: *stay in the past*", 5), ("*with Dad, forever.*", 3), ("Comment *A or B.*", 4), ("The most-liked comment", 3), ("decides *the finale.*", 3)],
}
