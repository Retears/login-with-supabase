// app/(dashboard)/layout.jsx

import Navbar from "../../components/dashboard_component/Navbar";


export default function DashboardLayout({ children }) {
  return (
    <>
      <Navbar/>
      {children}
    </>
  )
}