# Player Card UI Upgrade

A responsive, standalone HTML/CSS/JavaScript recreation of the uploaded 10.27-second video.

## UI recreated from the video

- Heading: PLAYER CARD UI UPGRADE
- Subtitle: HTML | CSS | JS
- Basic Player Card UI
- Premium Player Card UI
- Cover art: mountain lake landscape
- Track title: Ease into Sleep
- Metadata: Meditation | 5 Min
- Basic circular play/pause control
- Premium purple gradient play/pause control
- Premium animated circular progress ring
- Premium cover tilt on hover
- Footer: FOLLOW FOR MORE UI INSPIRATION

## Interactions

- Both player cards control one shared audio stream.
- Clicking either card starts playback; clicking the active card pauses it.
- Switching cards keeps playback from duplicating.
- The premium progress ring follows audio playback.
- Accessible button labels and pressed state update with playback.

## Run

Open `index.html` directly, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Audio note

The video demonstrates play/pause UI but does not expose an audio source file. This project uses a publicly hosted sample MP3 URL as demo audio; replace the `src` on `#meditationAudio` with your licensed audio file for production.

## Extraction fidelity

The clearly readable HTML/CSS fragments visible in the video have been transcribed into the page and stylesheet. The complete surrounding layout and JavaScript behavior are reconstructed to make the project runnable; the original full source code is not fully legible in the recording.
