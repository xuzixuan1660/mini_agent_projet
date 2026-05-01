import Link from "next/link";
import { architectureNotes } from "@/lib/content";

export default function ArchitecturePage() {
  return (
    <main className="shell">
      <section className="card section">
        <h1>Architecture notes</h1>
        <p>
          Keep the first version simple: page-level storage, retrieval-based answering,
          and structured outputs for predictable rendering.
        </p>
        <div className="actions" style={{ marginTop: 18 }}>
          <Link className="button" href="/">
            Back to home
          </Link>
        </div>
      </section>

      <section className="card section">
        <h2>Flow</h2>
        <ol className="timeline">
          {architectureNotes.flow.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="card section">
        <h2>Data model</h2>
        <div className="three-up">
          {architectureNotes.dataModel.map((item) => (
            <article className="feature" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card section">
        <h2>Agent tools</h2>
        <ol className="timeline">
          {architectureNotes.tools.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
