import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { motion } from "framer-motion"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e) => {
    e.preventDefault()

    if (email.trim() && password.trim()) {
      // mark auth
      localStorage.setItem("auth", "true")
      localStorage.setItem("current_user", email)   // 🔥 important
      // 🔥 clear old data to avoid conflicts
      localStorage.removeItem("plan")
      localStorage.removeItem("profile")
      localStorage.removeItem("last_computation_id")

      // ✅ go to profile to collect details first
      navigate("/profile")
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050B18] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-indigo-600 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-600 opacity-20 blur-3xl rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/5 backdrop-blur-2xl p-12 rounded-3xl border border-white/10 w-96 shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-white mb-2 text-center">
          ARTHSAARTHI AI
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Secure Financial Intelligence
        </p>

        <form onSubmit={handleLogin} className="space-y-6">

          <input
            type="email"
            placeholder="Email"
            required
            className="w-full p-4 bg-[#0E1A2F] rounded-xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full p-4 bg-[#0E1A2F] rounded-xl text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 py-4 rounded-xl hover:opacity-90 transition font-semibold shadow-lg"
          >
            Login Securely
          </button>

        </form>
      </motion.div>
    </div>
  )
}

export default Login