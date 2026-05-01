import Link from "next/link";
import { mvpSpec } from "@/lib/content";

export default function SpecPage() {
  return (
    <main className="shell">
      <section className="card section">
        <h1>{mvpSpec.title}</h1>
        <p>{mvpSpec.summary}</p>
        <div className="actions" style={{ marginTop: 18 }}>
          <Link className="button" href="/">
            Back to home
          </Link>
        </div>
      </section>

      <section className="card section">
        <h2>Scope</h2>
        <div className="three-up">
          <article className="feature">
            <h3>User</h3>
            <p>{mvpSpec.user}</p>
          </article>
          <article className="feature">
            <h3>Input</h3>
            <p>{mvpSpec.input}</p>
          </article>
          <article className="feature">
            <h3>Output</h3>
            <p>{mvpSpec.output}</p>
          </article>
        </div>
      </section>

      <section className="card section">
        <h2>Success criteria</h2>
        <ol className="timeline">
          {mvpSpec.successCriteria.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="card section">
        <h2>Out of scope</h2>
        <ol className="timeline">
          {mvpSpec.outOfScope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
