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
