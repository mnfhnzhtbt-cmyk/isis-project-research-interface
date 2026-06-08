# ISIS PROJECT / Research Interface

An expandable React + TypeScript research environment for the ISIS PROJECT. The interface connects Egyptology, monuments, texts, archaeochemistry, aromatic materials, perfume dramaturgy and a bounded guided-practice layer.

## Run locally

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

No API keys are required. System fonts and local project data keep the core interface operational without third-party services.

## Routes

- `/` — interactive mind map, cluster filters, search and node inspector
- `/archive` — source records and full knowledge index
- `/perfume-lab` — five-phase perfume dramaturgy
- `/method` — evidence legend, claim audit and research ethics

## Data architecture

`src/data/nodes.ts` contains the knowledge nodes. Each node stores:

```ts
{
  id,
  title,
  subtitle,
  type,
  cluster,
  x,
  y,
  summary,
  evidenceStatus,
  perfumeFunction,
  body,
  auditNote,
  sources,
  relatedNodeIds,
  materials,
  visualKeywords
}
```

`src/data/edges.ts` contains labelled relationships. Relationship types distinguish textual, material, ritual, interpretive, translation, ethical and source links.

`src/data/sources.ts` contains the external archive. Each source includes scope, reading limits, publisher, discipline, year, authority label and URL.

## Evidence policy

The project treats knowledge status as interface data. Historical claims, analytical findings, interpretation, perfumery translation and artistic speculation remain visibly labelled.

Current high-priority audit decisions:

- The complete reassembly story belongs to a long and changing textual tradition. Specific claims require a named corpus.
- “First embalming” functions as a mythic designation. Historical embalming materials require context-specific archaeochemical evidence.
- `antiu` should not receive an automatic translation as myrrh. The Saqqara workshop analysis identified a conifer-based mixture in that context.
- Heart scarabs commonly relate to Book of the Dead chapter 30 and were placed over or near the retained physical heart.
- Authentic blue water lily extracts analysed in a 2023 study contained virtually no apomorphine or nuciferine. Psychoactive claims remain weak.
- Odor can act as a vivid memory cue. This supports careful anchor language and requires awareness of distressing recall.
- Clinical hypnosis evidence is condition-specific. Practitioner competence, consent, exit procedures and referral pathways remain essential.

## Adding research

1. Add the source to `src/data/sources.ts`, including its scope and limits.
2. Add or update a node in `src/data/nodes.ts`.
3. Attach one or more evidence statuses and source IDs.
4. Write an `auditNote` that states the boundary of the claim.
5. Add relationships in `src/data/edges.ts`.
6. Choose coordinates that preserve cluster readability.

Future image components should keep credit, rights, object number and citation attached to every image. Placeholder guidance is included in the Method page.
