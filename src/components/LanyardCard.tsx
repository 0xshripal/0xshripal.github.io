import { useEffect, useState } from "react";
import { SiDiscord, SiSpotify } from "react-icons/si";
import { useLanyard, type LanyardActivity } from "@/hooks/useLanyard";

const STATUS_LABELS: Record<string, string> = {
  online: "Online",
  idle: "Idle",
  dnd: "Do Not Disturb",
  offline: "Offline",
};

function activityImage(act: LanyardActivity, appId?: string) {
  const img = act.assets?.large_image;
  if (!img) return null;
  if (img.startsWith("mp:external/")) {
    return `https://media.discordapp.net/external/${img.replace("mp:external/", "")}`;
  }
  if (img.startsWith("spotify:")) {
    return `https://i.scdn.co/image/${img.replace("spotify:", "")}`;
  }
  return `https://cdn.discordapp.com/app-assets/${appId ?? act.application_id}/${img}.png`;
}

function formatElapsed(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}:${String(m % 60).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function useTick(active: boolean) {
  const [, setT] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setT((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [active]);
}

export default function LanyardCard({ userId }: { userId: string }) {
  const { data, connected } = useLanyard(userId);
  useTick(true);

  if (!data?.discord_user) {
    return (
      <div className="editorial-card min-w-0 p-4 sm:p-6">
        <div className="flex items-center gap-3 text-muted-foreground text-sm">
          <SiDiscord size={16} />
          <span>{connected ? "Loading..." : "Connecting..."}</span>
        </div>
      </div>
    );
  }

  const u = data.discord_user;
  const avatar = u.avatar
    ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${u.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
    : `https://cdn.discordapp.com/embed/avatars/${(parseInt(u.discriminator || "0") % 5)}.png`;

  const decorationAsset = u.avatar_decoration_data?.asset;
  const decorationUrl = decorationAsset
    ? `https://cdn.discordapp.com/avatar-decoration-presets/${decorationAsset}.png?size=160&passthrough=true`
    : null;

  const statusLabel = connected ? (STATUS_LABELS[data.discord_status] || "Offline") : "Status unavailable";
  const primaryActivity = (data.activities ?? []).find((a) => a.type !== 4 && a.name !== "Spotify");
  const spotify = data.spotify;

  return (
    <div className="editorial-card min-w-0 p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <SiDiscord size={14} className="text-muted-foreground" />
        <span className="text-xs text-muted-foreground">Discord Status</span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-green-500" : "bg-muted-foreground"}`} />
          {connected ? "live" : "reconnecting"}
        </span>
      </div>

      <a
        href={`https://discord.com/users/${userId}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Open Discord Profile"
        className="flex items-center gap-3.5 mb-4 group/profile transition-all"
      >
        <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
          <img
            src={avatar}
            alt={u.username}
            className="h-12 w-12 rounded-full ring-1 ring-border object-cover lanyard-avatar group-hover/profile:ring-indigo-400 transition-all"
          />
          {decorationUrl && (
            <img
              src={decorationUrl}
              alt="Avatar Decoration"
              className="absolute -top-[12%] -left-[12%] w-[124%] h-[124%] max-w-none pointer-events-none select-none z-10"
            />
          )}
          <span
            className={`lanyard-status lanyard-status-${connected ? data.discord_status : "offline"} z-20`}
            title={statusLabel}
            aria-label={statusLabel}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium truncate group-hover/profile:text-[#5865F2] transition-colors">{u.global_name || u.username}</div>
          <div className="text-xs text-muted-foreground truncate">@{u.username}</div>
        </div>
      </a>

      {(primaryActivity || spotify) && (
        <div className="space-y-2 pt-4 border-t border-border">
          {spotify && (
            <ActivityRow
              icon={<SiSpotify className="text-green-600" size={12} />}
              label="Spotify"
              image={spotify.album_art_url}
              title={spotify.song}
              subtitle={`by ${spotify.artist}`}
              progress={{
                start: spotify.timestamps.start,
                end: spotify.timestamps.end,
              }}
            />
          )}

          {primaryActivity && (
            <ActivityRow
              label={primaryActivity.type === 0 ? "Playing" : "Activity"}
              image={activityImage(primaryActivity) || undefined}
              title={primaryActivity.name}
              subtitle={primaryActivity.details}
              elapsed={primaryActivity.timestamps?.start}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ActivityRow({
  icon,
  label,
  image,
  title,
  subtitle,
  progress,
  elapsed,
}: {
  icon?: React.ReactNode;
  label: string;
  image?: string;
  title: string;
  subtitle?: string;
  progress?: { start: number; end: number };
  elapsed?: number;
}) {
  const now = Date.now();
  const pct = progress && progress.end > progress.start
    ? Math.min(100, Math.max(0, ((now - progress.start) / (progress.end - progress.start)) * 100))
    : null;

  return (
    <div className="p-3 bg-muted rounded-lg">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
        {icon}
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {image && (
          <img
            src={image}
            alt=""
            className="h-10 w-10 rounded object-cover ring-1 ring-border shrink-0"
            onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium truncate">{title}</div>
          {subtitle && <div className="text-xs text-muted-foreground truncate">{subtitle}</div>}
          {elapsed && (
            <div className="text-xs text-muted-foreground mt-1">{formatElapsed(now - elapsed)} elapsed</div>
          )}
          {pct !== null && progress && (
            <div className="mt-2">
              <div className="h-1 w-full rounded-full bg-border overflow-hidden">
                <div className="h-full bg-green-500 transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                <span>{formatElapsed(now - progress.start)}</span>
                <span>{formatElapsed(progress.end - progress.start)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
