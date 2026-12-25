import React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import { profileSnapshot } from "../profileSnapshot";

const userId = "1347300034701561906";

export default function LanyardCard({ base }: { base: string }) {
  return (
    <article className="discord-card" aria-label="Discord profile">
      <header>
        <span className="discord-label"><SiDiscord size={19} aria-hidden="true" />Discord</span>
        <span id="presence" role="status" aria-live="polite">Status unavailable</span>
      </header>
      <a id="discord" href={"https://discord.com/users/" + userId}
        target="_blank" rel="noopener noreferrer" title="Open Discord profile">
        <span className="portrait">
          <img className="avatar" src={base + profileSnapshot.avatar} alt="" width="56" height="56" />
          {profileSnapshot.decoration && (
            <img className="frame" src={base + profileSnapshot.decoration} alt="" width="70" height="70" />
          )}
        </span>
        <span className="identity">
          <strong id="discord-name" dir="auto">{profileSnapshot.displayName}</strong>
          <span id="discord-handle">@{profileSnapshot.username}</span>
        </span>
        <ArrowUpRight size={19} aria-hidden="true" />
      </a>
      <p id="activity" hidden />
      <div className="discord-id">
        <span>User ID</span>
        <code id="discord-number">{userId}</code>
        <button type="button" className="copy-button" id="copy-id" hidden
          aria-label="Copy Discord user ID" title="Copy Discord user ID">
          <Copy size={16} /><Check size={16} />
        </button>
      </div>
      <span className="sr-only" role="status" id="id-confirmation" />
    </article>
  );
}
