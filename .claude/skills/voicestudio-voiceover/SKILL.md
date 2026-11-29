---
name: voicestudio-voiceover
description: Make natural, clear voiceovers for AI in Bed Instagram reels with VoiceStudio running on the owner's computer. Use when a reel needs a VO and the owner's computer is on; fall back to Kokoro in the cloud otherwise.
---

# VoiceStudio voiceover for reels

VoiceStudio ([debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio), app is AGPL-3.0) is a local voice app with a REST API on `http://localhost:3900`. It wraps many open TTS engines. We use it as a better-sounding replacement for Kokoro.

## Where it runs

- **Not in a cloud session.** Every engine downloads its weights from Hugging Face, which the cloud proxy blocks. Tested 2026-11-29: huggingface.co, hf-mirror.com and modelscope.cn all refused.
- **Run it on the owner's computer through Remote Control.** Start the Remote Control session in the reel's folder and give it the steps below. The app must be installed there (Windows: the EXE installer from its GitHub releases page; Mac: `brew install --cask debpalash/tap/voicestudio`) and open.
- If the computer is off or VoiceStudio is not installed, say so and use the cloud Kokoro pipeline (see the reels memory) or an ElevenLabs file the owner supplies. Never fake a "VoiceStudio" result.

## Pick the engine (licence first)

AI in Bed runs ads and the Instagram account promotes the site, so treat reels as commercial use.

| Engine | Weights licence | Hardware | Use it? |
|---|---|---|---|
| dots.tts | Apache-2.0 | 12-16 GB NVIDIA GPU (CPU on Mac, slow) | **Yes, first choice** on a GPU machine. Needs a reference clip. |
| PocketTTS | CC-BY-4.0, accept in app | CPU, fast | **Yes** on a laptop. Needs a reference clip. Credit "Voice: Kyutai Pocket TTS" in the caption. |
| VoiceStudio default (OmniVoice) | CC-BY-NC (non-commercial) | 6 GB GPU or CPU | **No** for published reels unless the owner OKs it. Fine for trying voices out. |
| IndexTTS 2.5, Supertonic-3, MOSS | bilibili licence / OpenRAIL-M / unreviewed | varies | Only after the owner reads the licence. |

**Owner's laptop (2026-11-29):** NVIDIA RTX 3050 with 6 GB of VRAM and 16 GB of RAM. dots.tts does not fit (it needs 12 GB or more) and has no Windows install, so use **PocketTTS** there. OmniVoice fits in 6 GB but is non-commercial, so use it only to try voices out.

Check what is installed with `GET /v1/audio/voices` and the Model Catalogue. Ask before downloading a model (they are several GB).

## The voice

- Target: male, clear diction, natural pacing, slightly brisk (owner said Kokoro sounded sloppy and slow; never robotic).
- Clone-based engines need a 10-20 s clean reference clip. Use only a voice the owner has the right to use: the owner's own recording, or a voice actor who gave consent. Never clone a celebrity, a real public voice, or an ElevenLabs output.
- Save the reference as a VoiceStudio voice profile once (name it `aiinbed-narrator`) and reuse its profile ID on every reel so the channel keeps one voice.

## Steps (inside the Remote Control session)

1. `curl -s localhost:3900/health`, then `GET /openapi.json` and `GET /v1/audio/voices`. Use the real profile ID; never invent one.
2. Text prep, same rules as the Kokoro pipeline: write "A.I.", spell numbers and years as words ("twenty thirty-five"), "AM" not "a.m.", spell acronyms with spaces when they are letters ("R S A").
3. Voice **each line of `lines.json` separately** so captions get exact timings:
   ```sh
   jq -n --arg t "$LINE" --arg v "$VOICE_ID" '{model:"tts-1-hd",voice:$v,input:$t,response_format:"wav"}' > req.json
   curl --fail-with-body -s localhost:3900/v1/audio/speech -H 'Content-Type: application/json' --data-binary @req.json -o line_$i.wav
   ```
   Check each file with `ffprobe` (an error body can land in the .wav).
4. Trim leading/trailing silence, join with 0.2 s gaps (0.4 s at section breaks) and write `vo_raw.wav` plus `timing.json` (`[{text,start,end}]`), the same shape `vo.py` makes, so the Remotion project needs no change.
5. Clarity check: transcribe each line (`POST /v1/audio/transcriptions`, `model=whisper-1`) and compare with the script. Re-voice any line with a wrong word; reword it if it fails twice.
6. Master: `ffmpeg -i vo_raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 vo.wav`.
7. Copy `vo.wav` and `timing.json` back to the project files folder for the cloud session to render.

## Report

Say which engine and voice profile made the VO, its length, and any lines that failed the clarity check. Ask the owner to listen before the reel is called done.
