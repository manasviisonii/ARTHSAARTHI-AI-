import { NavLink } from "react-router-dom"
import {
  Home,
  TrendingUp,
  Star,
  PieChart,
  Target,   // ✅ ADD THIS LINE
  Bot,
  User
} from "lucide-react"

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: Home },
  { name: "Explore", path: "/explore", icon: TrendingUp },
  { name: "Watchlist", path: "/watchlist", icon: Star },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Portfolio", path: "/portfolio", icon: PieChart },
  { name: "Simulation", path: "/simulation", icon: User },
  { name: "AI Advisor", path: "/advisor", icon: Bot },

]

function Sidebar() {
  return (
    <aside className="w-full h-full bg-[#0B1220] p-6 flex flex-col">

      <h1 className="text-2xl font-bold mb-12 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
        ArthSaarthi
      </h1>

      <nav className="space-y-3">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all
              ${isActive
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <item.icon size={18} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto text-xs text-gray-500">
        © 2026 ArthSaarthi AI
      </div>

    </aside>
  )
}

export default Sidebar