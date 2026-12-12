#!/bin/bash
set -e
python3 - <<'P' > jobs.txt
import json
for k in json.load(open('clips.json')):
    print(k['id'],k['part'],k['a'],k['b'])
P
while read id part a b; do
  d=$(python3 -c "print(round($b-$a,3))"); dd=$(python3 -c "print(round(($b-$a)/1.03,3))")
  fo=$(python3 -c "print(round($dd-0.35,3))")
  ffmpeg -nostdin -v error -y -ss $a -t $d -i /home/claude/p$part/out/Back_To_1986_Part$part.mp4 -loop 1 -i ov/${id}_strip.png -loop 1 -i ov/${id}_hook.png -filter_complex \
  "[0:v]setpts=(PTS-STARTPTS)/1.03,scale=1124:1998,crop=1080:1920:22:39,fps=24[v];[v][1:v]overlay=0:0:shortest=1[v2];[v2][2:v]overlay=0:0:shortest=1:enable='lt(t,3)',fade=t=in:st=0:d=0.12,fade=t=out:st=$fo:d=0.35,format=yuv420p[vo];[0:a]asetpts=PTS-STARTPTS,atempo=1.03,afade=t=in:d=0.12,afade=t=out:st=$fo:d=0.35[ao]" \
  -map "[vo]" -map "[ao]" -t $dd -c:v libx264 -crf 21 -preset veryfast -c:a aac -b:a 160k -movflags +faststart out/$id.tmp.mp4
  mv out/$id.tmp.mp4 out/$id.mp4
  ffmpeg -nostdin -v error -y -ss 1.2 -i out/$id.mp4 -frames:v 1 -q:v 3 out/$id.jpg
done < jobs.txt
