import type { EvidenceStatus } from "../data/types";

export function EvidenceStamp({ status }: { status: EvidenceStatus }) {
  return <span className={`evidence evidence--${status.toLowerCase().replaceAll(" ", "-")}`}>{status}</span>;
}
