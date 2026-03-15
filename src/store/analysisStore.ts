import { create } from 'zustand'

interface AnalysisState {
  selectedProjectId: string | null
  setSelectedProject: (id: string | null) => void
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  selectedProjectId: null,
  setSelectedProject: (id) => set({ selectedProjectId: id }),
}))
