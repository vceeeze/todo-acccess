import { useState, useMemo } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/mode-toggle"
import { TodoInput } from "@/components/todos/TodoInput"
import { TodoList } from "@/components/todos/TodoList"
import { TodoFilters } from "@/components/todos/TodoFilters"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { useTheme } from "@/components/theme-provider"



function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos", [
    { id: 1, text: 'Complete online JavaScript course', completed: true },
    { id: 2, text: 'Jog around the park 3x', completed: false },
    { id: 3, text: '10 minutes meditation', completed: false },
    { id: 4, text: 'Read for 1 hour', completed: false },
    { id: 5, text: 'Pick up groceries', completed: false },
    { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false },
  ])
  const [filter, setFilter] = useLocalStorage("filter", "all")
  const [draggedItem, setDraggedItem] = useState(null)
  const { theme } = useTheme()

  const bgImage =
  theme === "dark"
    ? "/images/bg-desktop-dark.jpg"
    : "/images/bg-desktop-light.jpg"
 

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const handleDragStart = (e, index) => {
    setDraggedItem(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    if (draggedItem === null || draggedItem === index) return

    const newTodos = [...todos]
    const draggedTodo = newTodos[draggedItem]
    newTodos.splice(draggedItem, 1)
    newTodos.splice(index, 0, draggedTodo)
    
    setTodos(newTodos)
    setDraggedItem(index)
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const activeCount = todos.filter(todo => !todo.completed).length
  const hasCompleted = todos.some(todo => todo.completed)

  return (

   <div className={`${theme === "dark" ? "bg-[#171823]" : "bg-[#f5f5f5]"} min-h-screen relative`}>
    min-h-screen flex relative w-full bg-background text-foreground transition-colors duration-300

    
      <div 
        className="absolute top-0 left-0 w-full h-[300px] bg-cover bg-center">
          <img src={bgImage} alt="" className="w-full"/>
      </div>
      
    
      <div className="relative z-10 container mx-auto px-6 pt-16 pb-12 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-white  text-4xl font-bold tracking-[0.5em]">TODO</h1>
          <ModeToggle />
        </div>

   
        <div className="mb-6">
          <TodoInput onAdd={addTodo} />
        </div>

      
       <div className={`${ theme === "dark"? "bg-[#25273c] text-black": "bg-white text-black"} rounded-lg shadow-2xl overflow-hidden`}
>
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          />

          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            onClearCompleted={clearCompleted}
            hasCompleted={hasCompleted}
          />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="todo-theme">
      <TodoApp />
    </ThemeProvider>
  )
}

export default App
