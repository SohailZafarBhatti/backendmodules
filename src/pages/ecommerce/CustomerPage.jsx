import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function CustomerPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('ecommerce','customer',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Customer' : 'Add Customer'}</h2>
        <SchemaForm
          category="ecommerce"
          model="customer"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('ecommerce','customer', editing.id, v); setEditingId(null) }
            else { create('ecommerce','customer', v) }
          }}
        />
      </div>
      <SchemaList category="ecommerce" model="customer" title="Customers" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


