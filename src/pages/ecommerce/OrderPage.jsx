import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function OrderPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('ecommerce','order',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Order' : 'Create Order'}</h2>
        <SchemaForm
          category="ecommerce"
          model="order"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('ecommerce','order', editing.id, v); setEditingId(null) }
            else { create('ecommerce','order', v) }
          }}
        />
        <p className="muted">Relations: Customer → Order → Product.</p>
      </div>
      <SchemaList category="ecommerce" model="order" title="Orders" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


