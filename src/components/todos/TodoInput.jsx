import { useState } from "react"
import { useTheme } from "@/components/theme-provider"

export function TodoInput({ onAdd }) {
  const [input, setInput] = useState("")
  const { theme } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAdd(input.trim())
      setInput("")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className={`${theme === "dark" ? "bg-[#171823]" : "bg-[#f5f5f5]"} bg-[#25273c] dark:bg-card rounded-lg shadow-2xl p-5 flex items-center gap-4`}>
        <div className="w-6 h-6 rounded-full border-2 border-[#4d5066] dark:border-muted-foreground flex-shrink-0" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Create a new todo..."
          className="flex-1 bg-transparent text-[#cacde8] dark:text-foreground text-lg outline-none placeholder:text-[#4d5066] dark:placeholder:text-muted-foreground"
        />
      </div>
    </form>
  )
}
