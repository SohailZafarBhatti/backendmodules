import { createContext, useContext, useMemo, useState } from 'react'
import { hospitalSchemas, ecommerceSchemas } from './schemas'

const DataContext = createContext(null)

function createEmptyFromSchema(schema) {
  const obj = {}
  schema.fields.forEach(f => {
    obj[f.key] = f.defaultValue ?? ''
  })
  return obj
}

export function DataProvider({ children }) {
  const [db, setDb] = useState(() => ({
      hospital: {
        doctor: [], patient: [], medicine: [], room: [], appointment: [],
      },
      ecommerce: {
        product: [], category: [], supplier: [], order: [], customer: [],
      },
  }))

  const schemas = useMemo(() => ({ hospital: hospitalSchemas, ecommerce: ecommerceSchemas }), [])

  function list(category, model) {
    return db[category][model]
  }
  function create(category, model, record) {
    const id = crypto.randomUUID()
    setDb(prev => ({
      ...prev,
      [category]: { ...prev[category], [model]: [...prev[category][model], { id, ...record }] },
    }))
    return id
  }
  function update(category, model, id, changes) {
    setDb(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [model]: prev[category][model].map(r => r.id === id ? { ...r, ...changes } : r)
      }
    }))
  }
  function get(category, model, id) {
    return db[category][model].find(r => r.id === id)
  }
  function remove(category, model, id) {
    setDb(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [model]: prev[category][model].filter(r => r.id !== id)
      }
    }))
  }

  // Resolve relation -> label
  function resolveLabel(category, model, id, labelKey = 'name') {
    const item = db[category][model].find(r => r.id === id)
    return item ? (item[labelKey] ?? id) : ''
  }

  const value = {
    db, schemas,
    list, create, update, remove, get, resolveLabel,
    createEmptyFromSchema,
  }
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() { return useContext(DataContext) }


