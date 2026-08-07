import { useState } from "react"
import { Send } from "lucide-react"
import { motion } from "framer-motion"
import { askAdvisor } from "../api"

function Advisor() {

  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello 👋 I am ArthSaarthi AI, your financial advisor.\n\nAsk me about:\n• your portfolio\n• investment strategy\n• risk analysis\n• retirement planning"
    }
  ])

  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSend(){

    if(!input.trim()) return

    const userMessage = {
      role: "user",
      text: input
    }

    setMessages(prev => [...prev, userMessage])

    const userText = input
    setInput("")
    setLoading(true)

    try{

      // ✅ GET USER + PLAN
      const user = localStorage.getItem("current_user")
      const computationId = localStorage.getItem("last_computation_id")
      const savedPlan = user
        ? localStorage.getItem(`plan_${user}`)
        : null

      // 🔥 FALLBACK FIX (VERY IMPORTANT)
      if(!computationId && !savedPlan){

        setMessages(prev => [...prev,{
          role:"ai",
          text:"⚠ Please generate a financial plan first from Dashboard."
        }])

        setLoading(false)
        return
      }

      // ✅ CONTEXT
      const history = [...messages.slice(-5), userMessage]

      // ✅ SEND EVEN IF ONLY PLAN EXISTS
      const data = await askAdvisor(
        computationId || "local_plan",   // fallback id
        userText,
        history
      )

      const aiMessage = {
        role: "ai",
        text: data.explanation || "No response from AI.",
        computationId: data.computation_id
      }

      setMessages(prev => [...prev, aiMessage])

    }catch(e){

      console.error(e)

      setMessages(prev => [...prev,{
        role:"ai",
        text:"❌ Unable to fetch response from AI advisor. Please try again."
      }])

    }

    setLoading(false)
  }

  return (

    <div className="flex-1 flex flex-col bg-gradient-to-br from-[#0B1220] via-[#0E1A2F] to-[#071024] min-h-screen p-8">

      <h1 className="text-3xl font-bold text-white mb-6">
        AI Financial Advisor
      </h1>

      {/* Chat Area */}

      <div className="flex-1 overflow-y-auto space-y-6 mb-6 pr-4">

        {messages.map((msg, index) => (

          <motion.div
            key={index}
            initial={{opacity:0, y:20}}
            animate={{opacity:1, y:0}}
            className={`max-w-xl p-5 rounded-2xl ${
              msg.role === "user"
                ? "bg-indigo-600 text-white self-end ml-auto"
                : "bg-white/5 text-gray-200 border border-white/10"
            }`}
          >

            <p className="whitespace-pre-line">{msg.text}</p>

            {msg.role === "ai" && msg.computationId && (
              <p className="text-xs text-gray-500 mt-2">
                Computation ID: {msg.computationId}
              </p>
            )}

          </motion.div>

        ))}

        {loading && (
          <p className="text-gray-400">AI is thinking...</p>
        )}

      </div>

      {/* Input */}

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Ask your financial question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend()
          }}
          className="flex-1 p-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleSend}
          className="bg-indigo-600 px-6 rounded-xl flex items-center justify-center hover:bg-indigo-500 transition"
        >
          <Send size={18}/>
        </button>

      </div>

    </div>
  )
}

export default Advisor