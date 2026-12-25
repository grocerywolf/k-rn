# Körn

Record live audio through a granular effect, in the browser. One HTML file, no dependencies, no build step. The grain engine is the Grains send from Dubräut, unchanged.

## Put it online

The microphone only works on a secure page, so host it: create a repo, upload every file in this folder, then Settings > Pages > Deploy from a branch > `main` / root. On Android, open the link in Chrome and choose Install app from the menu.

## Use it

1. Tap **Start input** and allow the microphone.
2. Pick a mode, set the tempo, and play.
3. Tap **Record**. Tap it again to stop. The take appears at the bottom, ready to play, rename, download or share.

- **Modes:** Mosaic, Haze, Tunnel, Blocks, Glide, Reverse.
- **Knobs:** Activity, Time (50 ms to 4 s), Pitch, Shape, Filter (low pass left, high pass right), Space and Level. Double tap resets a knob.
- **Hold** freezes the sound the grains are playing from.
- **Tempo:** 40 to 240 BPM, by knob, tap or one BPM at a time. Tapping also lines the beat up with your taps. Mosaic and Blocks follow it. The click is never recorded directly, but an open mic can hear it from a speaker.
- **Dry level:** how much untouched input is in the mix. Turn it to 0 to record only the grains.
- **Monitor:** plays the output live. Use headphones, or the mic will feed back. Recording works with it off.
- **Channels:** for an interface with an instrument on one input, choose that input.
- **Audio buffer:** Stable crackles less on slower phones but adds delay to what you hear.

Takes are 24-bit stereo WAV, up to 30 minutes each, stored in this browser (clearing the site's data removes them). The grains are mono; a stereo input stays stereo in the dry signal. If the app is killed while recording, all but the last few seconds comes back as a Recovered take.

| Key | Action |
| --- | --- |
| Space | Record / stop |
| H | Hold |
| T | Tap tempo |
| C | Click |
| M | Monitor |
