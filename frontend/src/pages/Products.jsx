import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { createProduct, fetchCategories, fetchProducts, removeProduct } from '../services/api'

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    category_id: '',
    name: '',
    description: '',
    price: '',
    stock: '',
  })

  const loadData = async () => {
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ])
      setProducts(productResponse.data)
      setCategories(categoryResponse.data)
    } catch (error) {
      toast.error('Failed to load products or categories')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrors({})

    try {
      const payload = {
        category_id: form.category_id,
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
      }
      const response = await createProduct(payload)
      setProducts((prev) => [...prev, response.data])
      setForm({ category_id: '', name: '', description: '', price: '', stock: '' })
      toast.success('Product created')
    } catch (error) {
      const response = error.response
      if (response?.status === 422) {
        setErrors(response.data.errors || {})
      } else {
        toast.error('Could not create product')
      }
    }
  }

  const handleDelete = async (id) => {
    try {
      await removeProduct(id)
      setProducts((prev) => prev.filter((product) => product.id !== id))
      toast.success('Product deleted')
    } catch (error) {
      toast.error('Could not delete product')
    }
  }

  return (
    <main className="page">
      <h1>Products</h1>
      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <label>
          Category
          <select
            value={form.category_id}
            onChange={handleChange('category_id')}
            className={errors.category_id ? 'input-error' : ''}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.category_id?.[0] && <div className="field-error">{errors.category_id[0]}</div>}
        </label>
        <label>
          Name
          <input value={form.name} onChange={handleChange('name')} className={errors.name ? 'input-error' : ''} />
          {errors.name?.[0] && <div className="field-error">{errors.name[0]}</div>}
        </label>
        <label>
          Description
          <input
            value={form.description}
            onChange={handleChange('description')}
            className={errors.description ? 'input-error' : ''}
          />
          {errors.description?.[0] && <div className="field-error">{errors.description[0]}</div>}
        </label>
        <label>
          Price
          <input
            type="number"
            step="0.01"
            value={form.price}
            onChange={handleChange('price')}
            className={errors.price ? 'input-error' : ''}
          />
          {errors.price?.[0] && <div className="field-error">{errors.price[0]}</div>}
        </label>
        <label>
          Stock
          <input
            type="number"
            value={form.stock}
            onChange={handleChange('stock')}
            className={errors.stock ? 'input-error' : ''}
          />
          {errors.stock?.[0] && <div className="field-error">{errors.stock[0]}</div>}
        </label>
        <button type="submit">Create Product</button>
      </form>

      <section className="list">
        {products.map((product) => (
          <article key={product.id} className="card">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>
              <strong>Category:</strong> {product.category?.name}
            </p>
            <p>
              <strong>Price:</strong> ${product.price}
            </p>
            <p>
              <strong>Stock:</strong> {product.stock}
            </p>
            <button type="button" onClick={() => handleDelete(product.id)}>
              Delete
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}
