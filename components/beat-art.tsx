import type { ReactNode } from "react";
import type { Art } from "@/lib/story";

function Path({ d }: { d: string }) {
  return <path d={d} pathLength={1} />;
}

function Circ({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <circle cx={cx} cy={cy} r={r} pathLength={1} />;
}

function Box({ x, y, w, h, rx = 0 }: { x: number; y: number; w: number; h: number; rx?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={rx} pathLength={1} />;
}

function Haveli() {
  return (
    <>
      <Path d="M34 312 H226" />
      <Path d="M46 312 V176" />
      <Path d="M214 312 V176" />
      <Path d="M46 176 H214" />
      <Path d="M34 312 V196 Q34 168 52 168" />
      <Path d="M226 312 V196 Q226 168 208 168" />
      <Path d="M52 150 Q34 132 52 114" />
      <Path d="M208 150 Q226 132 208 114" />
      <Path d="M52 114 V96" />
      <Path d="M208 114 V96" />
      <Circ cx={52} cy={90} r={7} />
      <Circ cx={208} cy={90} r={7} />
      <Path d="M52 83 V74" />
      <Path d="M208 83 V74" />
      <Path d="M46 176 C46 108 74 78 130 78 C186 78 214 108 214 176" />
      <Path d="M78 312 V214 C78 164 98 140 130 140 C162 140 182 164 182 214 V312" />
      <Path d="M108 312 V236 H152 V312" />
      <Path d="M108 236 Q130 214 152 236" />
      <Path d="M116 268 H144" />
      <Path d="M130 268 V300" />
      <Path d="M64 188 H92" />
      <Path d="M168 188 H196" />
      <Path d="M70 188 V168 H86 V188" />
      <Path d="M174 188 V168 H190 V188" />
      <Path d="M70 168 Q78 158 86 168" />
      <Path d="M174 168 Q182 158 190 168" />
      <Path d="M92 214 H168" />
      <Path d="M92 214 V198 H168 V214" />
      <Path d="M100 198 V184 Q110 174 120 184 V198" />
      <Path d="M124 198 V184 Q134 174 144 184 V198" />
      <Path d="M148 198 V184 Q158 174 168 184 V198" />
      <Path d="M104 78 Q130 28 156 78" />
      <Path d="M112 78 V96" />
      <Path d="M148 78 V96" />
      <Path d="M112 96 Q130 80 148 96" />
      <Path d="M130 28 V16" />
      <Circ cx={130} cy={12} r={4.5} />
      <Path d="M118 46 Q130 36 142 46" />
    </>
  );
}

function Chat() {
  return (
    <>
      <Path d="M38 96 H132 Q158 96 158 122 V168 Q158 194 132 194 H78 L52 220 V194 H48 Q28 194 28 168 V122 Q28 96 48 96 Z" />
      <Circ cx={72} cy={146} r={4} />
      <Circ cx={93} cy={146} r={4} />
      <Circ cx={114} cy={146} r={4} />
      <Path d="M118 214 H214 Q236 214 236 236 V276 Q236 298 214 298 H196 L176 320 V298 H128 Q106 298 106 276 V236 Q106 214 128 214 Z" />
      <Path d="M128 256 H210" />
      <Path d="M128 272 H188" />
      <Path d="M168 78 Q190 48 214 62" />
      <Path d="M176 92 Q194 68 214 80" />
      <Path d="M184 106 Q198 88 214 98" />
    </>
  );
}

function Trophy() {
  return (
    <>
      <Path d="M86 78 H174 V118 C174 164 154 190 130 190 C106 190 86 164 86 118 Z" />
      <Path d="M86 96 H68 Q48 96 48 118 Q48 142 70 146 H86" />
      <Path d="M174 96 H192 Q212 96 212 118 Q212 142 190 146 H174" />
      <Path d="M112 190 V214 H148 V190" />
      <Path d="M96 214 H164 V228 H96 Z" />
      <Path d="M78 228 H182 V246 H78 Z" />
      <Path d="M130 78 V58" />
      <Path d="M118 66 H142" />
      <Path d="M118 50 H142 L130 34 Z" />
      <Path d="M78 150 C62 146 50 160 56 176" />
      <Path d="M74 164 C56 164 46 180 56 196" />
      <Path d="M70 180 C54 186 50 204 64 214" />
      <Path d="M182 150 C198 146 210 160 204 176" />
      <Path d="M186 164 C204 164 214 180 204 196" />
      <Path d="M190 180 C206 186 210 204 196 214" />
    </>
  );
}

function Dunes() {
  return (
    <>
      <Path d="M16 230 C52 188 96 196 132 222 C168 248 210 236 248 198" />
      <Path d="M12 268 C58 228 108 240 150 266 C190 290 220 274 252 246" />
      <Path d="M108 214 C108 198 122 184 130 168 C138 184 152 198 152 214 Q130 226 108 214 Z" />
      <Path d="M130 168 C126 150 130 136 130 124" />
      <Path d="M130 150 C140 142 146 148 142 158" />
      <Path d="M122 196 H138" />
      <Circ cx={54} cy={78} r={2.2} />
      <Circ cx={196} cy={64} r={2.2} />
      <Circ cx={214} cy={112} r={1.8} />
    </>
  );
}

function Boat() {
  return (
    <>
      <Path d="M42 214 L78 246 H188 L214 214" />
      <Path d="M78 246 Q130 268 188 246" />
      <Path d="M130 214 V108" />
      <Path d="M130 118 L196 176 H130" />
      <Path d="M130 108 L118 96" />
      <Path d="M24 214 C48 202 72 226 96 214 C120 202 144 226 168 214 C192 202 216 226 240 214" />
      <Path d="M16 240 C44 228 72 252 100 240 C128 228 156 252 184 240 C212 228 232 246 250 236" />
    </>
  );
}

function PhoneWave() {
  return (
    <>
      <Box x={78} y={36} w={104} h={248} rx={18} />
      <Path d="M112 54 H148" />
      <Path d="M114 258 H146" />
      <Path d="M98 132 C112 116 124 148 138 132 C152 116 164 148 178 132" />
      <Path d="M98 158 C112 142 124 174 138 158 C152 142 164 174 178 158" />
      <Path d="M98 184 C112 168 124 200 138 184 C152 168 164 200 178 184" />
    </>
  );
}

function Lighthouse() {
  return (
    <>
      <Path d="M108 292 L118 132 H142 L152 292" />
      <Path d="M96 292 H164" />
      <Path d="M114 168 H146" />
      <Path d="M112 204 H148" />
      <Path d="M110 240 H150" />
      <Path d="M110 116 H150 V132 H110 Z" />
      <Path d="M104 116 H156" />
      <Path d="M118 116 V100 H142 V116" />
      <Path d="M130 100 V84" />
      <Path d="M150 108 H214" />
      <Path d="M148 118 H206" />
      <Path d="M46 108 H110" />
      <Path d="M54 118 H112" />
      <Path d="M28 292 C58 274 86 302 116 284 C146 266 176 298 206 280 C226 270 236 278 244 274" />
      <Path d="M72 268 L96 292" />
      <Path d="M176 270 L198 292" />
    </>
  );
}

function Curl() {
  return (
    <>
      <Path d="M18 210 C48 168 78 196 104 168 C132 138 118 96 146 78 C176 58 168 112 196 124 C226 138 214 196 242 188" />
      <Path d="M28 242 C62 214 96 250 132 228 C166 208 188 236 236 220" />
      <Path d="M146 78 C138 64 150 52 162 60" />
    </>
  );
}

function Skyline() {
  return (
    <>
      <Path d="M20 292 H244" />
      <Path d="M36 292 V196 H78 V292" />
      <Path d="M46 196 V176 H68 V196" />
      <Path d="M52 176 V160 H62 V176" />
      <Path d="M186 292 V180 H232 V292" />
      <Path d="M198 180 V158 H220 V180" />
      <Path d="M86 292 V168 H178 V292" />
      <Path d="M86 188 H178" />
      <Path d="M98 292 V210" />
      <Path d="M114 292 V210" />
      <Path d="M130 292 V210" />
      <Path d="M146 292 V210" />
      <Path d="M162 292 V210" />
      <Path d="M98 210 V188" />
      <Path d="M114 210 V188" />
      <Path d="M146 210 V188" />
      <Path d="M162 210 V188" />
      <Path d="M108 168 V140 H156 V168" />
      <Path d="M116 140 V124 H148 V140" />
      <Path d="M120 124 Q132 96 144 124" />
      <Path d="M132 96 V82" />
      <Circ cx={132} cy={76} r={4} />
      <Path d="M28 118 C70 104 96 128 140 112" />
      <Path d="M150 96 C186 84 210 108 246 92" />
      <Path d="M18 146 C58 134 84 156 120 142" />
    </>
  );
}

function PhoneCode() {
  return (
    <>
      <Box x={78} y={28} w={104} h={248} rx={18} />
      <Path d="M114 50 H146" />
      <Path d="M116 250 H144" />
      <Path d="M118 132 L100 156 L118 180" />
      <Path d="M142 132 L160 156 L142 180" />
      <Path d="M136 122 L124 190" />
    </>
  );
}

function Stack() {
  return (
    <>
      <Box x={48} y={48} w={164} h={64} rx={10} />
      <Box x={48} y={132} w={164} h={64} rx={10} />
      <Box x={48} y={216} w={164} h={64} rx={10} />
      <Path d="M130 112 V132" />
      <Path d="M130 196 V216" />
      <text x="130" y="86" textAnchor="middle">
        MOBILE
      </text>
      <text x="130" y="170" textAnchor="middle">
        API
      </text>
      <text x="130" y="254" textAnchor="middle">
        DB
      </text>
    </>
  );
}

function Kite() {
  return (
    <>
      <Path d="M130 36 L196 132 L130 236 L64 132 Z" />
      <Path d="M130 36 V236" />
      <Path d="M64 132 H196" />
      <Path d="M130 236 Q118 258 130 276 Q142 294 128 312" />
      <Path d="M122 268 L136 274" />
      <Path d="M120 292 L138 298" />
      <Path d="M64 132 Q28 168 40 210" />
    </>
  );
}

function Nodes() {
  return (
    <>
      <Circ cx={130} cy={168} r={16} />
      <Circ cx={130} cy={58} r={12} />
      <Circ cx={214} cy={118} r={12} />
      <Circ cx={186} cy={250} r={12} />
      <Circ cx={74} cy={250} r={12} />
      <Circ cx={46} cy={118} r={12} />
      <Path d="M130 74 V152" />
      <Path d="M144 160 L202 126" />
      <Path d="M142 180 L176 240" />
      <Path d="M118 180 L84 240" />
      <Path d="M116 160 L58 126" />
    </>
  );
}

function Apps() {
  return (
    <>
      <Box x={28} y={36} w={72} h={52} rx={6} />
      <Box x={160} y={36} w={72} h={52} rx={6} />
      <Box x={28} y={236} w={72} h={52} rx={6} />
      <Box x={160} y={236} w={72} h={52} rx={6} />
      <Path d="M40 58 H88" />
      <Path d="M172 58 H220" />
      <Path d="M40 258 H88" />
      <Path d="M172 258 H220" />
      <Circ cx={130} cy={164} r={22} />
      <Box x={118} y={152} w={24} h={24} rx={3} />
      <Path d="M100 78 L114 146" />
      <Path d="M160 78 L146 146" />
      <Path d="M100 246 L114 182" />
      <Path d="M160 246 L146 182" />
    </>
  );
}

function Rocket() {
  return (
    <>
      <Path d="M108 168 C108 96 130 36 130 36 C130 36 152 96 152 168 V236 H108 Z" />
      <Circ cx={130} cy={148} r={14} />
      <Path d="M108 200 H88 L100 236 H108" />
      <Path d="M152 200 H172 L160 236 H152" />
      <Path d="M116 236 C116 268 124 286 130 300 C136 286 144 268 144 236" />
      <Path d="M122 248 C122 266 126 278 130 286 C134 278 138 266 138 248" />
      <Circ cx={78} cy={292} r={2} />
      <Circ cx={182} cy={300} r={2} />
      <Circ cx={96} cy={318} r={1.6} />
    </>
  );
}

function Crane() {
  return (
    <>
      <Path d="M78 312 V96" />
      <Path d="M102 312 V96" />
      <Path d="M78 312 H102" />
      <Path d="M78 120 L102 144 L78 168 L102 192 L78 216 L102 240 L78 264 L102 288" />
      <Path d="M102 108 H214" />
      <Path d="M102 124 H200" />
      <Path d="M118 108 L138 124" />
      <Path d="M150 108 L170 124" />
      <Path d="M182 108 L196 124" />
      <Path d="M48 108 H102" />
      <Path d="M36 148 H90" />
      <Path d="M48 108 L70 148" />
      <Path d="M214 108 V164" />
      <Path d="M206 176 H222" />
      <Path d="M206 176 V196 H222 V176" />
      <Path d="M210 196 H218 V208 H210 Z" />
    </>
  );
}

function Sun() {
  return (
    <>
      <Path d="M24 214 H236" />
      <Path d="M78 214 A52 52 0 0 1 182 214" />
      <Path d="M130 138 V108" />
      <Path d="M96 156 L76 132" />
      <Path d="M164 156 L184 132" />
      <Path d="M84 196 L58 186" />
      <Path d="M176 196 L202 186" />
      <Path d="M36 250 C70 236 96 262 130 248 C164 234 196 260 230 244" />
    </>
  );
}

function Road() {
  return (
    <>
      <Path d="M16 150 H244" />
      <Path d="M118 150 L36 312" />
      <Path d="M142 150 L224 312" />
      <Path d="M128 186 L132 206" />
      <Path d="M126 226 L134 254" />
      <Path d="M122 274 L138 312" />
      <Circ cx={130} cy={118} r={10} />
      <Path d="M130 96 V84" />
      <Path d="M112 108 L100 98" />
      <Path d="M148 108 L160 98" />
    </>
  );
}

function FeatherWave() {
  return (
    <>
      <Path d="M78 292 C70 220 86 140 108 48" />
      <Path d="M108 48 C96 90 86 150 90 210" />
      <Path d="M86 96 L108 110" />
      <Path d="M80 132 L104 142" />
      <Path d="M78 168 L100 174" />
      <Path d="M80 204 L98 206" />
      <Path d="M108 110 C132 96 150 124 176 108 C202 92 214 120 242 104" />
      <Path d="M104 156 C132 142 154 170 180 154 C206 138 220 166 246 150" />
      <Path d="M100 202 C128 188 152 216 178 200 C204 184 220 212 246 196" />
      <Circ cx={112} cy={42} r={5} />
    </>
  );
}

const ARTS: Record<Art, () => ReactNode> = {
  haveli: Haveli,
  chat: Chat,
  trophy: Trophy,
  dunes: Dunes,
  boat: Boat,
  "phone-wave": PhoneWave,
  lighthouse: Lighthouse,
  curl: Curl,
  skyline: Skyline,
  "phone-code": PhoneCode,
  stack: Stack,
  kite: Kite,
  nodes: Nodes,
  apps: Apps,
  rocket: Rocket,
  crane: Crane,
  sun: Sun,
  road: Road,
  "feather-wave": FeatherWave,
};

export function BeatArt({ kind }: { kind: Art }) {
  const Draw = ARTS[kind];
  return (
    <svg className="beat-art" viewBox="0 0 260 340" fill="none" aria-hidden>
      <Draw />
    </svg>
  );
}
