import { Link, Outlet } from 'react-router-dom'

export default function EcommerceLayout() {
  return (
    <>
      <div className="hero" style={{paddingTop:16}}>
        <h1>🛒 E‑commerce</h1>
        <p className="muted">Product, Category, Supplier, Order, Customer</p>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="buttons">
          <Link className="button" to="product">Product</Link>
          <Link className="button" to="category">Category</Link>
          <Link className="button" to="supplier">Supplier</Link>
          <Link className="button" to="order">Order</Link>
          <Link className="button full" to="customer">User</Link>
        </div>
      </div>
      <Outlet />
    </>
  )
}


