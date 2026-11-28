import type { ProjectChart as ChartSpec } from "@/data/portfolio";

const W = 340;
const H = 190;
const PAD = { top: 30, right: 14, bottom: 32, left: 46 };

const IW = W - PAD.left - PAD.right;
const IH = H - PAD.top - PAD.bottom;

const GRID = "#22304d";
const AXIS_TEXT = "#7c8aa5";
const TITLE = "#dbe4f3";
const CYAN = "#22d3ee";
const SKY = "#38bdf8";

function niceMax(value: number) {
  const pow = Math.pow(10, Math.floor(Math.log10(value || 1)));
  return Math.ceil(value / pow) * pow;
}

function Frame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      className="h-auto w-full"
    >
      <rect width={W} height={H} rx={10} fill="#0d1526" />
      <text
        x={16}
        y={19}
        fill={TITLE}
        fontSize={11.5}
        fontWeight={700}
        fontFamily="'Space Grotesk', sans-serif"
      >
        {title}
      </text>
      <g transform={`translate(${PAD.left}, ${PAD.top})`}>{children}</g>
    </svg>
  );
}

function Grid({ maxY }: { maxY: number }) {
  return (
    <>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={0}
          x2={IW}
          y1={IH * t}
          y2={IH * t}
          stroke={GRID}
          strokeWidth={1}
        />
      ))}
      <line x1={0} x2={0} y1={0} y2={IH} stroke={GRID} strokeWidth={1} />
      {[1, 0.75, 0.5, 0.25, 0].map((t) => (
        <text
          key={t}
          x={-6}
          y={IH * t + 3}
          fill={AXIS_TEXT}
          fontSize={8}
          textAnchor="end"
        >
          {Math.round(maxY * (1 - t))}
        </text>
      ))}
    </>
  );
}

/** Area + line chart — cumulative trends (sea level). */
function TrendLine({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "trend" }>;
}) {
  const maxY = niceMax(Math.max(...spec.values.map((v) => v.y)) * 1.1);
  const pts = spec.values.map((v, i) => ({
    x: (i / (spec.values.length - 1)) * IW,
    y: IH - (v.y / maxY) * IH,
  }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${path} L${IW},${IH} L0,${IH} Z`;
  const markers = spec.values
    .map((v, i) => ({ ...v, x: pts[i].x, y: pts[i].y }))
    .filter((v) => v.mark);
  return (
    <Frame title={title}>
      <Grid maxY={maxY} />
      <path d={area} fill={CYAN} opacity={0.12} />
      <path d={path} fill="none" stroke={CYAN} strokeWidth={2} />
      {markers.map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r={3} fill={CYAN} />
      ))}
      {spec.xLabels.map((label, i) => (
        <text
          key={i}
          x={(i / (spec.xLabels.length - 1)) * IW}
          y={IH + 12}
          fill={AXIS_TEXT}
          fontSize={8}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </Frame>
  );
}

/** Line chart with markers, evenly spaced — monthly series (page views). */
function MonthlyLine({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "monthly" }>;
}) {
  const maxY = niceMax(Math.max(...spec.values.map((v) => v.y)) * 1.1);
  const pts = spec.values.map((v, i) => ({
    x: (i / (spec.values.length - 1)) * IW,
    y: IH - (v.y / maxY) * IH,
  }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${path} L${IW},${IH} L0,${IH} Z`;
  return (
    <Frame title={title}>
      <Grid maxY={maxY} />
      <path d={area} fill={CYAN} opacity={0.12} />
      <path d={path} fill="none" stroke={CYAN} strokeWidth={2} />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.5} fill={CYAN} />
      ))}
      {spec.xLabels.map((label, i) => (
        <text
          key={i}
          x={(i / (spec.xLabels.length - 1)) * IW}
          y={IH + 12}
          fill={AXIS_TEXT}
          fontSize={8}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </Frame>
  );
}

/** Scatter plot with two classes (BMI split). */
function Scatter({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "scatter" }>;
}) {
  const xs = spec.values.map((v) => v.x ?? 0);
  const ys = spec.values.map((v) => v.y);
  const maxX = niceMax(Math.max(...xs) * 1.05);
  const maxY = niceMax(Math.max(...ys) * 1.1);
  return (
    <Frame title={title}>
      <Grid maxY={maxY} />
      {spec.values.map((v, i) => (
        <circle
          key={i}
          cx={((v.x ?? 0) / maxX) * IW}
          cy={IH - (v.y / maxY) * IH}
          r={3.2}
          fill={v.series === 0 ? SKY : CYAN}
          opacity={0.85}
        />
      ))}
      {spec.xLabels.map((label, i) => (
        <text
          key={i}
          x={(i / (spec.xLabels.length - 1)) * IW}
          y={IH + 12}
          fill={AXIS_TEXT}
          fontSize={8}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </Frame>
  );
}

/** Vertical bars with value labels (education distribution). */
function LabeledBars({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "bars" }>;
}) {
  const maxY = niceMax(Math.max(...spec.values.map((v) => v.y)) * 1.15);
  const slot = IW / spec.values.length;
  const barW = Math.min(slot * 0.55, 26);
  return (
    <Frame title={title}>
      <Grid maxY={maxY} />
      {spec.values.map((v, i) => {
        const h = (v.y / maxY) * IH;
        return (
          <g key={i}>
            <rect
              x={(i + 0.5) * slot - barW / 2}
              y={IH - h}
              width={barW}
              height={h}
              rx={3}
              fill={CYAN}
              opacity={0.85}
            />
            <text
              x={(i + 0.5) * slot}
              y={IH - h - 4}
              fill={TITLE}
              fontSize={8.5}
              textAnchor="middle"
              fontWeight={600}
            >
              {v.y}
            </text>
          </g>
        );
      })}
      {spec.xLabels.map((label, i) => (
        <text
          key={i}
          x={(i + 0.5) * slot}
          y={IH + 12}
          fill={AXIS_TEXT}
          fontSize={7.5}
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
    </Frame>
  );
}

/** Grouped bars — two series side by side (mean vs std dev). */
function GroupedBars({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "grouped" }>;
}) {
  const maxY = niceMax(Math.max(...spec.values.map((v) => v.y)) * 1.15);
  const slot = IW / spec.xLabels.length;
  const barW = Math.min(slot * 0.28, 18);
  return (
    <Frame title={title}>
      <Grid maxY={maxY} />
      {spec.xLabels.map((label, i) => {
        const group = spec.values.filter((v) => v.group === i);
        return (
          <g key={i}>
            {group.map((v, j) => {
              const h = (v.y / maxY) * IH;
              const x = (i + 0.5) * slot + (j === 0 ? -barW - 1 : 1);
              return (
                <rect
                  key={j}
                  x={x}
                  y={IH - h}
                  width={barW}
                  height={h}
                  rx={2}
                  fill={j === 0 ? CYAN : SKY}
                  opacity={0.9}
                />
              );
            })}
            <text
              x={(i + 0.5) * slot}
              y={IH + 12}
              fill={AXIS_TEXT}
              fontSize={8}
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

/** Diverging bars around zero — sentiment vs behavior (crypto project). */
function SentimentBars({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "sentiment" }>;
}) {
  const maxAbs = Math.max(...spec.values.map((v) => Math.abs(v.y)));
  const slot = IW / spec.xLabels.length;
  const barW = Math.min(slot * 0.5, 30);
  const mid = IH / 2;
  return (
    <Frame title={title}>
      <line x1={0} x2={IW} y1={mid} y2={mid} stroke={GRID} strokeWidth={1} />
      {spec.xLabels.map((label, i) => {
        const v = spec.values[i];
        const h = (Math.abs(v.y) / maxAbs) * (IH / 2 - 6);
        const positive = v.y >= 0;
        return (
          <g key={i}>
            <rect
              x={(i + 0.5) * slot - barW / 2}
              y={positive ? mid - h : mid}
              width={barW}
              height={h}
              rx={2}
              fill={positive ? CYAN : "#f472b6"}
              opacity={0.85}
            />
            <text
              x={(i + 0.5) * slot}
              y={positive ? mid - h - 4 : mid + h + 9}
              fill={TITLE}
              fontSize={8}
              textAnchor="middle"
              fontWeight={600}
            >
              {v.y > 0 ? "+" : ""}
              {v.y}
            </text>
            <text
              x={(i + 0.5) * slot}
              y={IH + 12}
              fill={AXIS_TEXT}
              fontSize={7.5}
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

/** Snake-layout pipeline diagram — automation stages (PostX). */
function PipelineFlow({
  title,
  spec,
}: {
  title: string;
  spec: Extract<ChartSpec, { kind: "pipeline" }>;
}) {
  const stages = spec.stages.slice(0, 6);
  const NODE_W = 78;
  const NODE_H = 36;
  const GAP = 23;
  const ROW_TOP = 4;
  const ROW_BOTTOM = 64;
  const cols = [0, NODE_W + GAP, 2 * (NODE_W + GAP)];

  // Snake order: left-to-right on the top row, right-to-left on the bottom.
  const slots = [
    { x: cols[0], y: ROW_TOP },
    { x: cols[1], y: ROW_TOP },
    { x: cols[2], y: ROW_TOP },
    { x: cols[2], y: ROW_BOTTOM },
    { x: cols[1], y: ROW_BOTTOM },
    { x: cols[0], y: ROW_BOTTOM },
  ];

  return (
    <Frame title={title}>
      {/* Connectors */}
      <line
        x1={NODE_W}
        y1={ROW_TOP + NODE_H / 2}
        x2={cols[1]}
        y2={ROW_TOP + NODE_H / 2}
        stroke={GRID}
        strokeWidth={1.5}
      />
      <line
        x1={cols[1] + NODE_W}
        y1={ROW_TOP + NODE_H / 2}
        x2={cols[2]}
        y2={ROW_TOP + NODE_H / 2}
        stroke={GRID}
        strokeWidth={1.5}
      />
      <line
        x1={cols[2] + NODE_W / 2}
        y1={ROW_TOP + NODE_H}
        x2={cols[2] + NODE_W / 2}
        y2={ROW_BOTTOM}
        stroke={GRID}
        strokeWidth={1.5}
      />
      <line
        x1={cols[2]}
        y1={ROW_BOTTOM + NODE_H / 2}
        x2={cols[1] + NODE_W}
        y2={ROW_BOTTOM + NODE_H / 2}
        stroke={GRID}
        strokeWidth={1.5}
      />
      <line
        x1={cols[1]}
        y1={ROW_BOTTOM + NODE_H / 2}
        x2={cols[0] + NODE_W}
        y2={ROW_BOTTOM + NODE_H / 2}
        stroke={GRID}
        strokeWidth={1.5}
      />

      {/* Arrow heads */}
      <polygon
        points={`${cols[1]},${ROW_TOP + NODE_H / 2} ${cols[1] - 5},${ROW_TOP + NODE_H / 2 - 3.5} ${cols[1] - 5},${ROW_TOP + NODE_H / 2 + 3.5}`}
        fill={GRID}
      />
      <polygon
        points={`${cols[2]},${ROW_TOP + NODE_H / 2} ${cols[2] - 5},${ROW_TOP + NODE_H / 2 - 3.5} ${cols[2] - 5},${ROW_TOP + NODE_H / 2 + 3.5}`}
        fill={GRID}
      />
      <polygon
        points={`${cols[2] + NODE_W / 2},${ROW_BOTTOM} ${cols[2] + NODE_W / 2 - 3.5},${ROW_BOTTOM - 5} ${cols[2] + NODE_W / 2 + 3.5},${ROW_BOTTOM - 5}`}
        fill={GRID}
      />
      <polygon
        points={`${cols[1] + NODE_W},${ROW_BOTTOM + NODE_H / 2} ${cols[1] + NODE_W + 5},${ROW_BOTTOM + NODE_H / 2 - 3.5} ${cols[1] + NODE_W + 5},${ROW_BOTTOM + NODE_H / 2 + 3.5}`}
        fill={GRID}
      />
      <polygon
        points={`${cols[0] + NODE_W},${ROW_BOTTOM + NODE_H / 2} ${cols[0] + NODE_W + 5},${ROW_BOTTOM + NODE_H / 2 - 3.5} ${cols[0] + NODE_W + 5},${ROW_BOTTOM + NODE_H / 2 + 3.5}`}
        fill={GRID}
      />

      {stages.map((stage, i) => {
        const slot = slots[i];
        return (
          <g key={stage.label}>
            <rect
              x={slot.x}
              y={slot.y}
              width={NODE_W}
              height={NODE_H}
              rx={7}
              fill="#101b31"
              stroke={CYAN}
              strokeOpacity={0.3}
            />
            <circle
              cx={slot.x + 13}
              cy={slot.y + 18}
              r={7.5}
              fill={CYAN}
              opacity={0.14}
            />
            <text
              x={slot.x + 13}
              y={slot.y + 20.5}
              fill={CYAN}
              fontSize={8}
              fontWeight={700}
              textAnchor="middle"
            >
              {i + 1}
            </text>
            <text
              x={slot.x + 24}
              y={slot.y + 15.5}
              fill={TITLE}
              fontSize={9}
              fontWeight={600}
            >
              {stage.label}
            </text>
            {stage.hint && (
              <text
                x={slot.x + 24}
                y={slot.y + 26.5}
                fill={AXIS_TEXT}
                fontSize={6.8}
              >
                {stage.hint}
              </text>
            )}
          </g>
        );
      })}

      <text
        x={IW / 2}
        y={116}
        fill={AXIS_TEXT}
        fontSize={6.8}
        textAnchor="middle"
        opacity={0.85}
      >
        yt-dlp · Deepgram · Gemini · FFmpeg · YouTube API
      </text>
    </Frame>
  );
}

const CHART_RENDERERS: Record<
  ChartSpec["kind"],
  React.ComponentType<{ title: string; spec: never }>
> = {
  trend: TrendLine,
  monthly: MonthlyLine,
  scatter: Scatter,
  bars: LabeledBars,
  grouped: GroupedBars,
  sentiment: SentimentBars,
  pipeline: PipelineFlow,
};

export function ProjectChart({
  chart,
  title,
}: {
  chart: ChartSpec;
  title: string;
}) {
  const Renderer = CHART_RENDERERS[chart.kind];
  return <Renderer title={title} spec={chart as never} />;
}
