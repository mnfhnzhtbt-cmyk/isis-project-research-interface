import { EvidenceStamp } from "../components/EvidenceStamp";
import type { EvidenceStatus } from "../data/types";

const statuses: Array<[EvidenceStatus, string]> = [
  ["FACT", "A stable descriptive statement supported by the cited institutional or scholarly record."],
  ["TEXTUAL SOURCE", "A claim grounded in an ancient text, translation or textual corpus."],
  ["ARCHAEOLOGICAL SOURCE", "A claim grounded in a site, object or archaeological context."],
  ["CHEMICAL EVIDENCE", "A material identification produced through analytical methods in a specified sample."],
  ["HISTORICAL SOURCE", "A historically attested material or practice requiring context-specific interpretation."],
  ["SCIENTIFIC CONTEXT", "A current research frame that supports careful use without guaranteeing an outcome."],
  ["INTERPRETATION", "A declared reading that connects historical material to the project's thesis."],
  ["PERFUMERY TRANSLATION", "A compositional decision derived from evidence or interpretation."],
  ["ARTISTIC SPECULATION", "A generative proposition carrying a visible uncertainty label."],
  ["ETHICAL STATEMENT", "A boundary governing claims, safety, consent and scope."],
];

const audit = [
  ["Osiris reassembly", "Textual tradition + interpretation", "Present as a long, changing mythic complex. Cite the exact corpus when making a specific claim."],
  ["First embalming", "Mythic designation", "Use ‘mythic embalming / ritual resonance’ in research-facing copy."],
  ["Antiu = myrrh", "Translation problem", "Saqqara vessel analysis identifies antiu there as a conifer-based mixture."],
  ["Blue water lily psychoactivity", "Unsupported / weak", "Use aquatic and emergence symbolism. Exclude pharmacological promises."],
  ["Heart scarab", "Object + textual source", "Connect with chapter 30. State its placement over or near the retained heart."],
  ["Perfume for trauma", "Prohibited medical claim", "Describe a sensory cue, ritual object and optional anchor inside a guided practice."],
  ["Clinical hypnosis", "Condition-specific evidence", "Use trained facilitation, informed consent, clear exit procedures and appropriate referral."],
];

export function MethodPage() {
  return (
    <main className="document-page method-page">
      <header className="page-intro">
        <span>METHOD / KNOWLEDGE STATUS / RESEARCH ETHICS</span>
        <h1>Keep evidence visible.</h1>
        <p>The interface separates source, inference, translation and speculation so poetic force can remain accountable.</p>
      </header>

      <section className="method-grid">
        <div className="legend-panel">
          <div className="section-heading"><h2>Evidence legend</h2><span>10 states</span></div>
          {statuses.map(([status, description]) => (
            <article key={status}><EvidenceStamp status={status} /><p>{description}</p></article>
          ))}
        </div>

        <aside className="ethics-panel">
          <span>RESEARCH ETHICS / ACTIVE BOUNDARY</span>
          <h2>Scent as cue, ritual object and sensory anchor.</h2>
          <p>The perfume makes no claim to cure trauma. Odor can evoke vivid and emotional memories, including distressing memories. Participation requires consent, user control, material safety and an easy exit from any guided practice.</p>
          <p>Clinical hypnosis belongs within practitioner competence and condition-specific evidence. The project should maintain referral pathways for mental-health and medical care.</p>
          <div className="ethics-panel__footer">Reviewed against olfactory-memory literature and a 2024 overview of hypnosis meta-analyses.</div>
        </aside>
      </section>

      <section className="audit-table">
        <div className="section-heading"><h2>Claim audit</h2><span>Current research decisions</span></div>
        {audit.map(([claim, status, action], index) => (
          <article key={claim}>
            <span>A.{String(index + 1).padStart(2, "0")}</span>
            <h3>{claim}</h3>
            <b>{status}</b>
            <p>{action}</p>
          </article>
        ))}
      </section>

      <section className="future-media">
        <span>FUTURE ARCHIVE LAYERS</span>
        <p>Reserved fields: museum object photography, excavation plans, temple inscriptions, chromatograms, formula trials, safety sheets and practitioner protocol versions.</p>
        {/* Future media components should keep rights, credit, object number and citation attached to every image. */}
      </section>
    </main>
  );
}
