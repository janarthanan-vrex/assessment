import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { user, register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate('/categories', { replace: true })
    }
  }, [user, navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrors({})

    try {
      await register({ name, email, password, password_confirmation: passwordConfirmation })
      toast.success('Registered successfully')
      navigate('/categories', { replace: true })
    } catch (error) {
      const response = error.response
      if (response?.status === 422) {
        setErrors(response.data.errors || {})
      } else if (response?.data?.message) {
        setErrors({ form: response.data.message })
      } else {
        setErrors({ form: 'Registration failed' })
      }
    }
  }

  return (
    <main className="page">
      <h1>Register</h1>
      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        {errors.form && <div className="form-error">{errors.form}</div>}
        <label>
          Name
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((prev) => ({ ...prev, name: undefined, form: undefined }))
            }}
            className={errors.name ? 'input-error' : ''}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name?.[0] && <div className="field-error">{errors.name[0]}</div>}
        </label>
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
        <label>
          Confirm Password
          <input
            type="password"
            value={passwordConfirmation}
            onChange={(e) => {
              setPasswordConfirmation(e.target.value)
              setErrors((prev) => ({ ...prev, password_confirmation: undefined, form: undefined }))
            }}
            className={errors.password_confirmation ? 'input-error' : ''}
            aria-invalid={Boolean(errors.password_confirmation)}
          />
          {errors.password_confirmation?.[0] && (
            <div className="field-error">{errors.password_confirmation[0]}</div>
          )}
        </label>
        <button type="submit">Register</button>
      </form>
    </main>
  )
}
