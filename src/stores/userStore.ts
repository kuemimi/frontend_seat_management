import type { User } from '@/types/user'
import type { UserSession } from '@/types/userLoggedin'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('userSession', {
  state: (): { user: User | null } => ({ user: null }),
  actions: {
    setUser(userData: UserSession) {
      this.user = userData.user
    },
  },
  getters: {
    isLoggedIn: (state) => !!state.user,
  },
})
