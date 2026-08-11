import { createContext, useContext, useEffect, useState } from 'react'
import { fetchCurrentUser, getCsrfCookie, loginUser, logoutUser, registerUser } from '../services/api'

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
  register: async () => {},
  refreshUser: async () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = async () => {
    setLoading(true)

    try {
      const response = await fetchCurrentUser()
      setUser(response.data.user)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const login = async (credentials) => {
    await getCsrfCookie()
    await loginUser(credentials)
    await refreshUser()
  }

  const register = async (payload) => {
    await getCsrfCookie()
    await registerUser(payload)
    await refreshUser()
  }

  const logout = async () => {
    await logoutUser()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
