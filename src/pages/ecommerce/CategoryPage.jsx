import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function CategoryPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('ecommerce','category',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Category' : 'Add Category'}</h2>
        <SchemaForm
          category="ecommerce"
          model="category"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('ecommerce','category', editing.id, v); setEditingId(null) }
            else { create('ecommerce','category', v) }
          }}
        />
      </div>
      <SchemaList category="ecommerce" model="category" title="Categories" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


