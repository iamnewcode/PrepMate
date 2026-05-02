const KEY = 'prepmate_problems'

export const getProblems = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export const saveProblems = (problems) => {
  localStorage.setItem(KEY, JSON.stringify(problems))
}

export const addProblem = (problem) => {
  const problems = getProblems()
  const newProblem = { ...problem, id: Date.now().toString(), createdAt: new Date().toISOString() }
  saveProblems([newProblem, ...problems])
  return newProblem
}

export const updateProblem = (id, updates) => {
  const problems = getProblems()
  const updated = problems.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p)
  saveProblems(updated)
}

export const deleteProblem = (id) => {
  saveProblems(getProblems().filter(p => p.id !== id))
}
