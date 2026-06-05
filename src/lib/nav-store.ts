'use client'

import { create } from 'zustand'

export type AppView = 'landing' | 'student-dashboard' | 'instructor-dashboard'
export type StudentTab = 'profile' | 'calendar' | 'classes' | 'announcements' | 'history'

interface NavState {
  currentView: AppView
  currentStudentTab: StudentTab
  setView: (view: AppView) => void
  setStudentTab: (tab: StudentTab) => void
}

export const useNavStore = create<NavState>((set) => ({
  currentView: 'landing',
  currentStudentTab: 'calendar',
  setView: (currentView) => {
    set({ currentView })
    if (typeof window !== 'undefined') {
      window.location.hash = currentView
    }
  },
  setStudentTab: (currentStudentTab) => {
    set({ currentStudentTab })
  },
}))
