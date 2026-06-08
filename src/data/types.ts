export type NodeType =
  | "core"
  | "deity"
  | "symbol"
  | "ritual"
  | "ritual-object"
  | "myth"
  | "monument"
  | "text"
  | "object"
  | "material"
  | "perfume-function"
  | "healing-practice"
  | "hypothesis"
  | "source";

export type EvidenceStatus =
  | "FACT"
  | "TEXTUAL SOURCE"
  | "ARCHAEOLOGICAL SOURCE"
  | "CHEMICAL EVIDENCE"
  | "HISTORICAL SOURCE"
  | "SCIENTIFIC CONTEXT"
  | "INTERPRETATION"
  | "PERFUMERY TRANSLATION"
  | "ARTISTIC SPECULATION"
  | "ETHICAL STATEMENT";

export type KnowledgeNode = {
  id: string;
  title: string;
  subtitle: string;
  type: NodeType;
  cluster: string;
  x: number;
  y: number;
  summary: string;
  evidenceStatus: EvidenceStatus[];
  perfumeFunction: string;
  body: string;
  auditNote: string;
  sources: string[];
  relatedNodeIds: string[];
  materials: string[];
  visualKeywords: string[];
};

export type KnowledgeEdge = {
  from: string;
  to: string;
  label: string;
  relationType:
    | "textual"
    | "material"
    | "ritual"
    | "interpretive"
    | "translation"
    | "ethical"
    | "source";
};

export type ArchiveSource = {
  id: string;
  title: string;
  publisher: string;
  year: string;
  discipline: string;
  url: string;
  scope: string;
  limits: string;
  authority: "PRIMARY / INSTITUTIONAL" | "PEER REVIEWED" | "SCHOLARLY TRANSLATION";
};
