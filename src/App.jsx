import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import HospitalLayout from './pages/hospital/HospitalLayout'
import DoctorPage from './pages/hospital/DoctorPage'
import PatientPage from './pages/hospital/PatientPage'
import MedicinePage from './pages/hospital/MedicinePage'
import RoomPage from './pages/hospital/RoomPage'
import AppointmentPage from './pages/hospital/AppointmentPage'
import EcommerceLayout from './pages/ecommerce/EcommerceLayout'
import ProductPage from './pages/ecommerce/ProductPage'
import CategoryPage from './pages/ecommerce/CategoryPage'
import SupplierPage from './pages/ecommerce/SupplierPage'
import OrderPage from './pages/ecommerce/OrderPage'
import CustomerPage from './pages/ecommerce/CustomerPage'
import { DataProvider } from './data/DataContext'

export default function App() {
  return (
    <DataProvider>
      <div className="topbar">
        <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:16}}>
          <div className="brand">
            <span style={{fontSize:22}}>🏥🛒</span>
            <span>HMS & EMS Management Systems</span>
          </div>
          <nav className="nav">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/hospital">Hospital</NavLink>
            <NavLink to="/ecommerce">E-commerce</NavLink>
          </nav>
        </div>
      </div>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/hospital" element={<HospitalLayout />}> 
            <Route path="doctor" element={<DoctorPage />} />
            <Route path="patient" element={<PatientPage />} />
            <Route path="medicine" element={<MedicinePage />} />
            <Route path="room" element={<RoomPage />} />
            <Route path="appointment" element={<AppointmentPage />} />
          </Route>

          <Route path="/ecommerce" element={<EcommerceLayout />}> 
            <Route path="product" element={<ProductPage />} />
            <Route path="category" element={<CategoryPage />} />
            <Route path="supplier" element={<SupplierPage />} />
            <Route path="order" element={<OrderPage />} />
            <Route path="customer" element={<CustomerPage />} />
          </Route>
        </Routes>
      </div>
    </DataProvider>
  )
}


