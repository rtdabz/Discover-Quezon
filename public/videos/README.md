# Hero Video Asset Location

Place the local hero background video for Discover Quezon at:

```text
public/videos/quezon-hero.mp4
```

## Replacement & Authenticity Guidelines
- **Authentic Footage Only:** Use verified, original, or properly licensed footage filmed in **Quezon, Bukidnon, Philippines**. Do not use stock footage from unrelated locations.
- **Audio:** Export without an audio track (or keep muted); the hero `<video>` element is permanently `muted`, `autoPlay`, `loop`, and `playsInline`.
- **Recommended Specs:** 1920x1080 (16:9) MP4 (H.264), ~8–15 seconds seamless loop, compressed under 8 MB for fast initial load.
- **Fallback Behavior:** When the local MP4 is absent, the hero plays the configured Overview Park YouTube video muted on a loop. The bundled poster appears after a short startup delay, or immediately for reduced motion or failed playback. The video takes over once playback starts.
