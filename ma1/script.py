"""3 MONTHS ASLEEP · Part 1 (new series, the creator's own idea). A guy wakes from a 3-month coma: hospital bill 1 cent; "It's always been like that." Everything (and everyone's money) is a million times smaller, except his balance. No vote, no re-hooks."""
TEMPO = 1.15
SCENES = [
    ("hook", "H1", 0.0, 0.25), ("broke", "P1", 0.05, 0.3), ("crash", "A1", 0.05, 0.35), ("bank", "B1", 0.05, 0.25), ("bill", "C1", 0.05, 0.3),
    ("laugh", "D1", 0.05, 0.2), ("always", "E1", 0.05, 0.45), ("news", "N1", 0.05, 0.35), ("street", "F1", 0.05, 0.25), ("shrink", "G1", 0.05, 0.25),
    ("rich", "K1", 0.05, 0.45), ("only", "L1", 0.05, 0.3), ("oldman", "Q1", 0.05, 0.6), ("follow", "M1", 0.05, 1.8),
]
SEGS = {
    "H1": [("I woke up", 3), ("*from a 3-month coma.*", 4), ("My hospital bill", 3), ("*was 1 cent.*", 3)],
    "P1": [("Before the crash,", 3), ("*I was broke.*", 3), ("*4,200* in the bank.", 7), ("*Rent due Friday.*", 3)],
    "A1": [("The last thing I remember", 5), ("*is headlights.*", 2), ("Then nothing.", 2), ("*For 3 months.*", 3)],
    "B1": [("The first thing I did", 5), ("was check *my bank account.*", 5), ("*4,200.*", 4), ("Same as before.", 3)],
    "C1": [("Then the nurse", 3), ("handed me *the bill.*", 4), ("3 months of intensive care.", 5), ("*Total: 1 cent.*", 3)],
    "D1": [("*I laughed.*", 2), ("I thought it was a joke.", 6), ("So I asked her", 4), ("*why it was so cheap.*", 5)],
    "E1": [("She just looked at me", 5), ("and said:", 2), ("*\"What do you mean?*", 4), ("*It's always been like that.\"*", 5)],
    "N1": [("Then I saw the news", 5), ("on the TV.", 3), ("The richest man", 3), ("in the country?", 3), ("*Worth 8,000.*", 3)],
    "F1": [("On the way home,", 4), ("*a coffee cost*", 3), ("*a fraction of a cent.*", 5), ("A new car cost", 4), ("*less than my old lunch.*", 5)],
    "G1": [("*Everyone's money*", 2), ("*had shrunk a million times.*", 5), ("Everyone's,", 1), ("*except mine.*", 2)],
    "K1": [("*4,200.*", 4), ("In this world,", 3), ("*that's like 4 billion.*", 4)],
    "L1": [("And nobody remembers", 3), ("*it ever being different.*", 4), ("*Nobody but me.*", 3)],
    "Q1": [("At least,", 2), ("that's what I thought.", 4), ("Until an old man", 4), ("*stopped me*", 2), ("outside my building", 3), ("and whispered:", 2), ("*\"You remember too,*", 3), ("*don't you?\"*", 2)],
    "M1": [("*Follow for part 2.*", 4), ("*It gets weirder.*", 3)],
}
