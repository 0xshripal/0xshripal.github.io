// Only the approved account's latest story expiry is public. No token, story
// URLs or media enter the browser bundle or the repository.
import { readFile, writeFile, appendFile } from "node:fs/promises";

const file = "src/social.json";
const snapshot = JSON.parse(await readFile(file, "utf8"));
const token = process.env.INSTAGRAM_ACCESS_TOKEN;
const instagram = snapshot.instagram;
const day = 24 * 60 * 60 * 1000;

async function meta(path) {
  const res = await fetch("https://graph.instagram.com/v27.0/" + path, {
    headers: { Authorization: "Bearer " + token }, signal: AbortSignal.timeout(8000), redirect: "error",
  });
  if (!res.ok) throw new Error("API unavailable");
  return res.json();
}

async function storyExpiry() {
  if (!token) return 0;
  const user = await meta("me?fields=id,username");
  if (user.username !== instagram.username || !/^\d+$/.test(user.id)) throw new Error("Wrong profile");
  const result = await meta(user.id + "/stories?fields=timestamp&limit=100");
  const now = Date.now();
  let until = 0;
  for (const story of result.data) {
    const posted = Date.parse(story.timestamp);
    if (posted <= now && posted > now - day) until = Math.max(until, posted + day);
  }
  return until;
}

try {
  instagram.storyUntil = await storyExpiry();
  console.log(token ? "Instagram story checked." : "Instagram story sync not connected.");
} catch {
  instagram.storyUntil = 0;
  console.warn("Could not confirm Instagram story. Hiding the ring.");
}
await writeFile(file, JSON.stringify(snapshot, null, 2) + "\n");
await writeFile("public/story.json", JSON.stringify({ until: instagram.storyUntil }));
if (process.env.GITHUB_EVENT_NAME === "schedule" && process.env.GITHUB_OUTPUT) {
  let changed = true;
  try {
    const res = await fetch("https://0xshripal.github.io/story.json", { signal: AbortSignal.timeout(6000) });
    if (res.ok) changed = (await res.json()).until !== instagram.storyUntil;
  } catch { /* Rebuild if we cannot compare. */ }
  await appendFile(process.env.GITHUB_OUTPUT, "changed=" + changed + "\n");
}
