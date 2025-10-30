## HMS & EMS Management Systems (React + Vite)

Practice-friendly web app that demonstrates routing, model schemas, relations, and reusable form/list components for two domains.

- Hospital: Doctor, Patient, Medicine, Room, Appointment
- E‑commerce: Product, Category, Supplier, Order, Customer

### Run

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

### Routes

- `/` Home
- `/hospital`
  - `/hospital/doctor`
  - `/hospital/patient`
  - `/hospital/medicine`
  - `/hospital/room`
  - `/hospital/appointment`
- `/ecommerce`
  - `/ecommerce/product`
  - `/ecommerce/category`
  - `/ecommerce/supplier`
  - `/ecommerce/order`
  - `/ecommerce/customer`

### Data architecture

- In-memory DB: `src/data/DataContext.jsx`
- Schemas + relationships: `src/data/schemas.js`
- Dynamic UI: `src/components/SchemaForm.jsx`, `src/components/SchemaList.jsx`

Replace the in-memory store with your backend to practice real models.


