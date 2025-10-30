import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function AppointmentPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('hospital','appointment',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Appointment' : 'Schedule Appointment'}</h2>
        <SchemaForm
          category="hospital"
          model="appointment"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('hospital','appointment', editing.id, v); setEditingId(null) }
            else { create('hospital','appointment', v) }
          }}
        />
        <p className="muted">Relations: Doctor ↔ Appointment ↔ Patient, optional Room.</p>
      </div>
      <SchemaList category="hospital" model="appointment" title="Appointments" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


