import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavBar() {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
      toast.success('Logged out successfully')
    } catch {
      toast.error('Logout failed')
    }
  }

  return (
    <nav className="nav-bar">
      <Link to="/">Home</Link>
      {user && <Link to="/categories">Categories</Link>}
      {user && <Link to="/products">Products</Link>}
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/register">Register</Link>}
      {user && (
        <>
          <span>{user.name}</span>
          <button type="button" onClick={handleLogout} className="nav-button">
            Logout
          </button>
        </>
      )}
    </nav>
  )
}
