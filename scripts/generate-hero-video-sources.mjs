import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const publicVideosDirectory = resolve(projectRoot, "public", "videos");
const generatedDirectory = resolve(projectRoot, ".astro");

const videoSources = existsSync(publicVideosDirectory)
  ? readdirSync(publicVideosDirectory, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() && /\.(mp4|webm|ogv)$/i.test(entry.name),
      )
      .map((entry) => ({
        name: entry.name,
        src: `/videos/${encodeURIComponent(entry.name)}`,
      }))
      .sort((firstVideo, secondVideo) =>
        firstVideo.name.localeCompare(secondVideo.name),
      )
  : [];

mkdirSync(generatedDirectory, { recursive: true });
writeFileSync(
  resolve(generatedDirectory, "hero-video-sources.json"),
  `${JSON.stringify(videoSources, null, 2)}\n`,
);
