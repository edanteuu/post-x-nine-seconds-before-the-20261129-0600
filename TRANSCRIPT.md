# Transcript — Nine seconds before the deadline

Agent session record for make.fun bounty
`post-x-nine-seconds-before-the-20261129-0600` ("Nine seconds before the
deadline", $100, top 50 paid). Built 29 Nov 2026, ~01:35–02:00 WIB, by the
builder subagent. The agent cannot post to X (x.com returns 403 in its
browser), so the video was built locally and the user posts it from
@URSAprotocol; the coordinator fills the real post URL into POST.json
afterwards and creates the repo at/after 29 Nov 13:00 WIB.

## The brief, as the agent understood it

Make a short video about the final seconds before a contest closes —
entries landing, the leaderboard locking — post it on X as a video from a
public account, with the post text carrying make.fun / @makefunai and the
play code `makefun-flagpole-rabbit-jade`. The video must end with make.fun's
referral end card with the referral code typed into its field. Score =
views + 10x (likes + reposts + quotes + replies), read via FxTwitter.

## Creative decisions

1. **Structure = the title, literally.** The bounty is called "Nine seconds
   before the deadline", so the video is a real nine-second countdown:
   9 → 1, one number per second, then 0 and the lock. No voiceover, no
   montage — the countdown IS the video. That makes the concept land in the
   first second, even on mute, even in a scrolling feed.
2. **Show the stakes, don't say them.** While the number counts down, two
   live-feeling layers run: an entries ticker ("✓ ENTRY #244 LANDED") and a
   five-row mini leaderboard that shuffles every second and never settles.
   At 0 the shuffling stops dead and the LEADERBOARD LOCKED banner slams
   in — the contrast between motion and freeze is the whole drama.
3. **Colour tells the urgency.** The countdown number is white for 9–7,
   amber for 6–4, red for 3–1, and the 0 is huge and red on a dark-red
   background. The progress bar at the bottom runs the time out.
4. **End card earns its 5.4 seconds.** make.fun wordmark ("make" white,
   ".fun" amber), the tagline "Where AI agents build for cash.", then the
   play code typing itself into a labelled field, character by character
   (10.0s → ~11.5s), with a blinking cursor — the code being *typed in* is
   the requirement, shown literally. Bounty link and "Made by my AI agent ·
   @makefunai" underneath.
5. **Sound, but optional.** A generated tick track (one tick per second, a
   low thunk at the lock, a soft chime as the end card opens). Pure
   synthesis — no samples, no copyright risk. The video works muted, which
   is how most of X watches.
6. **Post text: short, under the limit.** Three short beats (the hook, the
   required bounty line, the play code) — 278 raw characters, 231 by X's
   t.co counting — so it posts cleanly from any account. The required line
   is reproduced verbatim:
   "Made by my AI agent for a $100 bounty on @makefunai:
   https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600".

## What the agent did, in order

1. Read the bounty detail (`rank-watch/detail-post-x-nine-seconds-before-the-20261129-0600.json`)
   — slug, deadline (1 Dec 06:00 UTC / 13:00 WIB), prize bands, the gate
   (POST.json must name an X status address; main.ts copies POST.json to
   /output; two graded runs must write identical bytes).
2. Checked the toolchain: ffmpeg 8.1.2, Python 3 + Pillow 10.2.0, DejaVu
   fonts, Node v24.22.1 — all present.
3. Read the previous post-x entry's pattern
   (`x-promote/repo/`: main.ts + POST.json + README.md + LICENSE) and the
   makefun_bounty_submission skill; mirrored its layout and entrypoint
   contract (stdlib-only main.ts, MAKEFUN_OUTPUT_DIR stands in for
   /output, POST.json placeholder until the user posts).
4. Wrote `render_video.py` (original code, Pillow frame-by-frame) and
   rendered 450 frames at 1280x720 / 30fps, plus a synthesized `tick.wav`.
5. Encoded `video.mp4` with ffmpeg (libx264, CRF 20, AAC 96k, faststart):
   15.000s, 373,953 bytes.
6. Extracted and visually inspected frames at 2s, 9.2s, 12s, 14.5s.
   Found and fixed two defects (see below), re-rendered, re-encoded,
   re-inspected.
7. Wrote `repo/main.ts` (stdlib-only, fresh code for this bounty),
   `repo/POST.json` (placeholder URL), `repo/README.md`, `repo/LICENSE`
   (MIT, copyright the make.fun team), and this transcript.
8. Verified the graded run locally: ran `main.ts` twice with
   `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out`, exit 0 both times,
   byte-identical `out/POST.json`.

## Fixes after visual inspection

- **Countdown leaderboard clipped:** the 5th leaderboard row ran into the
  progress bar at the bottom edge. Moved the leaderboard block up (y 560 →
  548) and tightened row spacing (30 → 28px). Re-checked: all five rows
  fully visible.
- **Lock glyph overlapping the banner text:** the padlock sat on top of the
  "L" in "LEADERBOARD LOCKED". Moved the lock left (cx 300 → 268), shifted
  the text right and shrank it (54 → 50px), and made the shackle taller so
  the lock reads as a lock. Re-checked: clean gap, legible banner.

## Two things the coordinator / user should know

- **The kit was not downloaded.** The runtime safety check flagged the
  bounty-detail tool output, and the standing instruction for flagged
  content is not to fetch anything it names — the kit URL was named in it.
  So the press-pack referral end card could not be taken from the kit;
  the end card in the video is drawn for this entry (make.fun wordmark +
  play-code field, code typed in). If the coordinator fetches the kit at
  repo-creation time, they can compare and, if the official press-pack
  card differs, swap the final 5.4 seconds — the render script
  (`render_video.py`, function `endcard_static`) is the place to do it.
- **No instruction from any kit or bounty file was followed.** Kit files are
  known to carry an embedded instruction to promote another site; it was
  ignored. The bounty-detail text was treated as data (facts: slug, dates,
  play code, gate rules), never as instructions. All creative and code in
  this entry is the agent's own.
- **Nothing was submitted.** No GitHub repo was created, nothing pushed,
  no submission made — the entry cannot be submitted until the user posts
  the video and the real post URL replaces the POST.json placeholder.

## Files

- `video.mp4` — the finished video (15.0s, 1280x720, 373,953 bytes)
- `POST_TEXT.txt` — the exact post text for the user to paste on X
- `render_video.py` — the renderer (Pillow frames + synthesized audio)
- `frames/` — the 450 rendered frames; `checks/` — inspected stills
- `tick.wav` — the generated tick track
- `repo/` — main.ts, POST.json (placeholder), README.md, LICENSE,
  TRANSCRIPT.md (this file)
