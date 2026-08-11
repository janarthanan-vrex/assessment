import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (user) {
      navigate('/categories', { replace: true })
    }
  }, [user, navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrors({})

    try {
      await login({ email, password })
      toast.success('Logged in successfully')
      const from = location.state?.from?.pathname || '/categories'
      navigate(from, { replace: true })
    } catch (error) {
      const response = error.response

      if (response?.status === 422) {
        setErrors(response.data.errors || {})
      } else if (response?.data?.message) {
        setErrors({ form: response.data.message })
      } else {
        setErrors({ form: 'Login failed' })
      }
    }
  }

  return (
    <main className="page">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        {errors.form && <div className="form-error">{errors.form}</div>}
        <label>
          Email
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors((prev) => ({ ...prev, email: undefined, form: undefined }))
            }}
            className={errors.email ? 'input-error' : ''}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email?.[0] && <div className="field-error">{errors.email[0]}</div>}
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setErrors((prev) => ({ ...prev, password: undefined, form: undefined }))
            }}
            className={errors.password ? 'input-error' : ''}
            aria-invalid={Boolean(errors.password)}
          />
          {errors.password?.[0] && <div className="field-error">{errors.password[0]}</div>}
        </label>
        <button type="submit">Login</button>
      </form>
    </main>
  )
}
