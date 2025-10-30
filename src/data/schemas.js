// Model schemas and relations for practice purposes.

export const hospitalSchemas = {
  doctor: {
    name: 'Doctor',
    fields: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'specialization', label: 'Specialization', type: 'text', required: true },
      { key: 'licenseNumber', label: 'License Number', type: 'text' },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'phone', label: 'Phone', type: 'tel' },
    ],
  },
  patient: {
    name: 'Patient',
    fields: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'dob', label: 'Date of Birth', type: 'date' },
      { key: 'gender', label: 'Gender', type: 'select', options: ['Male','Female','Other'] },
      { key: 'contact', label: 'Contact', type: 'tel' },
      { key: 'address', label: 'Address', type: 'textarea' },
    ],
  },
  medicine: {
    name: 'Medicine',
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'brand', label: 'Brand', type: 'text' },
      { key: 'sku', label: 'SKU', type: 'text' },
      { key: 'price', label: 'Unit Price', type: 'number', min: 0 },
      { key: 'stock', label: 'Stock', type: 'number', min: 0 },
    ],
  },
  room: {
    name: 'Room',
    fields: [
      { key: 'number', label: 'Room Number', type: 'text', required: true },
      { key: 'type', label: 'Type', type: 'select', options: ['General','ICU','Private'] },
      { key: 'available', label: 'Available', type: 'select', options: ['Yes','No'], defaultValue: 'Yes' },
    ],
  },
  appointment: {
    name: 'Appointment',
    fields: [
      { key: 'doctorId', label: 'Doctor', type: 'relation', relation: { model: 'doctor', labelKey: 'name' }, required: true },
      { key: 'patientId', label: 'Patient', type: 'relation', relation: { model: 'patient', labelKey: 'name' }, required: true },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'roomId', label: 'Room', type: 'relation', relation: { model: 'room', labelKey: 'number' } },
      { key: 'status', label: 'Status', type: 'select', options: ['Scheduled','Completed','Cancelled'], defaultValue: 'Scheduled' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },
}

export const ecommerceSchemas = {
  category: {
    name: 'Category',
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  supplier: {
    name: 'Supplier',
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'phone', label: 'Phone', type: 'tel' },
    ],
  },
  product: {
    name: 'Product',
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'sku', label: 'SKU', type: 'text' },
      { key: 'categoryId', label: 'Category', type: 'relation', relation: { model: 'category', labelKey: 'title' } },
      { key: 'supplierId', label: 'Supplier', type: 'relation', relation: { model: 'supplier', labelKey: 'name' } },
      { key: 'price', label: 'Price', type: 'number', min: 0 },
      { key: 'stock', label: 'Stock', type: 'number', min: 0 },
    ],
  },
  customer: {
    name: 'Customer',
    fields: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'phone', label: 'Phone', type: 'tel' },
    ],
  },
  order: {
    name: 'Order',
    fields: [
      { key: 'customerId', label: 'Customer', type: 'relation', relation: { model: 'customer', labelKey: 'name' }, required: true },
      { key: 'productId', label: 'Product', type: 'relation', relation: { model: 'product', labelKey: 'name' }, required: true },
      { key: 'quantity', label: 'Quantity', type: 'number', min: 1, defaultValue: 1 },
      { key: 'status', label: 'Status', type: 'select', options: ['Pending','Paid','Shipped','Delivered'], defaultValue: 'Pending' },
    ],
  },
}


