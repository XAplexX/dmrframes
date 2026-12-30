# Back to 1986 — production plan (Claude runs this; creator only approves)

## Schedule (Europe/Vienna)
- Post a new part every Monday and Thursday at 10:00. The first is Part 9 on Fri 11 Dec at 10:00.
  - Why: Metricool best-time data for both Instagram and TikTok peaks at 10:00 on weekdays (second peak 18:00).
  - Weekends are about half as strong.
  - Part 4, the viral one, went out on a Wednesday at 11:07.
  - A 3–4 day gap gives each part its full reach window and gives the vote time to settle; posting 4 parts in 5 days hurt reach.
- Production day is the day before posting:
  - 13:00: read the vote (the most-liked top-level comment on the newest Reel, Instagram plus TikTok) and write the script.
  - Generate the voice, render, and make the cover and captions.
  - Send everything to the creator and ASK FOR APPROVAL (MP4, cover, Instagram caption, TikTok caption).
- On approval:
  - Push to GitHub XAplexX/dmrframes branch `videos` partN/.
  - Create 2 Metricool posts (Instagram REEL and TikTok) for the next 10:00 slot.
  - If approval arrives after 10:00 on post day, use 18:00 that day; if later than that, use the next day at 10:00.
- NEVER post without the creator's explicit OK in chat.
- After posting: the comment-reply hourly task handles replies (the first 3 hours get every comment), and the 6-hour stats task reports.
- After each post, schedule the next production check-in (send_later into this session).

## Standing rules
- Voice: ElevenLabs Revenant b3tuFWghbXYRa9Cs9MJf, eleven_v4. No whisper effects, no breaths.
- One take per generation; never repeat generation calls.
- SFX and music are synthesized (audio.py). No Epidemic Sound. No paid video generation.
- 1080×1920 at 24 fps; the Node canvas pipeline is in p8/render. Target −14.3 LUFS, −1.5 dB peak; caption SNR must be ≥ 8 dB.
- Hook: the first frame carries standalone big text. No "You voted…" recap. The caption starts with the hook, then "(Part N of Back to 1986. Part 1 is on my profile.)"
- The cover must be TikTok-safe (key content in y 240–1680) and work standalone.
- The follow ask is in-scene (sticky note "FOLLOW FOR PART N+1"). No copyrighted characters or logos. No "send them this" line.
- Instagram caption: at most 5 hashtags. TikTok caption: short.
- Avoid anything Instagram may flag.

## STORY ARC — PART 12 IS THE LAST PART (the creator decided this on 9 Dec; do not forget)
- Part 9 posts Fri 11 Dec 10:00. Mt. Gox collapses and the vote's consequences play out.
- Part 10 posts Mon 14 Dec 10:00. Danny confronts Leo; reveal who Danny really is.
- Part 11 posts Thu 17 Dec 10:00. The final big choice (last A/B vote).
- Part 12 posts Mon 21 Dec 10:00. FINALE: no new vote. Back in 2026: what it all changed. The payoff points viewers to Part 1 on the profile, and it ends with a teaser for the new story.
- Votes still steer each part, but the story must land its ending in Part 12.
- Safety valve: if Part 9 performs worse than Part 8, tighten the arc (Part 11 can become the finale). Ask the creator before changing the finale number.
- Tue 15 Dec: confirm the 2 next-series options for the Part 12 finale vote with the creator (see below).
- The new story's Part 1 posts Mon 28 Dec 10:00 (skip Christmas week); production is Sun 27 Dec 13:00. Same approval rule.

## FIRST-HOUR REPLIES (creator asked on 11 Dec)
- For every new part, when scheduling the Metricool posts, also create one-shot scheduled tasks (create_trigger with run_once_at, NOT send_later, so they run on automatic approval) at +15, +30 and +45 minutes after the post time, using the prompt in firsthour_prompt.txt.
- Each check-in replies to EVERY new comment on Instagram and TikTok, using the Google Drive reply log with claim-before-reply.
- Then the hourly task (:51) takes over, and it answers everything for the first 3 hours.
- Also schedule a +7-minute check that the post actually went live.

## WINDSOR CACHE NOTE (found 11 Dec)
- Instagram comment reads can be hours old.
- Filters do NOT bust the cache. The options argument does: read three times, with {"media_relationship":"owned"}, with {"media_relationship":["owned"]}, and with no options, then merge.

## PART 12 FINALE VOTE = NEXT SERIES (creator decided 11 Dec)
- Part 12 still has no story vote. Its final A/B vote is: which series comes next.
- Candidates: A) "Back to 2010" (woke up in 2010 with a 2026 brain; Bitcoin was 8 cents) vs B) "Texts from 2036" (my phone gets texts from my future self).
- Confirm or adjust the two options with the creator on Tue 15 Dec, using the latest stats.
- The most-liked comment on Part 12 picks the series. Read that vote on Sun 27 Dec 13:00, then produce the winner's Part 1 for Mon 28 Dec 10:00 (same approval rule).
- Part 12's caption and pinned comment should present both options clearly. Make it a hype moment: "You decide what I make next."

## RETENTION HOOKS: TEST ON PART 10 ONLY (creator decided 11 Dec)
- First frame: under the big standalone hook, add a small SPECIFIC ending tease. Example: "(his real name is at the end 👀)". Never a generic "wait for the end", and the promise must be truly paid off at the end.
- Mid-video re-hooks at the ~30–40 s drop-off point (Part 9 average watch was 0:35 of 1:32): on-screen "But that's not even the crazy part…", a quick flash-forward to the ending moment, or a "3 weeks later…" jump. Use 1–2 per video.
- This is a TEST on Part 10 only. About 48 h after Part 10 posts, compare it with Part 9 at the same age: average watch time (Part 9 was 0:35), the share still watching at 35 s (TikTok retention), skip rate, and views.
- Report the result to the creator and let them decide whether Parts 11+ keep the hooks. Do NOT add them to Part 11 unless the creator says yes.

## TRIAL REELS (creator decided 12 Dec: fully automatic, 2/day, no approval, but send each one to the creator)
- Task trig_01VJ2f1cLdhFcuT4Pbze8h6h runs at 13:17 and 19:17 Vienna. Each run posts the next clip from trials/queue.json (GitHub videos branch) as an Instagram Trial Reel via Windsor create_video_post with trial_params MANUAL. It logs "TRIAL <id>" in the Drive log folder before posting, and sends the creator a push with the watch link.
- Clips are made by /home/claude/trials/make.sh: 15–30 s standalone moments from past parts, cut at line boundaries, with a new hook band for the first 3 s, a "FULL STORY · PART N ON MY PROFILE" strip, 1.03× speed and a 1.04 crop, so they're not duplicates.
- Anti-flag rules:
  - Max 2/day, and never repost a segment.
  - Unique caption per clip with ≤4 hashtags.
  - Synthesized audio only.
  - MANUAL graduation (followers never get spammed).
  - No engagement bait.
- Refill: a batch of 14 = 1 week. The next batch is made Dec 18 (send_later), and each new part should add 2–3 clips to the queue.
- If the creator dislikes a clip, delete it (Windsor delete_media) and drop that style.

## STATUS LOG
- Part 10 approved 13 Dec, posts Mon 14 Dec 10:00. Its re-hooks are SPOKEN plus text (the creator prefers spoken).
- Part 11 production: Wed 16 Dec 13:00, starting with the retention test result.

## 14 Dec updates
- Trial reels CANCELLED by the creator (task trig_01VJ2f1cLdhFcuT4Pbze8h6h and the batch refill are disabled). Don't make or post trial reels.
- Windsor fresh-data fix: pass options {"media_relationship":"owned","run":"<UTC YYYYMMDDHHmm>"}. The unique value forces a fresh read (cache_age {}). Every reply task uses this now.

## 16 Dec updates
- Part 11 approved and scheduled for Thu 17 Dec 10:00 (Metricool IG 471474704, TikTok 471474756). GitHub videos/part11/.
- Spoken re-hooks REMOVED: the creator decided after the Part 10 test (no clear gain). Part 11 has none; Part 12 and future parts: no re-hooks unless the creator asks.
- Part 11 vote: A = go home to 2026, B = stay in the past with Dad, forever. Part 12 = FINALE, production Sun 20 Dec 13:00 (reminder scheduled), posts Mon 21 Dec 10:00.
- NEXT-SERIES VOTE in Part 12: A) "Back to 2010" vs B) the creator's own idea: a guy crashes his car, lies in a coma for 3 months, wakes up and the money is worth a million times less (fictional currency/country). It replaces "Texts from 2036". The creator can still change this before Sunday.
- Trial reels: the 3 posted ones stay up (creator's choice). No new trial reels.
- First-hour reply tasks for Part 11: 10:22 / 10:37 / 10:52 Vienna; live check 10:12.
- 16 Dec 17:53 UPDATE: NO next-series vote. The creator picked the next series himself: the coma/currency story (crash, 3-month coma, money worth a million times less; fictional currency/country). Part 12 ends with a teaser for it, a follow sticky and a fun comment question instead of a vote. New series Part 1: produce Sun 27 Dec 13:00, post Mon 28 Dec 10:00.
- 16 Dec 17:55 PREMISE CORRECTION (creator): during his 3-month coma, everything becomes 1,000,000x CHEAPER and everyone's balance shrinks by the same amount. ONLY HIS balance stayed the same, so he wakes up insanely rich. (Not "his money is worth less".)

## COMA STORY (next series, creator's own idea; latest version 16 Dec 17:56, replaces earlier notes)
- A guy crashes his car and wakes up after a 3-month coma.
- He checks his bank balance and thinks nothing of it.
- Then the hospital bill arrives: 1 cent. He's shocked and thinks they're joking.
- He asks why it's so cheap. The hospital: "What do you mean? It's always been like that."
- The world is now a million times cheaper (prices and everyone's money), and NOBODY remembers it ever being different. Only his balance stayed the same, so he's suddenly insanely rich. It's not a currency reform: reality itself changed while he was out.
- Use a fictional currency and country. Built-in mystery for later parts: why does only he remember, and why was only his money untouched?
- 16 Dec 18:45: 6-hour stats updates TURNED OFF at the creator's request (uses too much of his limit). Don't send stats updates unless he asks.
- 16 Dec 18:45: comment replies switched from hourly to EVERY 4 HOURS (:51 past 0/4/8/12/16/20 Vienna) to save the creator's limit. First-hour replies (+15/+30/+45) after each new part stay.
- 16 Dec 18:47: first-hour replies changed to EVERY 30 MIN: +30 and +60 after a part goes live (Part 11: 10:37 and 11:07 Vienna). No +15/+45 runs anymore.

## 23 Dec: NEW SERIES "3 MONTHS ASLEEP" STARTED
- Finale (Part 12) posted Mon 21 Dec: IG 2,117 views / 0 comments after 2 days (no vote = no comments).
- Reply tasks failed 21–23 Dec: Claude usage limit reached.
- Part 1 of "3 Months Asleep" made on 23 Dec at the user's request ("do it now"), posted Wed 23 Dec 12:03 right after approval (Metricool IG 482147504, TikTok 482147546; GitHub videos/ma1/). Pipeline in /home/claude/n1.
- User feedback on the first draft: "I want more story, better graphics, not that blank/pale" → v2 has detailed colorful scenes (hospital room, apartment, rainy road, street, night building, TV news) and extra beats. KEEP THIS STANDARD.
- Characters: Max (broke, 4,200 balance), the nurse, the old man who remembers. No currency name.
- Part 2: produce Sun 27 Dec 13:00, post Mon 28 Dec 10:00. Rhythm Mon/Thu 10:00. No voting.
- 27 Dec: Part 2 made (75 s; Walter was the first, "they" took his money, Max's spree, threat text, black car). Approved; scheduled Mon 28 Dec 10:00 (Metricool IG 488093754, TikTok 488093779; GitHub videos/ma2/). Pipeline /home/claude/n2. First-hour replies 10:37/11:07. Part 3: produce Wed 30 Dec 13:00, post Thu 31 Dec 10:00.
- 30 Dec: workspace was reset; pipeline restored from this branch (p10 base + p8 helpers + ma2). Part 3 made (75 s; grey-suit men, Walter's clippings, 1996 newspaper with the same un-aged men, "They put me back to sleep", "They can't take what you don't have", midnight, 11:59 knocking). Approved; scheduled Thu 31 Dec 10:00 (Metricool IG 494024847, TikTok 494024871; GitHub videos/ma3/). First-hour replies 10:37/11:07. Part 4: produce Sun 3 Jan 13:00, post Mon 4 Jan 10:00.
- RESTORE RECIPE: base renderer + fonts in p10/ (render.js, kit.js, lib*.js, props.js, package*.json, fonts/, voices.py), p6helpers.js/p7props.js in p8/render/, latest scenes in ma3/ (full standalone ma3/render + ma3/fonts also stored); npm ci; pip install --break-system-packages pyloudnorm soundfile.
