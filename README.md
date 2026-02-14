<<<<<<< HEAD
# Todo App

A modern Todo application built with React, Tailwind CSS, and shadcn/ui.  
This project supports drag-and-drop reordering, theme switching (light/dark/system), filtering, and persistent state using localStorage.

---

##  Technical Approach

### 1. Architecture & Structure

The project follows a modular and scalable structure:


- **Separation of concerns**: UI components are separated from state logic.
- **Custom hooks** handle reusable logic like localStorage persistence.
- **Theme management** is implemented using a custom ThemeProvider that applies Tailwind’s `dark` class to the root element.
- **Memoization (`useMemo`)** is used to optimize filtered todo calculations.
- **State is immutable**, ensuring predictable updates and re-renders.

---

### 2. State Management

- Todos and filter state are persisted using a reusable `useLocalStorage` hook.
- The app rehydrates state from localStorage on load.
- Drag-and-drop reordering updates state in real-time.

---

### 3. Styling 

- Tailwind CSS is configured with `darkMode: "class"`.
- Theme switching updates the `<html>` class dynamically.
- shadcn/ui design tokens (`bg-background`, `bg-card`, `text-foreground`, etc.) are used instead of hardcoded colors.
- Background image changes dynamically based on theme.

---

### 4. Performance Considerations

- `useMemo` prevents unnecessary filtering recalculations.
- State updates are immutable and minimal.
- No unnecessary re-renders caused by derived values.

---

## 🛠 How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/vceeeze/todo-acccess.git
cd todo-app

2. Install dependencies
    - npm install
 ---

3. Start development server
   - npm run dev    
=======
# todo-acccess

