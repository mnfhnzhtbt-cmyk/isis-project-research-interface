import { EvidenceStamp } from "../components/EvidenceStamp";
import { nodes } from "../data/nodes";

const phases = nodes.filter((node) => node.type === "perfume-function");

export function PerfumeLabPage() {
  return (
    <main className="document-page lab-page">
      <header className="page-intro page-intro--lab">
        <span>PERFUME LAB / DRAMATURGY / FORMULATION SCORE</span>
        <h1>Form moves through matter.</h1>
        <p>The perfume develops as a sequence of material operations. Each phase carries a declared relationship to historical evidence and artistic translation.</p>
      </header>

      <section className="phase-score">
        <div className="phase-score__axis" aria-hidden="true"><span>0:00</span><i /><span>SKIN + 12H</span></div>
        {phases.map((phase, index) => (
          <article className="phase-card" key={phase.id}>
            <div className="phase-card__number">0{index + 1}</div>
            <div className="phase-card__content">
              <span>{phase.subtitle}</span>
              <h2>{phase.title}</h2>
              <p>{phase.summary}</p>
              <div className="capsules">{phase.materials.map((material) => <span key={material}>{material}</span>)}</div>
            </div>
            <div className="phase-card__function">
              <h3>Olfactory instruction</h3>
              <p>{phase.perfumeFunction}</p>
              <div className="stamp-row">{phase.evidenceStatus.map((status) => <EvidenceStamp key={status} status={status} />)}</div>
            </div>
          </article>
        ))}
      </section>

      <section className="formula-brief">
        <div><span>FORMULATION RULE / 01</span><h2>Material specificity</h2><p>Resin identities, oil bases and waxes remain named. A generic incense effect would erase the research value of the formula.</p></div>
        <div><span>FORMULATION RULE / 02</span><h2>Temporal legibility</h2><p>The transitions need to register on skin: separation, coating, opening, emergence and held drydown.</p></div>
        <div><span>FORMULATION RULE / 03</span><h2>Safety record</h2><p>Every concentrate requires IFRA-aware formulation, allergen documentation, patch guidance and a separate protocol for guided practice.</p></div>
      </section>
    </main>
  );
}
