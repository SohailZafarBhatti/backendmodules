import SchemaForm from '../../components/SchemaForm'
import SchemaList from '../../components/SchemaList'
import { useData } from '../../data/DataContext'
import { useState } from 'react'

export default function RoomPage() {
  const { create, update, get } = useData()
  const [editingId, setEditingId] = useState(null)
  const editing = editingId ? get('hospital','room',editingId) : null
  return (
    <>
      <div className="panel" style={{marginBottom:16}}>
        <h2>{editing ? 'Edit Room' : 'Add Room'}</h2>
        <SchemaForm
          category="hospital"
          model="room"
          initial={editing ?? undefined}
          submitLabel={editing ? 'Update' : 'Save'}
          onCancel={() => setEditingId(null)}
          onSubmit={(v) => {
            if (editing) { update('hospital','room', editing.id, v); setEditingId(null) }
            else { create('hospital','room', v) }
          }}
        />
      </div>
      <SchemaList category="hospital" model="room" title="Rooms" onEdit={(id) => setEditingId(id)} />
    </>
  )
}


