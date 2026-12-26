import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Box,
  Database,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  MEDIA_ASSETS,
  TOPOLOGY_EDGES,
  TOPOLOGY_NODES,
} from '../data/portfolioData';
import type { TopologyLayer, TopologyNode } from '../types/portfolio';

const LAYER_TABS: { id: TopologyLayer; label: string }[] = [
  { id: 'all', label: 'All layers' },
  { id: 'edge', label: 'Edge' },
  { id: 'compute', label: 'Compute' },
  { id: 'cicd', label: 'CI/CD' },
  { id: 'observability', label: 'Observability' },
];

const NODE_ICONS: Record<string, typeof Globe> = {
  'edge-gateway': Globe,
  'k8s-core': Box,
  'iac-gitops': GitBranch,
  'data-plane': Database,
  observability: Activity,
};

const STATE_LABELS: Record<TopologyNode['state'], { text: string; className: string }> = {
  nominal: { text: 'Reference nominal', className: 'text-cyan-300' },
  standby: { text: 'Isolated standby', className: 'text-blue-300' },
  simulated: { text: 'Simulated preview', className: 'text-violet-300' },
};

const LAYER_STROKE: Record<Exclude<TopologyLayer, 'all'>, string> = {
  edge: '#38bdf8',
  compute: '#3b82f6',
  cicd: '#06b6d4',
  observability: '#8b5cf6',
};

type PacketTone = 'cyan' | 'blue' | 'violet';

interface PacketSpec {
  id: string;
  edgeIndex: number;
  speed: number; // progress per second (0..1)
  initialOffset: number;
  tone: PacketTone;
  coreRadius: number;
  glowRadius: number;
}

const PACKET_CORE_COLOR: Record<PacketTone, string> = {
  cyan: '#a5f3fc',
  blue: '#bae6fd',
  violet: '#ddd6fe',
};

const PACKET_SPECS: PacketSpec[] = [
  // Edge -> Kubernetes (cyan/blue ingress traffic)
  { id: 'p-edge-k8s-1', edgeIndex: 0, speed: 0.27, initialOffset: 0.08, tone: 'blue', coreRadius: 2.3, glowRadius: 10 },
  { id: 'p-edge-k8s-2', edgeIndex: 0, speed: 0.22, initialOffset: 0.62, tone: 'cyan', coreRadius: 2.0, glowRadius: 8.5 },

  // Kubernetes -> State & Storage (cyan/blue persistence sync)
  { id: 'p-k8s-db-1', edgeIndex: 1, speed: 0.24, initialOffset: 0.25, tone: 'cyan', coreRadius: 2.2, glowRadius: 9.5 },
  { id: 'p-k8s-db-2', edgeIndex: 1, speed: 0.19, initialOffset: 0.78, tone: 'blue', coreRadius: 1.9, glowRadius: 8 },

  // CI/CD -> Kubernetes (steady cyan reconciliation packets)
  { id: 'p-cicd-k8s-1', edgeIndex: 2, speed: 0.16, initialOffset: 0.15, tone: 'cyan', coreRadius: 2.2, glowRadius: 9.5 },
  { id: 'p-cicd-k8s-2', edgeIndex: 2, speed: 0.16, initialOffset: 0.66, tone: 'cyan', coreRadius: 1.85, glowRadius: 7.5 },

  // Kubernetes -> Telemetry (violet OTLP stream)
  { id: 'p-k8s-obs-1', edgeIndex: 3, speed: 0.25, initialOffset: 0.05, tone: 'violet', coreRadius: 2.2, glowRadius: 9.5 },
  { id: 'p-k8s-obs-2', edgeIndex: 3, speed: 0.20, initialOffset: 0.54, tone: 'violet', coreRadius: 1.9, glowRadius: 8 },

  // Edge -> Telemetry (subtle slow violet access traces)
  { id: 'p-edge-obs-1', edgeIndex: 4, speed: 0.13, initialOffset: 0.41, tone: 'violet', coreRadius: 1.85, glowRadius: 8 },

  // CI/CD -> Telemetry (deploy event stream)
  { id: 'p-cicd-obs-1', edgeIndex: 5, speed: 0.15, initialOffset: 0.82, tone: 'cyan', coreRadius: 1.9, glowRadius: 8 },
];

const EDGE_FLOW_CONFIG: Record<
  Exclude<TopologyLayer, 'all'>,
  { dashArray: string; speed: number; baseOpacity: number; flowOpacity: number }
> = {
  edge: { dashArray: '10 20', speed: 28, baseOpacity: 0.42, flowOpacity: 0.78 },
  compute: { dashArray: '8 18', speed: 24, baseOpacity: 0.38, flowOpacity: 0.72 },
  cicd: { dashArray: '6 10', speed: 20, baseOpacity: 0.3, flowOpacity: 0.68 },
  observability: { dashArray: '9 22', speed: 22, baseOpacity: 0.3, flowOpacity: 0.62 },
};

const NODE_MAP = new Map<string, TopologyNode>(TOPOLOGY_NODES.map((n) => [n.id, n]));

function buildWaveformPath(phase: number): string {
  const points: string[] = [];
  const width = 26;
  const height = 8;
  const steps = 10;
  for (let i = 0; i <= steps; i += 1) {
    const x = (i / steps) * width;
    const envelope = Math.sin((i / steps) * Math.PI);
    const wave =
      Math.sin(phase * 2.2 + i * 0.95) * 0.65 +
      Math.sin(phase * 3.9 - i * 1.4) * 0.35;
    const y = height / 2 + wave * 2.9 * envelope;
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(' ');
}

export function TopologyViewport() {
  const [activeLayer, setActiveLayer] = useState<TopologyLayer>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('k8s-core');
  const [imageError, setImageError] = useState(false);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const flowRefs = useRef<(SVGPathElement | null)[]>([]);
  const packetGlowRefs = useRef<(SVGCircleElement | null)[]>([]);
  const packetCoreRefs = useRef<(SVGCircleElement | null)[]>([]);

  // Node ambient & arrival visual refs (updated imperatively to avoid React re-renders)
  const k8sHaloRef = useRef<HTMLDivElement | null>(null);
  const k8sRingRef = useRef<HTMLDivElement | null>(null);
  const k8sBorderGlowRef = useRef<HTMLDivElement | null>(null);
  const edgeRingRef = useRef<HTMLDivElement | null>(null);
  const storageHaloRef = useRef<HTMLDivElement | null>(null);
  const obsHaloRef = useRef<HTMLDivElement | null>(null);
  const obsWaveRef = useRef<SVGPathElement | null>(null);
  const cicdHaloRef = useRef<HTMLDivElement | null>(null);

  const activeLayerRef = useRef<TopologyLayer>(activeLayer);
  const selectedNodeIdRef = useRef<string>(selectedNodeId);

  useEffect(() => {
    activeLayerRef.current = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    selectedNodeIdRef.current = selectedNodeId;
  }, [selectedNodeId]);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    if (mq.addEventListener) {
      mq.addEventListener('change', sync);
      return () => mq.removeEventListener('change', sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  // Keep SVG viewBox matched to pixel dimensions so particles remain true circles
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize((prev) => {
          const nw = Math.round(rect.width);
          const nh = Math.round(rect.height);
          return prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh };
        });
      }
    };

    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const edgeGeometry = useMemo(() => {
    const usePixels = stageSize.w > 0 && stageSize.h > 0;
    const w = usePixels ? stageSize.w : 100;
    const h = usePixels ? stageSize.h : 100;

    return TOPOLOGY_EDGES.map((edge) => {
      const from = NODE_MAP.get(edge.from);
      const to = NODE_MAP.get(edge.to);
      if (!from || !to) return null;
      const x1 = (from.x / 100) * w;
      const y1 = (from.y / 100) * h;
      const x2 = (to.x / 100) * w;
      const y2 = (to.y / 100) * h;
      return {
        edge,
        d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} L ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      };
    });
  }, [stageSize]);

  // Smooth requestAnimationFrame driver with viewport & tab-visibility pausing
  useEffect(() => {
    if (
      reducedMotion ||
      stageSize.w === 0 ||
      stageSize.h === 0 ||
      typeof window === 'undefined' ||
      typeof window.requestAnimationFrame !== 'function'
    ) {
      return;
    }

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const progress = PACKET_SPECS.map((spec) => spec.initialOffset);
    const dashOffsets = TOPOLOGY_EDGES.map(() => 0);

    let k8sArrivalEnergy = 0;
    let k8sRingProgress = 1; // 1 = hidden / finished
    let storageArrivalEnergy = 0;
    let obsArrivalEnergy = 0;
    let cicdPulseEnergy = 0;
    let edgePulseTimer = 1.6;
    let edgeRingProgress = 1;
    let elapsed = 0;

    let rafId = 0;
    let lastTime = performance.now();
    let inViewport = true;
    let pageVisible = !document.hidden;

    const resetAnimationFrameLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (inViewport && pageVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const currentLayer = activeLayerRef.current;
      const currentSelected = selectedNodeIdRef.current;

      const edgeHighlighted = (idx: number) => {
        const edge = TOPOLOGY_EDGES[idx];
        return (
          currentLayer === 'all' ||
          edge.layer === currentLayer ||
          edge.from === currentSelected ||
          edge.to === currentSelected
        );
      };

      // 1. Animate dashed flow overlays along wires
      for (let i = 0; i < TOPOLOGY_EDGES.length; i += 1) {
        const flowEl = flowRefs.current[i];
        if (!flowEl) continue;
        const cfg = EDGE_FLOW_CONFIG[TOPOLOGY_EDGES[i].layer];
        dashOffsets[i] = (dashOffsets[i] - cfg.speed * dt) % 240;
        flowEl.setAttribute('stroke-dashoffset', dashOffsets[i].toFixed(2));
      }

      // 2. Move glowing data packets along exact SVG path geometry
      for (let i = 0; i < PACKET_SPECS.length; i += 1) {
        const spec = PACKET_SPECS[i];
        const pathEl = pathRefs.current[spec.edgeIndex];
        const glowEl = packetGlowRefs.current[i];
        const coreEl = packetCoreRefs.current[i];
        if (!pathEl || !glowEl || !coreEl) continue;

        let totalLen = 0;
        try {
          totalLen = pathEl.getTotalLength();
        } catch {
          continue;
        }
        if (totalLen <= 1) continue;

        const prev = progress[i];
        let next = prev + spec.speed * dt;
        const edge = TOPOLOGY_EDGES[spec.edgeIndex];

        if (next >= 1) {
          next %= 1;
          // Trigger arrival response at the destination node
          if (edge.to === 'k8s-core') {
            k8sArrivalEnergy = Math.max(k8sArrivalEnergy, 1);
            if (k8sRingProgress >= 0.85) k8sRingProgress = 0;
          } else if (edge.to === 'data-plane') {
            storageArrivalEnergy = Math.max(storageArrivalEnergy, 1);
          } else if (edge.to === 'observability') {
            obsArrivalEnergy = Math.max(obsArrivalEnergy, 0.9);
          }
          if (edge.from === 'iac-gitops') {
            cicdPulseEnergy = Math.max(cicdPulseEnergy, 0.75);
          }
        }
        progress[i] = next;

        const pt = pathEl.getPointAtLength(next * totalLen);
        const edgeAlpha = next < 0.08 ? next / 0.08 : next > 0.92 ? (1 - next) / 0.08 : 1;
        const layerFactor = edgeHighlighted(spec.edgeIndex) ? 1 : 0.22;
        const opacity = edgeAlpha * layerFactor;

        glowEl.setAttribute('cx', pt.x.toFixed(2));
        glowEl.setAttribute('cy', pt.y.toFixed(2));
        glowEl.setAttribute('opacity', (opacity * 0.82).toFixed(3));

        coreEl.setAttribute('cx', pt.x.toFixed(2));
        coreEl.setAttribute('cy', pt.y.toFixed(2));
        coreEl.setAttribute('opacity', (opacity * 0.96).toFixed(3));
      }

      // 3. Decay node arrival energies & run subtle ambient cues
      k8sArrivalEnergy = Math.max(0, k8sArrivalEnergy - dt * 1.45);
      storageArrivalEnergy = Math.max(0, storageArrivalEnergy - dt * 1.25);
      obsArrivalEnergy = Math.max(0, obsArrivalEnergy - dt * 1.3);
      cicdPulseEnergy = Math.max(0, cicdPulseEnergy - dt * 1.1);

      // Kubernetes central breathing glow + arrival border boost + subtle pulse ring
      const k8sBreathing = 0.5 + 0.5 * Math.sin(elapsed * 1.45);
      if (k8sHaloRef.current) {
        const haloOpacity = 0.22 + k8sBreathing * 0.16 + k8sArrivalEnergy * 0.34;
        const haloScale = 1 + k8sBreathing * 0.08 + k8sArrivalEnergy * 0.12;
        k8sHaloRef.current.style.opacity = haloOpacity.toFixed(3);
        k8sHaloRef.current.style.transform = `scale(${haloScale.toFixed(3)})`;
      }
      if (k8sBorderGlowRef.current) {
        k8sBorderGlowRef.current.style.opacity = (
          0.16 +
          k8sBreathing * 0.12 +
          k8sArrivalEnergy * 0.58
        ).toFixed(3);
      }
      if (k8sRingRef.current) {
        if (k8sRingProgress < 1) {
          k8sRingProgress = Math.min(1, k8sRingProgress + dt * 1.05);
          const scale = 1 + k8sRingProgress * 0.52;
          const opacity = (1 - k8sRingProgress) * 0.42;
          k8sRingRef.current.style.transform = `scale(${scale.toFixed(3)})`;
          k8sRingRef.current.style.opacity = opacity.toFixed(3);
        } else {
          k8sRingRef.current.style.opacity = '0';
        }
      }

      // Edge & Ingress occasional calm blue pulse
      edgePulseTimer -= dt;
      if (edgePulseTimer <= 0) {
        edgePulseTimer = 5.4;
        edgeRingProgress = 0;
      }
      if (edgeRingRef.current) {
        if (edgeRingProgress < 1) {
          edgeRingProgress = Math.min(1, edgeRingProgress + dt * 0.72);
          const scale = 1 + edgeRingProgress * 0.48;
          const opacity = (1 - edgeRingProgress) * 0.34;
          edgeRingRef.current.style.transform = `scale(${scale.toFixed(3)})`;
          edgeRingRef.current.style.opacity = opacity.toFixed(3);
        } else {
          edgeRingRef.current.style.opacity = '0';
        }
      }

      // State & Storage arrival cyan glow
      if (storageHaloRef.current) {
        const storageOpacity = 0.08 + storageArrivalEnergy * 0.45;
        storageHaloRef.current.style.opacity = storageOpacity.toFixed(3);
      }

      // CI/CD ambient glow synced softly to dispatch cycles
      if (cicdHaloRef.current) {
        const cicdBreath = 0.5 + 0.5 * Math.sin(elapsed * 1.9 + 1.2);
        cicdHaloRef.current.style.opacity = (0.08 + cicdBreath * 0.08 + cicdPulseEnergy * 0.2).toFixed(3);
      }

      // Telemetry & Ops subtle violet pulse + live micro-waveform
      if (obsHaloRef.current) {
        const obsBreath = 0.5 + 0.5 * Math.sin(elapsed * 1.7 + 2.4);
        obsHaloRef.current.style.opacity = (
          0.12 +
          obsBreath * 0.1 +
          obsArrivalEnergy * 0.38
        ).toFixed(3);
      }
      if (obsWaveRef.current) {
        obsWaveRef.current.setAttribute('d', buildWaveformPath(elapsed));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inViewport = entries.some((entry) => entry.isIntersecting);
          resetAnimationFrameLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(stageEl);
    }

    const handleVisibilityChange = () => {
      pageVisible = !document.hidden;
      resetAnimationFrameLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resetAnimationFrameLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion, stageSize.w, stageSize.h]);

  const selectedNode =
    TOPOLOGY_NODES.find((node) => node.id === selectedNodeId) ?? TOPOLOGY_NODES[0];

  const isNodeHighlighted = (node: TopologyNode) =>
    activeLayer === 'all' || node.layer === activeLayer || node.id === selectedNodeId;

  const isEdgeHighlighted = (layer: Exclude<TopologyLayer, 'all'>, from: string, to: string) =>
    activeLayer === 'all' ||
    layer === activeLayer ||
    from === selectedNodeId ||
    to === selectedNodeId;

  const SelectedIcon = NODE_ICONS[selectedNode.id] ?? ShieldCheck;
  const stateMeta = STATE_LABELS[selectedNode.state];
  const hasMeasuredSvg = stageSize.w > 0 && stageSize.h > 0;

  return (
    <div className="ops-glass flex flex-col overflow-hidden rounded-xl">
      {/* Viewport toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Layers className="h-4 w-4 text-sky-400 shrink-0" />
          <span className="font-medium text-slate-100 whitespace-nowrap">
            Cloud Topology Preview
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="hidden sm:inline text-slate-400 whitespace-nowrap">
            2D schematic · Three.js slot ready
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter topology layers"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-950/80 p-1 border border-slate-400/10"
        >
          {LAYER_TABS.map((tab) => {
            const active = activeLayer === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveLayer(tab.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Central interactive schematic stage (future Three.js canvas mount) */}
      <div
        ref={stageRef}
        className="relative min-h-[300px] sm:min-h-[340px] w-full overflow-hidden bg-[#060a14]"
      >
        {!imageError ? (
          <img
            src={MEDIA_ASSETS.topologyBackdrop}
            alt="Isometric dark cloud data center floorplan backdrop"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
        ) : (
          <div className="absolute inset-0 ops-grid-surface bg-gradient-to-br from-[#070d1c] via-[#050811] to-[#0b1024]" />
        )}

        {/* Measured contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#050811]/70 via-[#050811]/55 to-[#050811]/88"
        />
        <div aria-hidden="true" className="absolute inset-0 ops-grid-surface opacity-60" />

        {/* Interactive SVG connection wires, dashed overlays & animated data packets */}
        <svg
          viewBox={hasMeasuredSvg ? `0 0 ${stageSize.w} ${stageSize.h}` : '0 0 100 100'}
          preserveAspectRatio={hasMeasuredSvg ? 'xMidYMid meet' : 'none'}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <radialGradient id="packet-glow-cyan">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#06b6d4" stopOpacity="0.52" />
              <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="packet-glow-blue">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.52" />
              <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="packet-glow-violet">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#8b5cf6" stopOpacity="0.52" />
              <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Base structural wires + animated dashed overlays */}
          {edgeGeometry.map((item, idx) => {
            if (!item) return null;
            const { edge, d } = item;
            const highlighted = isEdgeHighlighted(edge.layer, edge.from, edge.to);
            const flowCfg = EDGE_FLOW_CONFIG[edge.layer];
            const baseStrokeWidth = hasMeasuredSvg
              ? highlighted
                ? 1.4
                : 1
              : highlighted
              ? 0.5
              : 0.3;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                {/* Base quiet wire for depth */}
                <path
                  ref={(el) => {
                    pathRefs.current[idx] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke={highlighted ? LAYER_STROKE[edge.layer] : '#475569'}
                  strokeWidth={baseStrokeWidth}
                  strokeOpacity={highlighted ? flowCfg.baseOpacity : 0.16}
                  strokeDasharray={
                    edge.layer === 'cicd'
                      ? hasMeasuredSvg
                        ? '4 6'
                        : '1.8 1.2'
                      : undefined
                  }
                  strokeLinecap="round"
                />

                {/* Layered animated dashed flow overlay */}
                {hasMeasuredSvg && !reducedMotion && (
                  <path
                    ref={(el) => {
                      flowRefs.current[idx] = el;
                    }}
                    d={d}
                    fill="none"
                    stroke={LAYER_STROKE[edge.layer]}
                    strokeWidth={highlighted ? 1.55 : 0.9}
                    strokeOpacity={highlighted ? flowCfg.flowOpacity : 0.14}
                    strokeDasharray={flowCfg.dashArray}
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}

          {/* Moving data packets with smooth bloom-like radial glow */}
          {hasMeasuredSvg && !reducedMotion && (
            <g>
              {PACKET_SPECS.map((spec, idx) => (
                <g key={spec.id}>
                  <circle
                    ref={(el) => {
                      packetGlowRefs.current[idx] = el;
                    }}
                    r={spec.glowRadius}
                    fill={`url(#packet-glow-${spec.tone})`}
                    opacity="0"
                    cx="0"
                    cy="0"
                  />
                  <circle
                    ref={(el) => {
                      packetCoreRefs.current[idx] = el;
                    }}
                    r={spec.coreRadius}
                    fill={PACKET_CORE_COLOR[spec.tone]}
                    opacity="0"
                    cx="0"
                    cy="0"
                  />
                </g>
              ))}
            </g>
          )}
        </svg>

        {/* Interactive topology nodes with subtle domain-native ambient states */}
        {TOPOLOGY_NODES.map((node) => {
          const Icon = NODE_ICONS[node.id] ?? Box;
          const isSelected = node.id === selectedNodeId;
          const highlighted = isNodeHighlighted(node);
          const isK8s = node.id === 'k8s-core';
          const isEdge = node.id === 'edge-gateway';
          const isStorage = node.id === 'data-plane';
          const isObs = node.id === 'observability';
          const isCicd = node.id === 'iac-gitops';

          return (
            <div
              key={node.id}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute ${isSelected ? 'z-20' : 'z-10'}`}
            >
              {/* Kubernetes breathing ambient glow & arrival pulse ring */}
              {isK8s && !reducedMotion && (
                <>
                  <div
                    ref={k8sHaloRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(56,189,248,0.08)_55%,transparent_75%)] opacity-25"
                  />
                  <div
                    ref={k8sRingRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-0.5 rounded-lg border border-cyan-400/55 opacity-0"
                  />
                </>
              )}

              {/* Edge occasional blue pulse ring */}
              {isEdge && !reducedMotion && (
                <div
                  ref={edgeRingRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-0.5 rounded-lg border border-sky-400/50 opacity-0"
                />
              )}

              {/* State & Storage arrival cyan glow */}
              {isStorage && !reducedMotion && (
                <div
                  ref={storageHaloRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-xl bg-[radial-gradient(circle,rgba(34,211,238,0.32)_0%,transparent_70%)] opacity-10"
                />
              )}

              {/* CI/CD subtle cyan ambient halo */}
              {isCicd && !reducedMotion && (
                <div
                  ref={cicdHaloRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 rounded-xl bg-[radial-gradient(circle,rgba(6,182,212,0.24)_0%,transparent_72%)] opacity-10"
                />
              )}

              {/* Telemetry & Ops subtle violet glow */}
              {isObs && !reducedMotion && (
                <div
                  ref={obsHaloRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-xl bg-[radial-gradient(circle,rgba(139,92,246,0.3)_0%,transparent_72%)] opacity-15"
                />
              )}

              <button
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={isSelected}
                className={`relative flex flex-col items-center gap-1.5 rounded-lg border px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-center transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-sky-400/70 bg-[#0b152a]/95 text-white shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                    : highlighted
                    ? 'border-slate-400/25 bg-[#080f1e]/90 text-slate-200 hover:border-sky-400/45 hover:bg-[#0d1830]/95'
                    : 'border-slate-500/15 bg-[#060b16]/75 text-slate-500 opacity-55 hover:opacity-90'
                }`}
              >
                {/* Arrival border intensification overlay for Kubernetes */}
                {isK8s && !reducedMotion && (
                  <div
                    ref={k8sBorderGlowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-lg border border-cyan-300/80 shadow-[0_0_20px_rgba(34,211,238,0.38)] opacity-20"
                  />
                )}

                <div className="relative flex items-center gap-1.5">
                  <Icon
                    className={`h-4 w-4 ${
                      isSelected
                        ? 'text-sky-300'
                        : node.layer === 'observability'
                        ? 'text-violet-300'
                        : node.layer === 'cicd'
                        ? 'text-cyan-300'
                        : 'text-blue-300'
                    }`}
                  />
                  {/* Telemetry subtle violet waveform */}
                  {isObs && (
                    <svg
                      viewBox="0 0 26 8"
                      width="26"
                      height="8"
                      aria-hidden="true"
                      className="hidden sm:block opacity-85"
                    >
                      <path
                        ref={obsWaveRef}
                        d={buildWaveformPath(0)}
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>

                <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">
                  {node.label}
                </span>
              </button>
            </div>
          );
        })}

        {/* Quiet corner caption explaining the future 3D slot */}
        <div className="pointer-events-none absolute left-4 bottom-3 right-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Select any node to inspect blueprint layer</span>
          <span className="hidden sm:inline">Future 3D canvas: Three.js / WebGL</span>
        </div>
      </div>

      {/* Selected node inspection panel */}
      <div className="border-t border-slate-400/15 bg-[#070c18]/90 px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <SelectedIcon className="h-3.5 w-3.5 text-sky-400 shrink-0" />
              <span className="font-semibold text-slate-100">{selectedNode.label}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">{selectedNode.role}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className={`font-mono ${stateMeta.className}`}>{stateMeta.text}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{selectedNode.summary}</p>
          </div>

          <div className="sm:text-right shrink-0">
            <p className="text-[11px] font-mono text-slate-500">Planned components</p>
            <p className="mt-1 text-xs text-slate-300">
              {selectedNode.components.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
