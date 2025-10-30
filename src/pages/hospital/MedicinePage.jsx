import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function MedicinePage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('hospital','medicine',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Medicine' : 'Add Medicine'}</h2>
        <SchemaForm
          category="hospital"
          model="medicine"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('hospital','medicine', editing.id, v); setEditingId(null) }
            else { create('hospital','medicine', v) }
          }}
        />
      </div>
      <SchemaList category="hospital" model="medicine" title="Medicines" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


