import React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SiDiscord, SiInstagram } from "react-icons/si";
import { instagram, server } from "../social.json";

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

export function InstagramCard({ base }: { base: string }) {
  const link = instagramLink;
  return (
    <article className="discord-card community-card instagram-card" aria-label="Instagram profile">
      <header>
        <span className="discord-label"><SiInstagram size={19} aria-hidden="true" />Instagram</span>
        {Number.isSafeInteger(instagram.followers) && instagram.followers >= 0 && (
          <span className="card-meta" title={"Profile snapshot on " + instagram.asOf}>
            {instagram.followers.toLocaleString("en-IN")} {instagram.followers === 1 ? "follower" : "followers"}
          </span>
        )}
      </header>
      <a className="card-identity" href={link} target="_blank" rel="noopener noreferrer">
        <span className="instagram-photo" data-story-until={instagram.storyUntil || undefined}>
          <img id="instagram-avatar" src={base + instagram.avatar} alt="" width="56" height="56" loading="lazy" />
        </span>
        <span className="identity">
          <strong dir="auto">{instagram.displayName}</strong>
          <span>@{instagram.username}</span>
        </span>
      </a>
      <CardActions id="instagram" label="View profile" link={link} copy="Instagram profile link" />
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
