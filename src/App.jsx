import { useState, useEffect } from 'react'
import { getProblems, addProblem, updateProblem, deleteProblem } from './utils/storage'
import Dashboard from './components/Dashboard'
import ProblemList from './components/ProblemList'
import AddProblemModal from './components/AddProblemModal'
import { LayoutDashboard, List, Plus, Brain } from 'lucide-react'

const TOPICS = ['Array', 'String', 'Linked List', 'Tree', 'Graph', 'DP', 'Backtracking', 'Greedy', 'Binary Search', 'Stack/Queue', 'Heap', 'Hashing', 'Math', 'Two Pointer', 'Sliding Window', 'Other']
const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const STATUSES = ['Solved', 'Revisit', 'Unsolved']

export { TOPICS, DIFFICULTIES, STATUSES }

export default function App() {
  const [view, setView] = useState('dashboard')
  const [problems, setProblems] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingProblem, setEditingProblem] = useState(null)

  useEffect(() => { setProblems(getProblems()) }, [])

  const refresh = () => setProblems(getProblems())

  const handleAdd = (data) => {
    addProblem(data)
    refresh()
    setShowModal(false)
  }

  const handleEdit = (data) => {
    updateProblem(editingProblem.id, data)
    refresh()
    setEditingProblem(null)
    setShowModal(false)
  }

  const handleDelete = (id) => {
    if (confirm('Delete this problem?')) {
      deleteProblem(id)
      refresh()
    }
  }

  const handleStatusChange = (id, status) => {
    updateProblem(id, { status })
    refresh()
  }

  const openEdit = (problem) => {
    setEditingProblem(problem)
    setShowModal(true)
  }

  const openAdd = () => {
    setEditingProblem(null)
    setShowModal(true)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', padding: '24px 0', position: 'fixed', height: '100vh'
      }}>
        <div style={{ padding: '0 20px 28px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Brain size={28} color="var(--accent)" />
            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>PrepMate</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>DSA Interview Tracker</p>
        </div>

        <nav style={{ padding: '20px 12px', flex: 1 }}>
          {[
            { id: 'dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
            { id: 'problems', icon: <List size={18} />, label: 'Problems' },
          ].map(item => (
            <button key={item.id} onClick={() => setView(item.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 8, border: 'none', marginBottom: 4,
              background: view === item.id ? 'var(--accent)' : 'transparent',
              color: view === item.id ? '#fff' : 'var(--muted)',
              fontWeight: view === item.id ? 600 : 400, fontSize: 14,
              transition: 'all .2s',
            }}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: '0 12px' }}>
          <button onClick={openAdd} style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '12px', borderRadius: 8, border: 'none',
            background: 'var(--accent)', color: '#fff', fontWeight: 600, fontSize: 14,
            transition: 'opacity .2s',
          }} onMouseOver={e => e.target.style.opacity = '.85'} onMouseOut={e => e.target.style.opacity = '1'}>
            <Plus size={16} /> Add Problem
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: 220, flex: 1, padding: '32px', minHeight: '100vh' }}>
        {view === 'dashboard'
          ? <Dashboard problems={problems} onNavigate={setView} />
          : <ProblemList problems={problems} onEdit={openEdit} onDelete={handleDelete} onStatusChange={handleStatusChange} onAdd={openAdd} />
        }
      </main>

      {showModal && (
        <AddProblemModal
          problem={editingProblem}
          onSubmit={editingProblem ? handleEdit : handleAdd}
          onClose={() => { setShowModal(false); setEditingProblem(null) }}
        />
      )}
    </div>
  )
}
