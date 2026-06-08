import { useMemo, useState } from "react";
import type { KnowledgeEdge, KnowledgeNode } from "../data/types";

const nodeWidth = (node: KnowledgeNode) => node.type === "core" ? 230 : node.type === "source" ? 130 : 158;
const nodeHeight = (node: KnowledgeNode) => node.type === "core" ? 88 : node.type === "source" ? 58 : 72;
const clusterMarkers = [
  ["MYTH ENGINE", 250, 145],
  ["RITUAL PROTOCOLS", 135, 440],
  ["MONUMENTS", 120, 705],
  ["TEXTS", 660, 650],
  ["AROMATIC MATTER", 930, 675],
  ["PERFUME LAB", 1290, 690],
  ["HEALING / HYPNOSIS", 930, 180],
  ["ARCHIVE / SOURCES", 760, 45],
] as const;

export function Graph({
  nodes,
  edges,
  selectedId,
  onSelect,
}: {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const byId = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  const visibleEdges = edges.filter((edge) => byId.has(edge.from) && byId.has(edge.to));
  const related = new Set(
    visibleEdges
      .filter((edge) => edge.from === selectedId || edge.to === selectedId)
      .flatMap((edge) => [edge.from, edge.to]),
  );

  return (
    <div className="graph-shell">
      <div className="graph-tools">
        <button onClick={() => setZoom((value) => Math.max(0.7, value - 0.1))} aria-label="Zoom out">−</button>
        <span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom((value) => Math.min(1.5, value + 0.1))} aria-label="Zoom in">+</button>
        <button onClick={() => setZoom(1)}>RESET</button>
      </div>
      <div className="graph-scroll">
        <svg
          className="graph"
          viewBox="80 20 1500 1020"
          style={{ width: `${zoom * 100}%`, minWidth: `${zoom * 1180}px` }}
          aria-label="Interactive research map"
        >
          <defs>
            <filter id="soft-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g className="graph__grid" aria-hidden="true">
            {Array.from({ length: 17 }, (_, index) => <line key={`v${index}`} x1={index * 100} y1="0" x2={index * 100} y2="1100" />)}
            {Array.from({ length: 12 }, (_, index) => <line key={`h${index}`} x1="0" y1={index * 100} x2="1700" y2={index * 100} />)}
          </g>
          <g className="graph__cluster-labels" aria-hidden="true">
            {clusterMarkers.map(([label, x, y]) => <text key={label} x={x} y={y}>{label}</text>)}
          </g>

          <g className="graph__edges">
            {visibleEdges.map((edge) => {
              const from = byId.get(edge.from)!;
              const to = byId.get(edge.to)!;
              const active = selectedId === edge.from || selectedId === edge.to;
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              const curve = `M ${from.x} ${from.y} Q ${midX + (to.y - from.y) * 0.06} ${midY - (to.x - from.x) * 0.06} ${to.x} ${to.y}`;
              return (
                <g key={`${edge.from}-${edge.to}-${edge.label}`} className={`edge edge--${edge.relationType} ${active ? "is-active" : ""}`}>
                  <path d={curve} />
                  <path className="edge__hit" d={curve} />
                  <text x={midX} y={midY}>{edge.label}</text>
                </g>
              );
            })}
          </g>

          <g className="graph__nodes">
            {nodes.map((node, index) => {
              const width = nodeWidth(node);
              const height = nodeHeight(node);
              const selected = selectedId === node.id;
              const connected = related.has(node.id) && !selected;
              return (
                <foreignObject
                  key={node.id}
                  x={node.x - width / 2}
                  y={node.y - height / 2}
                  width={width}
                  height={height}
                  className={`graph-node-wrap ${selected ? "is-selected" : ""} ${connected ? "is-connected" : ""}`}
                >
                  <button
                    className={`graph-node graph-node--${node.type}`}
                    onClick={() => onSelect(node.id)}
                    title={`${node.title}: ${node.summary}`}
                  >
                    <span className="graph-node__index">{String(index + 1).padStart(2, "0")} / {node.type}</span>
                    <strong>{node.title}</strong>
                    {node.type !== "source" && <span>{node.subtitle}</span>}
                  </button>
                </foreignObject>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
