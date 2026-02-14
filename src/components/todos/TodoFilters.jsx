export function TodoFilters({ filter, onFilterChange, activeCount, onClearCompleted, hasCompleted }) {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' }
  ]

  return (
    <>
      
      <div className="p-5 flex items-center justify-between text-[#4d5066] dark:text-muted-foreground text-sm">
        <span>{activeCount} items left</span>
        
        <div className="hidden md:flex gap-4">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`hover:text-[#cacde8] dark:hover:text-foreground transition-colors font-bold ${
                filter === f.value ? 'text-[#3a7bfd]' : ''
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {hasCompleted && (
          <button
            onClick={onClearCompleted}
            className="hover:text-[#cacde8] dark:hover:text-foreground transition-colors"
          >
            Clear Completed
          </button>
        )}
      </div>

   
      <div className="md:hidden mt-4 bg-[#25273c] dark:bg-card rounded-lg shadow-2xl p-4 flex justify-center gap-4 text-[#4d5066] dark:text-muted-foreground text-sm font-bold">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`hover:text-[#cacde8] dark:hover:text-foreground transition-colors ${
              filter === f.value ? 'text-[#3a7bfd]' : ''
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </>
  )
}
