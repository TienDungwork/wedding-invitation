# Demo Photography & Audio Attribution

All demo photographs in `public/images/demo/` are sourced from **Unsplash** under the free [Unsplash License](https://unsplash.com/license) and locally color-graded into a unified warm medium-format Kodak Portra 400 / Ilford HP5 editorial aesthetic so the website works reliably with zero third-party image CDN runtime dependencies.

| Local Asset | Role in Demo | Unsplash Photo ID |
|---|---|---|
| `hero-cover.jpg` | Hero Cover (`E2`) & OG Image | `photo-1537633552985-df8429e8048b` |
| `story-01-first-meeting.jpg` | Love Story Ch. 01 | `photo-1495474472287-4d71bcdd2085` |
| `photo-01-morning-light.jpg` | Gallery `PHOTO 01` & Love Story Ch. 02 | `photo-1519741497674-611481863552` |
| `photo-02-hands-rings.jpg` | Gallery `PHOTO 02` & Love Story Ch. 03 | `photo-1465495976277-4387d4b0b4c6` |
| `photo-03-courtyard-walk.jpg` | Gallery `PHOTO 03` | `photo-1529636798458-92182e662485` |
| `photo-04-vintage-embrace.jpg` | Gallery `PHOTO 04` (Monochrome) | `photo-1460978812857-470ed1c77af0` |
| `photo-05-floral-still-life.jpg` | Gallery `PHOTO 05` | `photo-1606800052052-a08af7148866` |
| `photo-06-balcony-twilight.jpg` | Gallery `PHOTO 06` | `photo-1520854221256-17451cc331bf` |
| `photo-07-reception-table.jpg` | Gallery `PHOTO 07` & Love Story Ch. 04 | `photo-1519225421980-715cb0215aed` |
| `photo-08-champagne-toast.jpg` | Gallery `PHOTO 08` | `photo-1510812431401-41d2bd2722f3` |

## Audio Assets
- **Official YouTube Embed (`XqgyD0yadH0`)** — **"LỄ ĐƯỜNG của Hải Long & Salim | KAI ĐINH | Official MV"** (channel `Kai Dinh Official`, `https://www.youtube.com/watch?v=XqgyD0yadH0`): embedded legally via the official YouTube IFrame player (`YouTubeAudioBridge.tsx`, origin-pinned `postMessage`, zero third-party script tags, activated strictly after clicking *"Mở Thiệp Mời"*).
- `public/audio/wedding-aisle-processional.mp3` — **"Lễ Đường Bình Yên (Piano, Strings & Harp — Original Bridal Processional)"**: 100% original D-Major wedding aisle instrumental (60s seamless loop, 192 kbps stereo, felt grand piano + chamber strings + harp arpeggios, concert-hall mastered at `-18 LUFS`), used automatically as a seamless offline/error fallback so music never breaks.
- `public/audio/wedding-serenade.mp3` — **"Serenade in Ivory (Original Instrumental)"**: Previous original synthesized composition retained for backward compatibility. Couples can customize either YouTube video ID or local MP3 via `src/config/weddings/*.ts`.

## Replacing Demo Photos
Simply replace the `.jpg` files in `public/images/demo/` or point `src/config/weddings/demo-editorial.ts` to your own photo folder — zero UI component code edits required.
