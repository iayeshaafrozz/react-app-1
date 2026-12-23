import './App.css'

const stages = ['Checkout', 'Test', 'Build', 'Push', 'Deploy']

export default function App() {
  return (
    <>
      <div className="blob one" />
      <div className="blob two" />
      <main className="wrap">
        <section className="card">
          <div className="badge">
            <i className="dot" />
            Live on Docker
          </div>
          <h1>Rayyan CI/CD Demo v3</h1>
          <p className="sub">Automated with Jenkins, Docker and React</p>

          <div className="pipeline">
            {stages.map((s, i) => (
              <div className="stage" key={s} style={{ animationDelay: `${0.4 + i * 0.15}s` }}>
                <span>✓</span>
                {s}
              </div>
            ))}
          </div>

          <div className="footer">
            <span>24SP-004-CS</span>
            <span>Deployed by Jenkins</span>
            <span>Served by Nginx</span>
          </div>
        </section>
      </main>
    </>
  )
}
