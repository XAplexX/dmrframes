"""BACK TO 1986 · Part 10 — the most-liked comment (42 likes): "why not both? tell Dad everything and take him to see Danny". Leo tells Dad and they meet Danny together. Danny reveals he's from 2041 and was sent by an older Leo. RETENTION TEST: ending tease on frame 1 and mid-video re-hooks."""
TEMPO = 1.15
SCENES = [
    ("hook", "L1", 0.0, 0.2), ("tell", "T1", 0.05, 0.15), ("dad", "D1", 0.05, 0.2), ("tower", "M1", 0.05, 0.25), ("rh1", "H1", 0.05, 0.1),
    ("reveal", "R1", 0.05, 0.25), ("future", "F1", 0.05, 0.2), ("rh2", "H2", 0.05, 0.1), ("sent", "W1", 0.05, 0.3), ("box", "X1", 0.05, 0.2),
    ("offer", "K1", 0.05, 0.25), ("whisper", "Z1", 0.05, 0.3), ("vote", "V1", 0.1, 2.2),
]
SEGS = {
    "L1": [("I told my dad", 4), ("*I'm from the future.*", 4), ("Then we went to meet", 5), ("the *only other*", 3), ("*time traveler.*", 2), ("And he told us", 4), ("*who sent me back.*", 4)],
    "T1": [("*February 2014.*", 4), ("I told Dad *everything.*", 4), ("The year *I came from.*", 5), ("How I *always knew.*", 4), ("He listened *for an hour,*", 5), ("*without saying a word.*", 4)],
    "D1": [("Then he said: *\"I knew.*", 5), ("*Since the Super Bowl.*", 4), ("I was just waiting", 4), ("*for you to tell me.\"*", 5), ("And he grabbed", 3), ("*his car keys.*", 3)],
    "M1": [("Danny's address was", 3), ("*a glass tower*", 3), ("in *San Francisco.*", 3), ("*Top floor.*", 2), ("He was *waiting for us.*", 5), ("And for the first time,", 5), ("*I saw his face.*", 4)],
    "H1": [("*But that's not even*", 4), ("*the crazy part.*", 3)],
    "H2": [("*So who sent me back?*", 5)],
    "R1": [("He said:", 2), ("*\"I'm not from 2026,*", 5), ("*Leo.*", 1), ("*I'm from 2041.*", 4), ("*Fifteen years*", 2), ("*after you left.\"*", 3)],
    "F1": [("*\"In 2041,*", 3), ("you're the *richest man alive.*", 5), ("Everything you build", 3), ("starts with *the money*", 4), ("*you're making right now.*", 4), ("Including *a machine.\"*", 3)],
    "W1": [("*\"You sent yourself back,* Leo.", 5), ("*The old you.*", 3), ("Then *he sent me,*", 4), ("to make sure", 3), ("you'd make *every choice right.\"*", 5)],
    "X1": [("Dad looked at me", 4), ("like he'd *never seen me before.*", 6), ("Then Danny slid", 3), ("*a small black box*", 4), ("across the table.", 3)],
    "K1": [("*\"Older you built this.*", 4), ("It *takes you home,*", 4), ("to *2026.*", 3), ("It works *once.*", 3), ("But first,", 2), ("*you have to trust me.\"*", 5)],
    "Z1": [("On the way out,", 4), ("*Dad grabbed my arm*", 4), ("and whispered:", 2), ("*\"Leo.*", 1), ("*I don't believe*", 3), ("*a word he said.\"*", 4)],
    "V1": [("So.", 1), ("A: *trust Danny.*", 3), ("B: *walk away with Dad.*", 5), ("Comment *A or B.*", 4), ("The most-liked comment", 3), ("decides *Part 11.*", 3)],
}
