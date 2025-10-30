import { useMemo, useState } from 'react'
import { useData } from '../data/DataContext'

export default function SchemaForm({ category, model, onSubmit, initial, submitLabel = 'Save', onCancel }) {
  const { schemas, list, createEmptyFromSchema } = useData()
  const schema = schemas[category][model]
  const [values, setValues] = useState(() => ({ ...(initial ?? createEmptyFromSchema(schema)) }))

  const relations = useMemo(() => {
    const rel = {}
    schema.fields.forEach(f => {
      if (f.type === 'relation') rel[f.key] = list(category, f.relation.model)
    })
    return rel
  }, [schema, list, category])

  function handleChange(key, value) {
    setValues(v => ({ ...v, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(values)
    setValues(initial ?? createEmptyFromSchema(schema))
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        {schema.fields.map(f => (
          <div key={f.key}>
            <label htmlFor={f.key}>{f.label}{f.required ? ' *' : ''}</label>
            {renderField(f, values[f.key], v => handleChange(f.key, v), category, relations)}
          </div>
        ))}
      </div>
      <div className="actions">
        <button className="button" type="submit">{submitLabel}</button>
        <button className="button" type="reset" onClick={() => setValues(createEmptyFromSchema(schema))}>Reset</button>
        {onCancel ? <button className="button" type="button" onClick={onCancel}>Cancel</button> : null}
      </div>
    </form>
  )
}

function renderField(f, value, onChange, category, relations) {
  if (f.type === 'textarea') return <textarea id={f.key} value={value} onChange={e => onChange(e.target.value)} />
  if (f.type === 'select') {
    return (
      <select id={f.key} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select...</option>
        {f.options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    )
  }
  if (f.type === 'relation') {
    const items = relations[f.key] ?? []
    const labelKey = f.relation?.labelKey ?? 'name'
    return (
      <select id={f.key} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Select...</option>
        {items.map(i => <option key={i.id} value={i.id}>{i[labelKey] ?? i.id}</option>)}
      </select>
    )
  }
  const inputType = f.type || 'text'
  return <input id={f.key} type={inputType} value={value} onChange={e => onChange(e.target.value)} />
}


