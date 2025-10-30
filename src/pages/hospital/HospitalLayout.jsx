import { Link, Outlet } from 'react-router-dom'

export default function HospitalLayout() {
  return (
    <>
      <div className="hero" style={{paddingTop:16}}>
        <h1>🏥 Hospital</h1>
        <p className="muted">Doctor, Patient, Medicine, Room, Appointment</p>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="buttons">
          <Link className="button" to="doctor">Doctor</Link>
          <Link className="button" to="patient">Patient</Link>
          <Link className="button" to="medicine">Medicine</Link>
          <Link className="button" to="room">Room</Link>
          <Link className="button full" to="appointment">Appointment</Link>
        </div>
      </div>
      <Outlet />
    </>
  )
}


