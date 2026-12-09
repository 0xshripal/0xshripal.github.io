import { motion } from "framer-motion";
import { useMemo } from "react";

// Particle configuration for realistic lazy falling bougainvillea petals
interface FallingPetal {
  id: number;
  startX: number; // percentage from left (70% - 96%)
  startY: number;
  size: number;
  color: string;
  duration: number; // long lazy fall
  delay: number;
  driftX: number;
  swayAmp: number;
  spinSpeed: number;
  tiltSpeed: number;
  opacity: number;
}

const BOUGAINVILLEA_PALETTE = [
  "#e11d48", // rich magenta rose
  "#be123c", // deep fuchsia bract
  "#f43f5e", // coral magenta
  "#db2777", // vibrant pink
  "#fb7185", // soft petal pink
  "#f97316", // sunset coral orange
  "#ea580c", // warm autumn orange accent
  "#fda4af", // light translucent tip
];

export default function BougainvilleaCorner() {
  // 9 optimized, delicate falling petals
  const petals: FallingPetal[] = useMemo(() => {
    return Array.from({ length: 9 }).map((_, i) => {
      const color = BOUGAINVILLEA_PALETTE[i % BOUGAINVILLEA_PALETTE.length];
      const startX = 72 + ((i * 3.7) % 24);
      const driftX = -35 - ((i * 11) % 80);
      const swayAmp = 8 + ((i * 4) % 16);
      return {
        id: i,
        startX,
        startY: -15 - ((i * 5) % 20),
        size: 9 + ((i * 2) % 6),
        color,
        duration: 12 + ((i * 1.5) % 8),
        delay: (i * 1.7) % 11,
        driftX,
        swayAmp,
        spinSpeed: 180 + ((i * 30) % 240),
        tiltSpeed: 140 + ((i * 35) % 180),
        opacity: 0.8 - ((i % 3) * 0.08),
      };
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none"
    >
      {/*
        ── Divided Non-Linear Rounded Bougainvillea Canopy ──
        On phone users: positioned directly under the Contact button (top-[56px] xs:top-[58px])
        On tablet / desktop: anchored to top right (sm:top-0)
      */}
      <div className="absolute top-[56px] xs:top-[58px] sm:top-0 right-0 w-[110px] xs:w-[130px] sm:w-[170px] md:w-[215px] lg:w-[250px] pointer-events-none">
        {/* Soft Mediterranean Sunlight Wall Shadow */}
        <motion.div
          animate={{
            x: [0, 2, 0],
            y: [0, 3, 0],
            rotate: [0, 0.5, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1.5 -right-1.5 w-full opacity-16 filter blur-[5px] pointer-events-none"
          style={{ transformOrigin: "top right" }}
        >
          <DividedRoundedBougainvillea isShadow={true} idSuffix="div-shadow" />
        </motion.div>

        {/* Foreground Divided Arching Bougainvillea Canopy with Natural Breeze Sway */}
        <motion.div
          animate={{
            rotate: [0, 0.7, -0.4, 0],
            y: [0, 2.5, -1, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)] pointer-events-none"
          style={{ transformOrigin: "top right" }}
        >
          <DividedRoundedBougainvillea isShadow={false} idSuffix="div-main" />
        </motion.div>
      </div>

      {/* ── Subtle Lazy Falling Petals ── */}
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute pointer-events-none"
          style={{
            left: `${petal.startX}%`,
            top: 0,
            width: petal.size,
            height: petal.size * 1.25,
            perspective: 500,
          }}
          initial={{
            y: petal.startY,
            x: 0,
            opacity: 0,
            rotateZ: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 0.8,
          }}
          animate={{
            y: ["0vh", "105vh"],
            x: [
              0,
              petal.driftX * 0.25 + petal.swayAmp,
              petal.driftX * 0.5 - petal.swayAmp * 0.8,
              petal.driftX * 0.75 + petal.swayAmp * 0.5,
              petal.driftX,
            ],
            rotateZ: [0, petal.spinSpeed * 0.5, petal.spinSpeed],
            rotateX: [0, petal.tiltSpeed * 0.5, petal.tiltSpeed],
            rotateY: [0, 30, -35, 15, 0],
            opacity: [0, petal.opacity, petal.opacity, petal.opacity * 0.8, 0],
            scale: [0.85, 1, 0.95, 1],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            viewBox="0 0 34 42"
            fill="none"
            className="w-full h-full drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.1)]"
          >
            <path
              d="M17 2 C23 2, 32 9, 32 22 C32 34, 21 40, 17 41 C13 40, 2 34, 2 22 C2 9, 11 2, 17 2 Z"
              fill={petal.color}
              fillOpacity={petal.opacity}
            />
            <path
              d="M17 5 Q17 23 17 38"
              stroke="#ffffff"
              strokeWidth="0.8"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M17 12 Q23 16 27 18"
              stroke="#ffffff"
              strokeWidth="0.5"
              strokeOpacity="0.3"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ── Unified Divided Non-Linear Rounded Bougainvillea Artwork ──
// Generous viewBox with visible overflow ensures zero clipping on branch tips or petals
function DividedRoundedBougainvillea({
  isShadow,
  idSuffix,
}: {
  isShadow: boolean;
  idSuffix: string;
}) {
  const woodDark = isShadow ? "#000000" : "#3b2619";
  const woodMid = isShadow ? "#000000" : "#4e3524";

  const leafDeep = isShadow ? "#000000" : "#1e441c";
  const leafMid = isShadow ? "#000000" : "#2f6b2b";
  const leafBright = isShadow ? "#000000" : "#48923d";

  const pinkVibrant = isShadow ? "#000000" : "#e11d48";
  const pinkRose = isShadow ? "#000000" : "#f43f5e";
  const pinkDeep = isShadow ? "#000000" : "#be123c";
  const coralSunset = isShadow ? "#000000" : "#ea580c";
  const salmonPink = isShadow ? "#000000" : "#fb7185";

  return (
    <svg
      viewBox="-30 -20 580 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto overflow-visible"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient
          id={`rnd-bract-main-${idSuffix}`}
          x1="15%"
          y1="0%"
          x2="85%"
          y2="100%"
        >
          <stop offset="0%" stopColor={pinkRose} />
          <stop offset="60%" stopColor={pinkVibrant} />
          <stop offset="100%" stopColor={pinkDeep} />
        </linearGradient>

        <linearGradient
          id={`rnd-bract-coral-${idSuffix}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={salmonPink} />
          <stop offset="45%" stopColor={pinkVibrant} />
          <stop offset="100%" stopColor={coralSunset} />
        </linearGradient>

        <linearGradient
          id={`rnd-bract-deep-${idSuffix}`}
          x1="20%"
          y1="0%"
          x2="80%"
          y2="100%"
        >
          <stop offset="0%" stopColor={pinkVibrant} />
          <stop offset="70%" stopColor={pinkDeep} />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>

        <linearGradient
          id={`rnd-leaf-grad-${idSuffix}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={leafBright} />
          <stop offset="55%" stopColor={leafMid} />
          <stop offset="100%" stopColor={leafDeep} />
        </linearGradient>
      </defs>

      {/* ── Divided Multi-Stem Woody Vines (Natural Rounded Curves, Round Caps) ── */}
      <g stroke={woodDark} strokeLinecap="round" strokeLinejoin="round">
        {/* Branch 1: Top Arch spreading horizontally */}
        <path
          d="M510 15 Q430 18 350 42 T220 95 T140 160"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M500 5 Q420 35 320 85 T180 170 T110 240"
          strokeWidth="4.5"
          stroke={woodMid}
          fill="none"
        />

        {/* Branch 2: Center Rounded Lobe arching down and inwards */}
        <path
          d="M480 35 Q390 90 310 155 T225 245 T170 325"
          strokeWidth="4.2"
          fill="none"
        />
        <path
          d="M400 95 Q335 155 270 225 T205 310"
          strokeWidth="3.2"
          fill="none"
        />

        {/* Branch 3: Right Vertical Drooping Stem */}
        <path
          d="M500 25 Q480 95 465 170 T435 270 T390 360"
          strokeWidth="3.8"
          fill="none"
        />
        <path
          d="M470 140 Q450 215 420 300 T370 385"
          strokeWidth="2.8"
          fill="none"
        />

        {/* Branch 4: Weeping Tendril Loop (Naturally tapering to round finish) */}
        <path
          d="M310 155 Q260 215 210 285 T145 360 T95 405"
          strokeWidth="2.6"
          fill="none"
        />

        {/* Subtle woody thorns along branches */}
        {!isShadow && (
          <g stroke="#3b2619" strokeWidth="1.6" strokeLinecap="round">
            <line x1="435" y1="24" x2="442" y2="16" />
            <line x1="360" y1="52" x2="368" y2="44" />
            <line x1="285" y1="108" x2="293" y2="100" />
            <line x1="230" y1="178" x2="238" y2="171" />
            <line x1="475" y1="120" x2="482" y2="112" />
          </g>
        )}
      </g>

      {/* ── Green Leaf Foliage Underlayer (Organic Rounded Clusters) ── */}
      <g fill={isShadow ? "#000000" : `url(#rnd-leaf-grad-${idSuffix})`}>
        {/* Top Arch Foliage */}
        <Leaf x={465} y={20} rot={30} scale={1.15} />
        <Leaf x={420} y={32} rot={45} scale={1.2} />
        <Leaf x={375} y={48} rot={35} scale={1.1} />
        <Leaf x={325} y={65} rot={55} scale={1.2} />
        <Leaf x={275} y={85} rot={40} scale={1.15} />
        <Leaf x={230} y={115} rot={60} scale={1.1} />
        <Leaf x={180} y={145} rot={45} scale={1.05} />
        <Leaf x={135} y={180} rot={65} scale={1.0} />

        {/* Center Rounded Lobe Foliage */}
        <Leaf x={365} y={110} rot={75} scale={1.15} />
        <Leaf x={310} y={150} rot={65} scale={1.2} />
        <Leaf x={260} y={190} rot={80} scale={1.1} />
        <Leaf x={215} y={240} rot={70} scale={1.05} />
        <Leaf x={170} y={290} rot={85} scale={1.0} />

        {/* Right Vertical Cascade Foliage */}
        <Leaf x={480} y={110} rot={85} scale={1.1} />
        <Leaf x={465} y={165} rot={95} scale={1.15} />
        <Leaf x={445} y={230} rot={80} scale={1.1} />
        <Leaf x={420} y={290} rot={90} scale={1.05} />
        <Leaf x={390} y={350} rot={75} scale={1.0} />
      </g>

      {/* ── Divided Rounded Bougainvillea Blossom Clusters ── */}
      {/* Cluster Group 1: Top Arching Blossom Cloud */}
      <RoundedBlossom x={460} y={35} scale={1.25} rot={15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={410} y={45} scale={1.3} rot={-10} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={360} y={60} scale={1.25} rot={25} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={310} y={78} scale={1.3} rot={-15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={255} y={102} scale={1.2} rot={20} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={200} y={130} scale={1.15} rot={-10} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={150} y={168} scale={1.1} rot={15} idSuffix={idSuffix} isShadow={isShadow} />

      {/* Cluster Group 2: Center Rounded Canopy Dome */}
      <RoundedBlossom x={385} y={105} scale={1.35} rot={30} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={335} y={135} scale={1.4} rot={-20} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={285} y={162} scale={1.3} rot={15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={240} y={205} scale={1.25} rot={-15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={190} y={248} scale={1.15} rot={25} idSuffix={idSuffix} isShadow={isShadow} />

      {/* Cluster Group 3: Right Vertical Drooping Cascade */}
      <RoundedBlossom x={475} y={118} scale={1.25} rot={-15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={460} y={180} scale={1.3} rot={20} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={440} y={242} scale={1.2} rot={-10} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={415} y={305} scale={1.15} rot={15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={380} y={362} scale={1.05} rot={-5} idSuffix={idSuffix} isShadow={isShadow} />

      {/* Cluster Group 4: Lower Weeping Droplets (Rounded Taper, Placed Generously In-Bounds) */}
      <RoundedBlossom x={255} y={252} scale={1.15} rot={20} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={205} y={300} scale={1.1} rot={-15} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={155} y={342} scale={1.05} rot={10} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={110} y={382} scale={0.95} rot={-10} idSuffix={idSuffix} isShadow={isShadow} />
      <RoundedBlossom x={80} y={405} scale={0.8} rot={15} idSuffix={idSuffix} isShadow={isShadow} />
    </svg>
  );
}

// ── Leaf with Acuminate Tip ──
function Leaf({
  x,
  y,
  rot = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  rot?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <path d="M0 0 C12 -6, 26 -8, 36 0 C26 8, 12 6, 0 0 Z" />
      <path
        d="M2 0 Q18 0 34 0"
        stroke="#71a655"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="none"
      />
    </g>
  );
}

// ── Realistic Rounded Bougainvillea Blossom Trio ──
function RoundedBlossom({
  x,
  y,
  scale = 1,
  rot = 0,
  idSuffix,
  isShadow = false,
}: {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  idSuffix: string;
  isShadow?: boolean;
}) {
  const fillMain = isShadow ? "#000000" : `url(#rnd-bract-main-${idSuffix})`;
  const fillCoral = isShadow ? "#000000" : `url(#rnd-bract-coral-${idSuffix})`;
  const fillDeep = isShadow ? "#000000" : `url(#rnd-bract-deep-${idSuffix})`;
  const opacity = isShadow ? 0.35 : 0.96;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      {/* Bract 1 (Upper Petal) */}
      <g>
        <path
          d="M0 0 C-10 -7, -22 -15, -19 -28 C-16 -38, -2 -35, 0 -20 C2 -35, 16 -38, 19 -28 C22 -15, 10 -7, 0 0 Z"
          fill={fillMain}
          opacity={opacity}
        />
        {!isShadow && (
          <path
            d="M0 -2 Q0 -16 0 -30"
            stroke="#ffffff"
            strokeWidth="0.75"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Bract 2 (Warm Sunset Coral Petal) */}
      <g transform="rotate(115)">
        <path
          d="M0 0 C-10 -7, -22 -15, -19 -28 C-16 -38, -2 -35, 0 -20 C2 -35, 16 -38, 19 -28 C22 -15, 10 -7, 0 0 Z"
          fill={fillCoral}
          opacity={opacity}
        />
        {!isShadow && (
          <path
            d="M0 -2 Q0 -16 0 -30"
            stroke="#ffffff"
            strokeWidth="0.75"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Bract 3 (Deep Rose Petal) */}
      <g transform="rotate(235)">
        <path
          d="M0 0 C-10 -7, -22 -15, -19 -28 C-16 -38, -2 -35, 0 -20 C2 -35, 16 -38, 19 -28 C22 -15, 10 -7, 0 0 Z"
          fill={fillDeep}
          opacity={opacity}
        />
        {!isShadow && (
          <path
            d="M0 -2 Q0 -16 0 -30"
            stroke="#ffffff"
            strokeWidth="0.75"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Cream/White Fluted True Flower Stamens */}
      {!isShadow && (
        <g>
          <circle cx="0" cy="-2.5" r="2.2" fill="#fffbeb" />
          <circle cx="-2.2" cy="1.2" r="2" fill="#fef08a" />
          <circle cx="2.2" cy="1.2" r="2" fill="#ffffff" />
          <circle cx="0" cy="0" r="1.1" fill="#fef9c3" />
        </g>
      )}
    </g>
  );
}
