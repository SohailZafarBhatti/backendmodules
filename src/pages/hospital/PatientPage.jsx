import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function PatientPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('hospital','patient',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Patient' : 'Add Patient'}</h2>
        <SchemaForm
          category="hospital"
          model="patient"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('hospital','patient', editing.id, v); setEditingId(null) }
            else { create('hospital','patient', v) }
          }}
        />
      </div>
      <SchemaList category="hospital" model="patient" title="Patients" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


