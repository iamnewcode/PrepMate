import { TOPICS } from '../App'
import { TrendingUp, CheckCircle, RefreshCw, XCircle, Zap } from 'lucide-react'

const StatCard = ({ label, value, color, icon }) => (
  <div style={{
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px 24px',
    display: 'flex', alignItems: 'center', gap: 16,
  }}>
    <div style={{ fontSize: 28, color }}>{icon}</div>
    <div>
      <p style={{ fontSize: 28, fontWeight: 700, color }}>{value}</p>
      <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{label}</p>
    </div>
  </div>
)

export default function Dashboard({ problems, onNavigate }) {
  const total = problems.length
  const solved = problems.filter(p => p.status === 'Solved').length
  const revisit = problems.filter(p => p.status === 'Revisit').length
  const unsolved = problems.filter(p => p.status === 'Unsolved').length
  const easy = problems.filter(p => p.difficulty === 'Easy' && p.status === 'Solved').length
  const medium = problems.filter(p => p.difficulty === 'Medium' && p.status === 'Solved').length
  const hard = problems.filter(p => p.difficulty === 'Hard' && p.status === 'Solved').length

  // Topic breakdown
  const topicStats = TOPICS.map(topic => {
    const topicProbs = problems.filter(p => p.topic === topic)
    const topicSolved = topicProbs.filter(p => p.status === 'Solved').length
    return { topic, total: topicProbs.length, solved: topicSolved }
  }).filter(t => t.total > 0).sort((a, b) => b.total - a.total)

  // Weak topics = solved % < 50
  const weakTopics = topicStats.filter(t => t.total >= 2 && (t.solved / t.total) < 0.5)

  const pct = total > 0 ? Math.round((solved / total) * 100) : 0

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700 }}>Dashboard 📊</h1>
        <p style={{ color: 'var(--muted)', marginTop: 4 }}>Track your DSA preparation progress</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Problems" value={total} color="var(--accent2)" icon={<TrendingUp size={28} />} />
        <StatCard label="Solved" value={solved} color="var(--green)" icon={<CheckCircle size={28} />} />
        <StatCard label="Revisit" value={revisit} color="var(--yellow)" icon={<RefreshCw size={28} />} />
        <StatCard label="Unsolved" value={unsolved} color="var(--red)" icon={<XCircle size={28} />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Progress Ring */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Overall Progress</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ position: 'relative', width: 100, height: 100 }}>
              <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="10" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent)" strokeWidth="10"
                  strokeDasharray={`${2.51 * pct} 251`} strokeLinecap="round" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>{pct}%</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Easy', easy, 'var(--green)'], ['Medium', medium, 'var(--yellow)'], ['Hard', hard, 'var(--red)']].map(([d, c, col]) => (
                <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: col }} />
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{d}:</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{c} solved</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weak Topics */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Zap size={16} color="var(--yellow)" />
            <h3 style={{ fontWeight: 600, fontSize: 15 }}>Weak Topics (focus here)</h3>
          </div>
          {weakTopics.length === 0
            ? <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                {total === 0 ? 'Add problems to see insights!' : '🎉 No weak topics found!'}
              </p>
            : weakTopics.map(t => (
              <div key={t.topic} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 13 }}>{t.topic}</span>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{t.solved}/{t.total}</span>
                </div>
                <div style={{ height: 6, background: 'var(--border)', borderRadius: 3 }}>
                  <div style={{ height: '100%', width: `${(t.solved / t.total) * 100}%`, background: 'var(--red)', borderRadius: 3 }} />
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* Topic Breakdown */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
        <h3 style={{ fontWeight: 600, marginBottom: 16, fontSize: 15 }}>Topic Breakdown</h3>
        {topicStats.length === 0
          ? <p style={{ color: 'var(--muted)', fontSize: 14 }}>No problems yet. <button onClick={() => onNavigate('problems')} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}>Add your first one →</button></p>
          : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 12 }}>
              {topicStats.map(t => (
                <div key={t.topic} style={{ padding: '12px 16px', background: 'var(--surface2)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{t.topic}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>{t.solved}/{t.total}</span>
                  </div>
                  <div style={{ height: 5, background: 'var(--border)', borderRadius: 3 }}>
                    <div style={{
                      height: '100%', borderRadius: 3,
                      width: `${(t.solved / t.total) * 100}%`,
                      background: t.solved === t.total ? 'var(--green)' : 'var(--accent)'
                    }} />
                  </div>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  )
}
