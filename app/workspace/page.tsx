const mockOutput = {
  sourceText: "Gradient descent is an iterative optimization algorithm.",
  translationZh: "梯度下降是一种迭代优化算法。",
  simpleExplanationZh: "它会一步一步调整参数，让模型的误差慢慢变小。",
  keyTerms: [
    {
      term: "gradient descent",
      translation: "梯度下降",
      explanation: "根据损失函数的梯度方向更新参数的方法。"
    }
  ],
  importantPoints: [
    "The algorithm updates parameters repeatedly.",
    "The objective is to minimize the loss function."
  ],
  possibleConfusions: [
    "Learning rate that is too large may cause divergence.",
    "Local minima and saddle points can affect convergence."
  ],
  citedPages: [12]
};

export default function WorkspacePage() {
  return (
    <main className="shell">
      <section className="card section">
        <h1>Workspace preview</h1>
        <p>
          This page is a placeholder for the real document workspace. It shows the target
          response shape for translation and explanation mode.
        </p>
      </section>

      <section className="card section">
        <h2>Example output</h2>
        <div className="workspace">
          <div className="workspace-column">
            <h3>Source and translation</h3>
            <p>{mockOutput.sourceText}</p>
            <p>{mockOutput.translationZh}</p>
          </div>
          <div className="workspace-column">
            <h3>Student explanation</h3>
            <p>{mockOutput.simpleExplanationZh}</p>
            <div className="badge-list">
              {mockOutput.citedPages.map((page) => (
                <span className="badge" key={page}>
                  Page {page}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card section">
        <h2>Key terms</h2>
        <div className="three-up">
          {mockOutput.keyTerms.map((term) => (
            <article className="feature" key={term.term}>
              <h3>{term.term}</h3>
              <p>{term.translation}</p>
              <p>{term.explanation}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
