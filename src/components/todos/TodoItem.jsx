export function TodoItem({ 
  todo, 
  index,
  onToggle, 
  onDelete,
  onDragStart,
  onDragOver,
  onDragEnd
}) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      className="group border-b border-[#393a4c] dark:border-border p-5 flex items-center gap-4 hover:bg-[#2a2d3f] dark:hover:bg-accent/50 transition-colors cursor-move"
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-gradient-to-br from-[#57ddff] to-[#c058f3] border-transparent'
            : 'border-[#4d5066] dark:border-muted-foreground hover:border-[#c058f3]'
        }`}
      >
        {todo.completed && (
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="9">
            <path fill="none" stroke="#FFF" strokeWidth="2" d="M1 4.304L3.696 7l6-6"/>
          </svg>
        )}
      </button>
      <p className={`flex-1 text-lg ${
        todo.completed ? 'text-[#4d5066] dark:text-muted-foreground line-through' : 'text-[#cacde8] dark:text-foreground'
      }`}>
        {todo.text}
      </p>
      <button
        onClick={() => onDelete(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-[#4d5066] dark:text-muted-foreground hover:text-[#cacde8] dark:hover:text-foreground transition-all"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18">
          <path fill="currentColor" fillRule="evenodd" d="M16.97 0l.708.707L9.546 8.84l8.132 8.132-.707.707-8.132-8.132-8.132 8.132L0 16.97l8.132-8.132L0 .707.707 0 8.84 8.132 16.971 0z"/>
        </svg>
      </button>
    </div>
  )
}
