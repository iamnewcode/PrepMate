import { useState } from 'react'
import { TOPICS, DIFFICULTIES, STATUSES } from '../App'
import { Search, Edit2, Trash2, ExternalLink, Plus, Filter } from 'lucide-react'

const diffColor = { Easy: 'var(--green)', Medium: 'var(--yellow)', Hard: 'var(--red)' }
const statusBg = { Solved: '#16423c', Revisit: '#3d3300', Unsolved: '#3d1515' }
const statusColor = { Solved: 'var(--green)', Revisit: 'var(--yellow)', Unsolved: 'var(--red)' }

export default function ProblemList({ problems, onEdit, onDelete, onStatusChange, onAdd }) {
  const [search, setSearch] = useState('')
  const [filterTopic, setFilterTopic] = useState('All')
  const [filterDiff, setFilterDiff] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [expanded, setExpanded] = useState(null)

  const filtered = problems.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchTopic = filterTopic === 'All' || p.topic === filterTopic
    const matchDiff = filterDiff === 'All' || p.difficulty === filterDiff
    const matchStatus = filterStatus === 'All' || p.status === filterStatus
    return matchSearch && matchTopic && matchDiff && matchStatus
  })

  const select = (style) => ({
    background: 'var(--surface2)', border: '1px solid var(--border)',
    color: 'var(--text)', borderRadius: 8, padding: '8px 12px', fontSize: 13,
    ...style
  })

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Problems 📝</h1>
          <p style={{ color: 'var(--muted)', marginTop: 4 }}>{filtered.length} of {problems.length} problems</p>
        </div>
        <button onClick={onAdd} style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px',
          background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 8,
          fontWeight: 600, fontSize: 14,
        }}>
          <Plus size={16} /> Add Problem
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search problems..."
            style={{ ...select({ paddingLeft: 34, width: '100%' }) }}
          />
        </div>
        <select value={filterTopic} onChange={e => setFilterTopic(e.target.value)} style={select({})}>
          <option value="All">All Topics</option>
          {TOPICS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={filterDiff} onChange={e => setFilterDiff(e.target.value)} style={select({})}>
          <option value="All">All Difficulties</option>
          {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={select({})}>
          <option value="All">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Problem List */}
      {filtered.length === 0
        ? <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
            <p style={{ fontSize: 32, marginBottom: 12 }}>🔍</p>
            <p>No problems found. {problems.length === 0 ? 'Add your first problem!' : 'Try changing filters.'}</p>
          </div>
        : <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map(p => (
              <div key={p.id} style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', overflow: 'hidden',
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px',
                  cursor: 'pointer',
                }} onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 5,
                    color: diffColor[p.difficulty], background: diffColor[p.difficulty] + '22',
                    minWidth: 60, textAlign: 'center',
                  }}>{p.difficulty}</span>

                  <span style={{ flex: 1, fontWeight: 500, fontSize: 15 }}>{p.name}</span>

                  <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 5, color: 'var(--accent2)', background: 'var(--accent)22' }}>
                    {p.topic}
                  </span>

                  <select
                    value={p.status}
                    onClick={e => e.stopPropagation()}
                    onChange={e => onStatusChange(p.id, e.target.value)}
                    style={{
                      background: statusBg[p.status], color: statusColor[p.status],
                      border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    }}
                  >
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                        style={{ padding: 6, borderRadius: 6, background: 'var(--surface2)', display: 'flex', color: 'var(--muted)' }}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button onClick={e => { e.stopPropagation(); onEdit(p) }}
                      style={{ padding: 6, borderRadius: 6, border: 'none', background: 'var(--surface2)', color: 'var(--muted)', display: 'flex' }}>
                      <Edit2 size={14} />
                    </button>
                    <button onClick={e => { e.stopPropagation(); onDelete(p.id) }}
                      style={{ padding: 6, borderRadius: 6, border: 'none', background: 'var(--surface2)', color: 'var(--red)', display: 'flex' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {expanded === p.id && p.notes && (
                  <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', background: 'var(--surface2)' }}>
                    <p style={{ fontSize: 13, color: 'var(--muted)', whiteSpace: 'pre-wrap' }}>{p.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
      }
    </div>
  )
}
