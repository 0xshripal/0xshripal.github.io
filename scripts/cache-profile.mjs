import { writeFile } from "node:fs/promises";
const id = "1347300034701561906";
const fetchTimed = (url) => fetch(url, { signal: AbortSignal.timeout(7000) });
async function download(url, filename) {
  const res = await fetchTimed(url);
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error("Avatar download failed");
  await writeFile("public/" + filename, Buffer.from(await res.arrayBuffer()));
}
try {
  const res = await fetchTimed("https://api.lanyard.rest/v1/users/" + id);
  if (!res.ok) throw new Error("Presence unavailable");
  const user = (await res.json()).data?.discord_user;
  if (user?.id !== id || !user.username || !user.avatar || !/^[a-zA-Z0-9_]+$/.test(user.avatar)) throw new Error("No avatar");
  const ext = "png";
  const avatar = "discord-avatar." + ext;
  await download("https://cdn.discordapp.com/avatars/" + id + "/" + user.avatar + "." + ext + "?size=128", avatar);
  let decoration = null, decorationAsset = null;
  const asset = user.avatar_decoration_data?.asset;
  if (asset && /^[a-zA-Z0-9_]+$/.test(asset)) {
    try {
      await download("https://cdn.discordapp.com/avatar-decoration-presets/" + asset + ".png?size=160&passthrough=true", "discord-decoration.png");
      decoration = "discord-decoration.png"; decorationAsset = asset;
    } catch (e) { console.warn("Decoration unavailable:", e.message); }
  }
  const snapshot = { displayName: user.global_name || user.username, username: user.username, avatar, decoration, avatarHash: user.avatar, decorationAsset };
  await writeFile("src/profileSnapshot.ts", "export const profileSnapshot = " + JSON.stringify(snapshot) + ";\n");
  console.log("Local Discord profile snapshot ready.");
} catch (e) { console.warn("Using bundled fallback profile:", e.message); }

await import("./cache-social.mjs");
