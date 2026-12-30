// Refresh only public card details. A network failure leaves the checked-in
// snapshot usable and never interrupts a portfolio deployment.
import { readFile, writeFile } from "node:fs/promises";

const snapshotFile = "src/social.json";
const snapshot = JSON.parse(await readFile(snapshotFile, "utf8"));
const today = new Date().toISOString().slice(0, 10);

async function get(url) {
  const response = await fetch(url, {
    headers: { "Accept-Language": "en" },
    signal: AbortSignal.timeout(12000),
    redirect: "error",
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response;
}

async function savePhoto(url, filename, format) {
  const image = await get(url);
  if (image.headers.get("content-type")?.split(";")[0] !== format) throw new Error("Unexpected image format");
  const bytes = await image.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > 200000) throw new Error("Unexpected icon size");
  await writeFile("public/" + filename, Buffer.from(bytes));
}

async function instagram(info, filename) {
  const html = await (await get("https://www.instagram.com/" + info.username + "/")).text();
  const tags = html.match(/<meta\b[^>]+>/gi) || [];
  const field = key => tags.find(tag => tag.includes('property="og:' + key + '"'))
    ?.match(/content="([^"]*)"/)?.[1]?.replace(/&amp;|&#38;/g, "&").replace(/&#0*64;/g, "@");
  const title = field("title");
  if (!title?.includes("@" + info.username + ")")) throw new Error("Profile preview unavailable");
  const name = title.split(" (@" + info.username + ")")[0]?.trim();
  if (name && name.length <= 64 && !name.includes("&")) info.displayName = name;
  const count = field("description")?.match(/^([0-9,]+) Followers?\b/i);
  if (count) {
    info.followers = Number(count[1].replaceAll(",", ""));
    info.asOf = today;
  }
  const url = new URL(field("image"));
  if (url.protocol !== "https:" || !url.hostname.endsWith(".cdninstagram.com") || url.port) throw new Error("No Instagram thumbnail");
  await savePhoto(url, filename, "image/jpeg");
  info.avatar = filename;
}

async function server() {
  const info = snapshot.server;
  const invite = await (await get("https://discord.com/api/v10/invites/" + info.code + "?with_counts=true")).json();
  if (invite.code !== info.code || invite.guild?.id !== info.id) throw new Error("Invite does not match this server");
  if (invite.guild.name) info.name = invite.guild.name;
  if (Number.isSafeInteger(invite.approximate_member_count)) {
    info.members = invite.approximate_member_count;
    info.asOf = today;
  }
  const hash = invite.guild.icon;
  if (hash && /^\w+$/.test(hash) && hash !== info.iconHash) {
    await savePhoto("https://cdn.discordapp.com/icons/" + info.id + "/" + hash + ".webp?size=128", info.icon, "image/webp");
    info.iconHash = hash;
  }
}

const updates = {
  Instagram: instagram(snapshot.instagram, snapshot.instagram.avatar),
  "Server Instagram": instagram(snapshot.serverInstagram, "server-instagram.jpg"),
  Server: server(),
};
const results = await Promise.allSettled(Object.values(updates));
for (const [i, result] of results.entries()) {
  const card = Object.keys(updates)[i];
  if (result.status === "rejected") console.warn(card, "using cached details.", result.reason.message);
  else console.log(card, "snapshot refreshed.");
}
await writeFile(snapshotFile, JSON.stringify(snapshot, null, 2) + "\n");
