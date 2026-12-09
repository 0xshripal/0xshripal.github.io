import { useEffect, useRef, useState } from "react";

export type LanyardActivity = {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  timestamps?: { start?: number; end?: number };
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
  sync_id?: string;
  party?: { id?: string };
};

export type LanyardData = {
  discord_user: {
    id: string;
    username: string;
    global_name?: string | null;
    discriminator: string;
    avatar: string | null;
    avatar_decoration_data?: {
      asset: string;
      sku_id?: string;
      expires_at?: number | null;
    } | null;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  active_on_discord_desktop: boolean;
  active_on_discord_mobile: boolean;
  active_on_discord_web: boolean;
  activities: LanyardActivity[];
  listening_to_spotify: boolean;
  spotify: {
    track_id: string;
    timestamps: { start: number; end: number };
    album: string;
    album_art_url: string;
    artist: string;
    song: string;
  } | null;
};

type Op = { op: number; d?: any; t?: string };

export function useLanyard(userId: string) {
  const [data, setData] = useState<LanyardData | null>(null);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const heartbeatRef = useRef<number | null>(null);

  useEffect(() => {
    if (!userId) return;
    let stopped = false;
    let reconnectTimer: number | null = null;

    const connect = () => {
      if (stopped) return;
      let ws: WebSocket;
      try { ws = new WebSocket("wss://api.lanyard.rest/socket"); } catch {
        reconnectTimer = window.setTimeout(connect, 5000);
        return;
      }
      wsRef.current = ws;

      ws.onmessage = (ev) => {
        let msg: Op;
        try { msg = JSON.parse(ev.data); } catch { return; }
        if (msg.op === 1 && msg.d?.heartbeat_interval) {
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
          if (heartbeatRef.current) window.clearInterval(heartbeatRef.current);
          heartbeatRef.current = window.setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({ op: 3 }));
            }
          }, msg.d.heartbeat_interval);
        } else if (msg.op === 0) {
          if (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE") {
            if (msg.d?.discord_user?.id === userId) {
              setData({ ...msg.d, activities: Array.isArray(msg.d.activities) ? msg.d.activities : [] } as LanyardData);
              setConnected(true);
            }
          }
        }
      };

      ws.onclose = () => {
        setConnected(false);
        if (heartbeatRef.current) {
          window.clearInterval(heartbeatRef.current);
          heartbeatRef.current = null;
        }
        if (!stopped) {
          reconnectTimer = window.setTimeout(connect, 3000);
        }
      };

      ws.onerror = () => {
        try {
          ws.close();
        } catch {}
      };
    };

    connect();

    return () => {
      stopped = true;
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      if (heartbeatRef.current) window.clearInterval(heartbeatRef.current);
      try {
        wsRef.current?.close();
      } catch {}
    };
  }, [userId]);

  return { data, connected };
}
