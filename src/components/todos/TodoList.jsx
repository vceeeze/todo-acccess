import { TodoItem } from "./TodoItem"

export function TodoList({ 
  todos, 
  onToggle, 
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd
}) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 text-[#4d5066] dark:text-muted-foreground">
        No todos yet. Add one above!
      </div>
    )
  }

  return (
    <div>
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onToggle={onToggle}
          onDelete={onDelete}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDragEnd={onDragEnd}
        />
      ))}
    </div>
  )
}
