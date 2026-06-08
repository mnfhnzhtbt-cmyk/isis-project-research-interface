import { nodes } from "./nodes";
import type { KnowledgeEdge } from "./types";

const coreEdges: KnowledgeEdge[] = [
  { from: "isis-procedure", to: "isis", label: "procedural reading", relationType: "interpretive" },
  { from: "isis-procedure", to: "body-reassembly", label: "restore form", relationType: "interpretive" },
  { from: "isis-procedure", to: "first-embalming", label: "treat matter", relationType: "material" },
  { from: "isis-procedure", to: "perfume-phase-breath", label: "return breath", relationType: "translation" },
  { from: "isis-procedure", to: "heart-scarab", label: "protect heart", relationType: "interpretive" },
  { from: "isis-procedure", to: "perfume-phase-future", label: "carry future", relationType: "translation" },
  { from: "isis-procedure", to: "olfactory-anchor", label: "guided cue", relationType: "ethical" },
  { from: "isis", to: "osiris", label: "restoration tradition", relationType: "textual" },
  { from: "isis", to: "horus-child", label: "mother / protector", relationType: "textual" },
  { from: "isis", to: "secret-name-ra", label: "ritual knowledge", relationType: "textual" },
  { from: "isis", to: "philae", label: "cult centre", relationType: "ritual" },
  { from: "osiris", to: "khoiak", label: "material regeneration", relationType: "ritual" },
  { from: "osiris", to: "abydos", label: "cult centre", relationType: "ritual" },
  { from: "osiris", to: "bige-abaton", label: "sacred geography", relationType: "ritual" },
  { from: "horus-child", to: "metternich-stela", label: "image + spells", relationType: "textual" },
  { from: "body-reassembly", to: "perfume-phase-fragmentation", label: "compositional score", relationType: "translation" },
  { from: "first-embalming", to: "pistacia", label: "identified material class", relationType: "material" },
  { from: "first-embalming", to: "beeswax", label: "identified material", relationType: "material" },
  { from: "first-embalming", to: "perfume-phase-unction", label: "material translation", relationType: "translation" },
  { from: "khoiak", to: "perfume-phase-future", label: "grain emergence", relationType: "translation" },
  { from: "heart-scarab", to: "book-of-dead", label: "chapter 30", relationType: "textual" },
  { from: "heart-scarab", to: "perfume-phase-amulet", label: "wearable metaphor", relationType: "translation" },
  { from: "philae", to: "bige-abaton", label: "ritual geography", relationType: "ritual" },
  { from: "philae", to: "philae-hymns", label: "temple corpus", relationType: "textual" },
  { from: "myrrh", to: "perfume-phase-unction", label: "bitter resin axis", relationType: "translation" },
  { from: "frankincense", to: "perfume-phase-breath", label: "smoke / air", relationType: "translation" },
  { from: "blue-lotus", to: "perfume-phase-future", label: "aquatic floral image", relationType: "translation" },
  { from: "perfume-phase-fragmentation", to: "perfume-phase-unction", label: "phase transition", relationType: "translation" },
  { from: "perfume-phase-unction", to: "perfume-phase-breath", label: "phase transition", relationType: "translation" },
  { from: "perfume-phase-breath", to: "perfume-phase-future", label: "phase transition", relationType: "translation" },
  { from: "perfume-phase-future", to: "perfume-phase-amulet", label: "phase transition", relationType: "translation" },
  { from: "perfume-phase-amulet", to: "olfactory-anchor", label: "repeated cue", relationType: "ethical" },
  { from: "secret-name-ra", to: "name-as-protocol", label: "contemporary hypothesis", relationType: "interpretive" },
  { from: "name-as-protocol", to: "olfactory-anchor", label: "guided prompt", relationType: "ethical" },
  { from: "olfactory-anchor", to: "protected-sleep", label: "bounded practice", relationType: "ethical" },
];

const sourceEdges: KnowledgeEdge[] = nodes.flatMap((node) =>
  node.type === "source"
    ? []
    : node.sources.map((sourceId) => ({
        from: node.id,
        to: sourceId,
        label: "cited by",
        relationType: "source" as const,
      })),
);

export const edges = [...coreEdges, ...sourceEdges];
