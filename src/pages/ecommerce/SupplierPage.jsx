import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function SupplierPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('ecommerce','supplier',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Supplier' : 'Add Supplier'}</h2>
        <SchemaForm
          category="ecommerce"
          model="supplier"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('ecommerce','supplier', editing.id, v); setEditingId(null) }
            else { create('ecommerce','supplier', v) }
          }}
        />
      </div>
      <SchemaList category="ecommerce" model="supplier" title="Suppliers" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


