"""3 MONTHS ASLEEP · Part 2. The old man (Walter) was the first: coma 30 years ago, world 1,000x cheaper, "They took it." Max ignores the warning, buys a sports car (250), a penthouse and his old building; unknown message: "We know what you are. Stop spending. Or we'll put you back to sleep." No vote."""
TEMPO = 1.15
SCENES = [
    ("hook", "H1", 0.0, 0.3), ("walter", "W1", 0.05, 0.35), ("took", "T1", 0.05, 0.4), ("who", "X1", 0.05, 0.45), ("warn", "G1", 0.05, 0.4),
    ("ignore", "I1", 0.05, 0.3), ("dealer", "B1", 0.05, 0.3), ("cash", "P1", 0.05, 0.3), ("spree", "L1", 0.05, 0.3), ("landlord", "R1", 0.05, 0.35),
    ("night", "N1", 0.05, 0.25), ("msg", "M1", 0.05, 0.4), ("car", "K1", 0.05, 0.6), ("follow", "F1", 0.05, 1.8),
]
SEGS = {
    "H1": [("The old man", 3), ("*knew my secret.*", 3), ("He said I'm not", 4), ("*the first person*", 3), ("this happened to.", 3), ("*He was.*", 2)],
    "W1": [("30 years ago,", 3), ("*Walter fell into a coma too.*", 6), ("When he woke up,", 4), ("everything was", 2), ("*a thousand times cheaper.*", 4), ("*Except his savings.*", 3)],
    "T1": [("I asked him", 3), ("what happened to his money.", 5), ("He looked away", 3), ("and said:", 2), ("*\"They took it.\"*", 3)],
    "X1": [("I asked him who they are.", 6), ("He said:", 2), ("*\"The people who make sure*", 5), ("*everyone forgets.\"*", 2)],
    "G1": [("Then he grabbed my arm.", 5), ("*\"Whatever you do,*", 3), ("*don't spend it.*", 3), ("*They're watching.\"*", 2)],
    "I1": [("*Of course,*", 2), ("*I didn't listen.*", 3)],
    "B1": [("The next morning,", 3), ("I walked into", 3), ("*a car dealership*", 3), ("and pointed at", 3), ("*the most expensive car*", 4), ("they had.", 2), ("The price?", 2), ("*250.*", 4)],
    "P1": [("*I paid in cash.*", 4), ("The salesman just stared.", 4), ("He'd never seen", 3), ("*that much money*", 3), ("in his life.", 3)],
    "L1": [("By lunch,", 2), ("I owned *a sports car,*", 5), ("*a penthouse,*", 2), ("and the building", 3), ("*where I used to rent.*", 5)],
    "R1": [("For the first time in my life,", 7), ("*rent wasn't a problem.*", 4), ("*I was the landlord now.*", 5)],
    "N1": [("That night,", 2), ("*my phone buzzed.*", 3), ("A message from", 3), ("*an unknown number.*", 3)],
    "M1": [("*\"We know what you are.*", 5), ("*Stop spending.*", 2), ("*Or we'll put you*", 4), ("*back to sleep.\"*", 3)],
    "K1": [("I looked out the window.", 5), ("*A black car*", 3), ("was parked across the street.", 5), ("*Then its headlights turned on.*", 5)],
    "F1": [("*Follow for part 3.*", 4)],
}
