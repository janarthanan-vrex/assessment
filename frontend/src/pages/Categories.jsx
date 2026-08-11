import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { createCategory, fetchCategories, removeCategory } from '../services/api'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

  const loadCategories = async () => {
    try {
      const response = await fetchCategories()
      setCategories(response.data)
    } catch (error) {
      toast.error('Failed to load categories')
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrors({})

    try {
      const response = await createCategory({ name, description })
      setCategories((prev) => [...prev, response.data])
      setName('')
      setDescription('')
      toast.success('Category created')
    } catch (error) {
      const response = error.response
      if (response?.status === 422) {
        setErrors(response.data.errors || {})
      } else {
        toast.error('Could not create category')
      }
    }
  }

  const handleDelete = async (id) => {
    try {
      await removeCategory(id)
      setCategories((prev) => prev.filter((category) => category.id !== id))
      toast.success('Category deleted')
    } catch (error) {
      toast.error('Could not delete category')
    }
  }

  return (
    <main className="page">
      <h1>Categories</h1>
      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <label>
          Name
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            className={errors.name ? 'input-error' : ''}
          />
          {errors.name?.[0] && <div className="field-error">{errors.name[0]}</div>}
        </label>
        <label>
          Description
          <input
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
              setErrors((prev) => ({ ...prev, description: undefined }))
            }}
            className={errors.description ? 'input-error' : ''}
          />
          {errors.description?.[0] && <div className="field-error">{errors.description[0]}</div>}
        </label>
        <button type="submit">Create Category</button>
      </form>

      <section className="list">
        {categories.map((category) => (
          <article key={category.id} className="card">
            <h2>{category.name}</h2>
            <p>{category.description}</p>
            <small>{category.products_count ?? 0} products</small>
            <button type="button" onClick={() => handleDelete(category.id)}>
              Delete
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}
