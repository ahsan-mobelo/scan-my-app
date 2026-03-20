import { useMemo, useState } from 'react'
import './App.css'

const seedScans = [
  {
    id: 's-1001',
    name: 'Homepage Accessibility',
    owner: 'A. Patel',
    status: 'running',
    date: '2026-03-19',
    summary: 'Crawled 12 routes. Found 14 issues.',
  },
  {
    id: 's-1002',
    name: 'Checkout Performance',
    owner: 'M. Nguyen',
    status: 'queued',
    date: '2026-03-20',
    summary: 'Waiting for workers. Target: p75 < 1.5s.',
  },
  {
    id: 's-1003',
    name: 'Security Headers',
    owner: 'S. Rivera',
    status: 'passed',
    date: '2026-03-18',
    summary: 'All required security headers detected.',
  },
  {
    id: 's-1004',
    name: 'SEO Quick Check',
    owner: 'J. Chen',
    status: 'failed',
    date: '2026-03-20',
    summary: 'Missing title/description in 3 pages.',
  },
  {
    id: 's-1005',
    name: 'Design Consistency',
    owner: 'R. Kim',
    status: 'passed',
    date: '2026-03-17',
    summary: 'Detected 2 misaligned components.',
  },
]

function prettyStatus(status) {
  switch (status) {
    case 'running':
      return 'Running'
    case 'queued':
      return 'Queued'
    case 'passed':
      return 'Passed'
    case 'failed':
      return 'Failed'
    default:
      return status
  }
}

export default function App() {
  const [query, setQuery] = useState('')
  const [scans, setScans] = useState(seedScans)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return scans
    return scans.filter((s) => {
      const haystack = `${s.name} ${s.owner} ${s.id} ${s.status}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [query, scans])

  const runScan = () => {
    const statuses = ['queued', 'running']
    const nextStatus = statuses[Math.floor(Math.random() * statuses.length)]
    const nextId = `s-${1000 + scans.length + Math.floor(Math.random() * 20)}`
    setScans((prev) => [
      {
        id: nextId,
        name: 'New Scan (Test)',
        owner: 'You',
        status: nextStatus,
        date: '2026-03-20',
        summary: nextStatus === 'running' ? 'Workers started crawling...' : 'Waiting for workers...',
      },
      ...prev,
    ])
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="logoMark" aria-hidden="true" />
          <div className="brandText">
            <div className="title">Scan Manager</div>
            <div className="subtitle">{scans.length} scans</div>
          </div>
        </div>
        <div className="topActions">
          <button className="primaryBtn" onClick={runScan}>
            Run scan
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="sideSection">Navigation</div>
          <nav className="sideNav" aria-label="Sidebar">
            <a className="sideLink active" href="#">
              Queue
            </a>
            <a className="sideLink" href="#">
              Reports
            </a>
            <a className="sideLink" href="#">
              Settings
            </a>
          </nav>

          <div className="sideSection">Filters</div>
          <div className="sideHint">Try searching “passed”.</div>
        </aside>

        <main className="content">
          <section className="panel">
            <div className="panelHeader">
              <h2 className="panelTitle">Queue</h2>
              <input
                className="searchInput"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search scans..."
              />
            </div>

            <div className="cardsRow" aria-label="Scan cards">
              {filtered.length === 0 ? (
                <div className="emptyState">No results.</div>
              ) : (
                filtered.map((s) => (
                  <article className={`card status-${s.status}`} key={s.id}>
                    <div className="cardTop">
                      <div className="cardName">{s.name}</div>
                      <div className="pill">{prettyStatus(s.status)}</div>
                    </div>
                    <div className="cardMeta">
                      <span className="metaItem">{s.owner}</span>
                      <span className="metaDot" aria-hidden="true">
                        •
                      </span>
                      <span className="metaItem">{s.date}</span>
                    </div>
                    <div className="cardSummary">{s.summary}</div>
                    <button className="ghostBtn" type="button">
                      View
                    </button>
                  </article>
                ))
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
