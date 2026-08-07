import { motion } from "framer-motion"
import { Crown, LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState, useRef, useEffect } from "react"

function Topbar() {

  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef(null)

  // ✅ SAFE READ (no crash if data missing)
  const user = localStorage.getItem("current_user")

  let profile = null
  let plan = null

  try {
    profile = user ? JSON.parse(localStorage.getItem(`profile_${user}`)) : null
    plan = user ? JSON.parse(localStorage.getItem(`plan_${user}`)) : null
  } catch {
    profile = null
    plan = null
  }

  // ✅ CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    navigate("/login")
  }

  // ✅ AVATAR LETTER
  const avatarLetter =
    profile?.name ? profile.name.charAt(0).toUpperCase() : "U"

  // ✅ MONTHLY INVEST
  const monthlyInvest =
    profile ? Math.max(profile.income / 12 - profile.expense, 0) : 0

  // ✅ FORMAT MONEY
  const formatCurrency = (num) => {
    if (!num) return "₹ 0"
    return "₹ " + Math.round(num).toLocaleString("en-IN")
  }

  // ✅ RISK LABEL
  const volatility = plan?.portfolio_volatility_ann || 0
  let riskLevel = "Low"
  if (volatility > 0.12) riskLevel = "High"
  else if (volatility > 0.06) riskLevel = "Medium"

  return (

    <div className="h-20 px-10 flex items-center justify-between border-b border-white/5 bg-[#0B1220]">

      {/* Left */}
      <h2 className="text-xl font-semibold text-gray-300">
        Welcome back 👋
      </h2>

      {/* Right */}
      <div className="flex items-center gap-6 relative" ref={menuRef}>

        {/* Premium */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold"
        >
          <Crown size={16}/>
          Premium
        </motion.button>

        {/* Avatar */}
        <div
          onClick={() => setShowMenu(!showMenu)}
          className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center font-semibold cursor-pointer"
        >
          {avatarLetter}
        </div>

        {/* DROPDOWN */}
        {showMenu && profile && (

          <div className="absolute right-0 top-14 w-72 bg-[#111827] rounded-xl border border-white/10 p-6 space-y-4 shadow-lg z-50">

            {/* Name */}
            <h3 className="text-lg font-semibold text-white">
              {profile.name}
            </h3>

            {/* Info */}
            <div className="text-sm text-gray-400 space-y-2">

              <p>📍 {profile.location || "N/A"}</p>

              <p>💰 Monthly Investable: {formatCurrency(monthlyInvest)}</p>

              <p>⚡ Risk Profile: {profile.risk}</p>

              <p>📊 Risk Level: {riskLevel}</p>

              {plan && (
                <>
                  <p>📈 Expected Return: {(plan.expected_return_ann * 100).toFixed(2)}%</p>
                  <p>📊 Volatility: {(plan.portfolio_volatility_ann * 100).toFixed(2)}%</p>
                </>
              )}

            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-3 text-sm text-gray-300 hover:bg-white/5 rounded-xl"
            >
              <LogOut size={16}/>
              Logout
            </button>

          </div>

        )}

      </div>

    </div>
  )
}

export default Topbar