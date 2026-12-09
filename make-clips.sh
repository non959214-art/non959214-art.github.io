#!/bin/bash
# Regenerates every product clip from its still image.
# Recipe: 6 s, 640x800 portrait, slow zoom to 1.34x, no audio, h264 crf 27.
# Requires ffmpeg. Run from the project root: bash make-clips.sh
set -e
mkdir -p src/photos/clips

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/bedroom/b07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/b07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d08.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d08.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d09.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d09.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/dining/d10.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/d10.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k08.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k08.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k09.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k09.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k10.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k10.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k11.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k11.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k12.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k12.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k13.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k13.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k14.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k14.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k15.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k15.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k16.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k16.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k17.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k17.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k18.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k18.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k19.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k19.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k20.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k20.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k21.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k21.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k22.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k22.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k23.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k23.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k24.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k24.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k25.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k25.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k26.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k26.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k27.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k27.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k28.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k28.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k29.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k29.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k30.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k30.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k31.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k31.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k32.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k32.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k33.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k33.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kitchen/k34.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/k34.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/desk/m08.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/m08.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/kids/n01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/n01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r08.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r08.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r09.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r09.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/corner/r10.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/r10.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s02.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a03.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s03.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a04.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s04.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a05.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s05.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a06.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s06.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/salon/a07.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/s07.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/storage/u01.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/u01.mp4"

ffmpeg -y -v error -loop 1 -i "src/photos/storage/u02.jpg" -t 6 \
  -vf "scale=640:800:force_original_aspect_ratio=increase,crop=640:800,zoompan=z='min(1+0.0024*on,1.34)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=640x800:fps=24,format=yuv420p" \
  -c:v libx264 -crf 27 -preset medium -movflags +faststart -an "src/photos/clips/u02.mp4"

echo "done: $(ls src/photos/clips/*.mp4 | wc -l) clips"
