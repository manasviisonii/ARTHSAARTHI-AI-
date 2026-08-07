import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

function Layout() {
  return (
    <div className="flex h-screen bg-[#050B18] text-white overflow-hidden">

      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 border-r border-white/10">
        <Sidebar />
      </div>

      {/* Main Section */}
      <div className="flex-1 flex flex-col">

        {/* Topbar */}
        <Topbar />

        {/* Content */}
        <main className="flex-1 p-8 overflow-y-auto bg-gradient-to-br from-[#0B1220] via-[#0E1A2F] to-[#071024]">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default Layout