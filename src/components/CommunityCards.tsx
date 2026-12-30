import React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SiDiscord, SiInstagram } from "react-icons/si";
import { instagram, server, serverInstagram } from "../social.json";

export const instagramLink = "https://www.instagram.com/" + instagram.username + "/";

function CardActions({ id, label, link, copy }: {
  id: string;
  label: string;
  link: string;
  copy: string;
}) {
  return (
    <div className="card-actions">
      <a id={id} href={link} target="_blank" rel="noopener noreferrer">
        {label}<ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <button className="copy-button" id={"copy-" + id} type="button" hidden
        title={"Copy " + copy} aria-label={"Copy " + copy}>
        <Copy size={16} /><Check size={16} />
      </button>
      <span className="sr-only" role="status" id={id + "-confirmation"} />
    </div>
  );
}

export function InstagramCard({ base, community = false }: { base: string; community?: boolean }) {
  const profile = community ? serverInstagram : instagram;
  const id = community ? "server-instagram" : "instagram";
  const label = community ? "Server Instagram" : "Instagram";
  const link = "https://www.instagram.com/" + profile.username + "/";
  const followers = profile.followers;
  return (
    <article className="discord-card community-card instagram-card" aria-label={label + " profile"}>
      <header>
        <span className="discord-label"><SiInstagram size={19} aria-hidden="true" />{label}</span>
        {followers != null && Number.isSafeInteger(followers) && followers >= 0 && (
          <span className="card-meta" title={"Profile snapshot on " + profile.asOf}>
            {followers.toLocaleString("en-IN")} {followers === 1 ? "follower" : "followers"}
          </span>
        )}
      </header>
      <a className="card-identity" href={link} target="_blank" rel="noopener noreferrer">
        <span className="instagram-photo" data-story-until={(!community && instagram.storyUntil) || undefined}>
          <img id={id + "-avatar"} src={base + (profile.avatar ?? server.icon)} alt="" width="56" height="56" loading="lazy" />
        </span>
        <span className="identity">
          <strong id={id + "-name"} dir="auto">{profile.displayName}</strong>
          <span>@{profile.username}</span>
        </span>
      </a>
      <CardActions id={id} label="View profile" link={link} copy={label + " profile link"} />
    </article>
  );
}

export function ServerCard({ base }: { base: string }) {
  const link = "https://discord.gg/" + server.code;
  return (
    <article className="discord-card community-card server-card" aria-label="Discord server">
      <header>
        <span className="discord-label"><SiDiscord size={19} aria-hidden="true" />Discord server</span>
        <span className="card-meta server-count">
          <span id="server-online" hidden />
          <span id="server-members" title={"Approximate membership on " + server.asOf}>
            {server.members.toLocaleString("en-IN")} members
          </span>
        </span>
      </header>
      <a className="card-identity" href={link} target="_blank" rel="noopener noreferrer">
        <img id="server-icon" src={base + server.icon} alt="" width="56" height="56" loading="lazy" />
        <span className="identity">
          <strong id="server-name" dir="auto">{server.name}</strong>
          <span>discord.gg/{server.code}</span>
        </span>
      </a>
      <CardActions id="invite" label="Join server" link={link} copy="Discord invite link" />
    </article>
  );
}
