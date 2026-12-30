"""3 MONTHS ASLEEP · Part 3. Men in grey suits; Max flees to Walter; old newspaper: same men, never aged; Walter: "They put me back to sleep" (woke rich at 30, woke again at 60); "They always come at midnight"; 11:59, knocking. No vote."""
TEMPO = 1.15
SCENES = [
    ("hook", "H1", 0.0, 0.3), ("window", "X1", 0.05, 0.4), ("run", "A1", 0.05, 0.3), ("mirror", "R1", 0.05, 0.4), ("door", "B1", 0.05, 0.4), ("walls", "Y1", 0.05, 0.3),
    ("paper", "C1", 0.05, 0.3), ("noage", "D1", 0.05, 0.5), ("sleep", "E1", 0.05, 0.4), ("years", "F1", 0.05, 0.4), ("cant", "Z1", 0.05, 0.5),
    ("clock", "G1", 0.05, 0.4), ("knock", "K1", 0.05, 0.7), ("follow", "M1", 0.05, 1.8),
]
SEGS = {
    "H1": [("Two men in grey suits", 5), ("got out of *the black car.*", 6), ("And they walked", 3), ("*straight to my door.*", 4)],
    "X1": [("I watched them", 3), ("from my window.", 3), ("Then one of them", 4), ("*looked up.*", 2), ("*Right at me.*", 3)],
    "A1": [("I ran down the back stairs,", 6), ("jumped into my new car,", 5), ("and drove to", 3), ("*the only person*", 3), ("*who'd believe me.*", 3)],
    "R1": [("In my mirror,", 3), ("*the black car*", 3), ("was right behind me.", 4), ("Then it just turned off.", 5), ("Like they already knew", 4), ("*where I was going.*", 4)],
    "B1": [("Walter opened the door", 4), ("before I even knocked.", 4), ("He just said:", 3), ("*\"You spent it,*", 3), ("*didn't you?\"*", 2)],
    "Y1": [("Inside, every wall", 3), ("*was covered in*", 3), ("*newspaper clippings.*", 2), ("*30 years of them.*", 4)],
    "C1": [("Then he showed me", 4), ("*an old newspaper*", 3), ("from 30 years ago.", 4), ("In the photo,", 3), ("*the same two men*", 4), ("*in grey suits.*", 3)],
    "D1": [("*They hadn't aged*", 3), ("*a single day.*", 3)],
    "E1": [("I asked him", 3), ("how he lost everything.", 4), ("He said:", 2), ("*\"I didn't lose it.*", 4), ("*They put me back to sleep.\"*", 6)],
    "F1": [("He woke up *rich at 30.*", 6), ("Then they put him", 4), ("*back to sleep.*", 3), ("When he woke up again,", 5), ("*he was 60.*", 3), ("*Everyone he loved was gone.*", 5)],
    "Z1": [("Then he said something", 4), ("I'll never forget:", 3), ("*\"They can't take*", 3), ("*what you don't have.\"*", 4)],
    "G1": [("Then he looked at the clock", 6), ("and whispered:", 2), ("*\"They always come*", 3), ("*at midnight.\"*", 2)],
    "K1": [("*It was 11:59.*", 4), ("And someone", 2), ("*was knocking*", 2), ("*on the door.*", 3)],
    "M1": [("*Follow for part 4.*", 4)],
}
