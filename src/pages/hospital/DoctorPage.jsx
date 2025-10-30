import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function DoctorPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('hospital','doctor',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Doctor' : 'Add Doctor'}</h2>
        <SchemaForm
          category="hospital"
          model="doctor"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) {
              update('hospital','doctor', editing.id, v); setEditingId(null)
            } else {
              create('hospital','doctor', v)
            }
          }}
        />
      </div>
      <SchemaList category="hospital" model="doctor" title="Doctors" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


