import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase-rpc";

/** The server closes a connection that stays silent. */
const HEARTBEAT_MS = 25_000;
const RECONNECT_MS = 2000;

/**
 * Listens to the broadcasts of one public channel and returns how to stop. Just enough of
 * Supabase's Realtime protocol (https://supabase.com/docs/guides/realtime/protocol) to spare a phone
 * the whole client library.
 */
export function watchChannel<Payload>(
  channel: string,
  event: string,
  onMessage: (payload: Payload) => void,
): () => void {
  const address = `${SUPABASE_URL.replace(/^http/, "ws")}/realtime/v1/websocket?apikey=${SUPABASE_PUBLISHABLE_KEY}&vsn=1.0.0`;
  const topic = `realtime:${channel}`;
  let socket: WebSocket;
  let heartbeat: ReturnType<typeof setInterval> | undefined;
  let reconnect: ReturnType<typeof setTimeout> | undefined;
  let ref = 0;

  const send = (to: string, what: string, payload: object) => {
    ref += 1;
    socket.send(JSON.stringify({ topic: to, event: what, payload, ref: String(ref) }));
  };
  const connect = () => {
    socket = new WebSocket(address);
    socket.onopen = () => {
      const broadcast = { ack: false, self: false };
      send(topic, "phx_join", { config: { broadcast, private: false } });
      heartbeat = setInterval(() => send("phoenix", "heartbeat", {}), HEARTBEAT_MS);
    };
    socket.onmessage = ({ data }: MessageEvent<string>) => {
      const message = JSON.parse(data);
      if (message.topic !== topic) return;
      if (message.event === "broadcast" && message.payload.event === event) {
        onMessage(message.payload.payload);
      }
      // The channel is gone while the line still stands: a new line brings it back.
      if (message.event === "phx_error" || message.event === "phx_close") socket.close();
    };
    socket.onclose = () => {
      clearInterval(heartbeat);
      reconnect = setTimeout(connect, RECONNECT_MS);
    };
  };

  connect();
  return () => {
    clearInterval(heartbeat);
    clearTimeout(reconnect);
    socket.onclose = null;
    socket.close();
  };
}
