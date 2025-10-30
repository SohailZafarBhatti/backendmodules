import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function ProductPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('ecommerce','product',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Product' : 'Add Product'}</h2>
        <SchemaForm
          category="ecommerce"
          model="product"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('ecommerce','product', editing.id, v); setEditingId(null) }
            else { create('ecommerce','product', v) }
          }}
        />
      </div>
      <SchemaList category="ecommerce" model="product" title="Products" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


