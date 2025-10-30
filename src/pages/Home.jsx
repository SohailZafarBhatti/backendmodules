import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1>Welcome to Hospital and E‑commerce Management Systems</h1>
        <p className="muted">Practice project: routes, models, relations and forms in React.</p>
      </div>

      <div className="grid" style={{marginTop:18}}>
        <div className="card">
          <h3>🏥 Hospital Management</h3>
          <div className="buttons">
            <Link className="button" to="/hospital/doctor">Doctor</Link>
            <Link className="button" to="/hospital/patient">Patient</Link>
            <Link className="button" to="/hospital/medicine">Medicine</Link>
            <Link className="button" to="/hospital/room">Room</Link>
            <Link className="button full" to="/hospital/appointment">Appointment</Link>
          </div>
        </div>

        <div className="card">
          <h3>🛒 E‑commerce Management</h3>
          <div className="buttons">
            <Link className="button" to="/ecommerce/product">Product</Link>
            <Link className="button" to="/ecommerce/category">Category</Link>
            <Link className="button" to="/ecommerce/supplier">Supplier</Link>
            <Link className="button" to="/ecommerce/order">Order</Link>
            <Link className="button full" to="/ecommerce/customer">Customer</Link>
          </div>
        </div>
      </div>
    </>
  )
}


