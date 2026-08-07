import { Routes, Route, Navigate } from "react-router-dom"

import Layout from "./components/Layout/Layout"

import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Explore from "./pages/Explore"
import Watchlist from "./pages/Watchlist"
import Portfolio from "./pages/Portfolio"
import Goals from "./pages/Goals"
import Simulation from "./pages/Simulation"
import Advisor from "./pages/Advisor"
import Profile from "./pages/Profile"

function App() {
  return (
    <Routes>

      {/* Default → Login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Main Layout */}
      <Route element={<Layout />}>

        {/* ✅ FIX: Profile moved inside */}
        <Route path="/profile" element={<Profile />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/advisor" element={<Advisor />} />

      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  )
}

export default App