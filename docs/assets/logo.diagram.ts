// The mark: two half arrows pass each other. Yellow (gRPC) goes right, blue
// (HTTP and WebSocket) comes back left. Half a turn swaps one for the other:
// every message is transcoded in both directions.
import { bar, logo, MESSAGING, type Hue, SOURCE } from "./kit/diagram.ts";

/** One pill, 38 thick, placed by its centre. */
const pill = (cx: number, cy: number, length: number, hue: Hue, angle = 0): string =>
  bar(cx - length / 2, cy - 19, length, 38, hue, angle, cx, cy);

export default logo(
  "transcode",
  [
    pill(104, 100, 172, SOURCE),
    pill(195, 54, 84, SOURCE, 45),
    pill(152, 156, 172, MESSAGING),
    pill(61, 202, 84, MESSAGING, 45),
  ].join(""),
);
