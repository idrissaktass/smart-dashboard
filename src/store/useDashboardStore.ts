import { create } from 'zustand'

interface DashboardState {
  isSidebarOpen: boolean
  toggleSidebar: () => void
  activePage: string
  setActivePage: (page: string) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  activePage: 'Overview',
  setActivePage: (page) => set({ activePage: page }),
}))