import { useData } from '../data/DataContext'

export default function SchemaList({ category, model, title, onEdit }) {
  const { list, remove, schemas, resolveLabel } = useData()
  const schema = schemas[category][model]
  const items = list(category, model)

  const columns = schema.fields.map(f => ({ key: f.key, label: f.label, type: f.type, relation: f.relation }))

  return (
    <div className="panel">
      <div className="page-title">
        <h2>{title}</h2>
        <span className="pill">{items.length} items</span>
      </div>
      <table className="list">
        <thead>
          <tr>
            {columns.map(c => <th key={c.key}>{c.label}</th>)}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              {columns.map(c => {
                let v = it[c.key]
                if (c.type === 'relation' && v) {
                  v = resolveLabel(category, c.relation.model, v, c.relation.labelKey)
                }
                return <td key={c.key}>{String(v ?? '')}</td>
              })}
              <td style={{textAlign:'right', display:'flex', gap:8, justifyContent:'flex-end'}}>
                {onEdit ? <button className="button" onClick={() => onEdit(it.id)}>Edit</button> : null}
                <button className="button" onClick={() => remove(category, model, it.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


