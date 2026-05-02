import { useState, useEffect } from 'react'
import { TOPICS, DIFFICULTIES, STATUSES } from '../App'
import { X } from 'lucide-react'

const input = {
  width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)',
  color: 'var(--text)', borderRadius: 8, padding: '10px 14px', fontSize: 14, outline: 'none',
}

export default function AddProblemModal({ problem, onSubmit, onClose }) {
  const [form, setForm] = useState({
    name: '', url: '', difficulty: 'Easy', topic: 'Array', status: 'Unsolved', notes: ''
  })

  useEffect(() => {
    if (problem) setForm({ name: problem.name, url: problem.url || '', difficulty: problem.difficulty, topic: problem.topic, status: problem.status, notes: problem.notes || '' })
  }, [problem])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return alert('Problem name is required')
    onSubmit(form)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#000a', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16,
        width: '100%', maxWidth: 520, padding: 28,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>{problem ? 'Edit Problem' : 'Add Problem'}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', padding: 4, cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Problem Name *</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Two Sum" style={input} />
          </div>
          <div>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>LeetCode / Problem URL</label>
            <input value={form.url} onChange={e => set('url', e.target.value)} placeholder="https://leetcode.com/problems/..." style={input} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {[
              { label: 'Difficulty', key: 'difficulty', opts: DIFFICULTIES },
              { label: 'Topic', key: 'topic', opts: TOPICS },
              { label: 'Status', key: 'status', opts: STATUSES },
            ].map(({ label, key, opts }) => (
              <div key={key}>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>{label}</label>
                <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...input, padding: '10px 10px' }}>
                  {opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div>
            <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Notes (approach, tricks, mistakes)</label>
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={4}
              placeholder="Write your approach, key insight, or what you got wrong..."
              style={{ ...input, resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 }}>
            <button type="button" onClick={onClose} style={{
              padding: '10px 20px', borderRadius: 8, border: '1px solid var(--border)',
              background: 'none', color: 'var(--muted)', fontSize: 14, cursor: 'pointer',
            }}>Cancel</button>
            <button type="submit" style={{
              padding: '10px 24px', borderRadius: 8, border: 'none',
              background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer',
            }}>{problem ? 'Save Changes' : 'Add Problem'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
