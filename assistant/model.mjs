import { createHash } from "node:crypto";
import { mkdir, rename, rm } from "node:fs/promises";
import { dirname } from "node:path";
import { createWriteStream, existsSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import { modelFile } from "./agent.mjs";
if (existsSync(modelFile)) {
  console.log("Model already installed.");
  process.exit(0);
}
if (process.env.PORTFOLIO_MODEL)
  throw Error("Remove PORTFOLIO_MODEL to download the default model.");
await mkdir(dirname(modelFile), { recursive: true });
const url =
  "https://huggingface.co/Qwen/Qwen3-1.7B-GGUF/resolve/main/Qwen3-1.7B-Q8_0.gguf";
const tmp = modelFile + ".download";
try {
  console.log("Downloading Qwen3 1.7B (1.83 GB)…");
  const response = await fetch(url);
  if (!response.ok) throw Error("Model download failed");
  const hash = createHash("sha256");
  await pipeline(
    response.body,
    async function* (source) {
      for await (const chunk of source) {
        hash.update(chunk);
        yield chunk;
      }
    },
    createWriteStream(tmp),
  );
  if (
    hash.digest("hex") !==
    "061b54daade076b5d3362dac252678d17da8c68f07560be70818cace6590cb1a"
  )
    throw Error("Model file verification failed");
  await rename(tmp, modelFile);
  console.log("Installed", modelFile);
} finally {
  await rm(tmp, { force: true });
}
