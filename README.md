
# 📝 Todo App (React + Tailwind CSS)

## 📌 Project Overview
This project is a simple **Todo List application** built using **React** and **Tailwind CSS**.  
The application demonstrates reusable components, state management, props passing, and form handling in React.

---

## 🎯 Objective
The objective of this project is to:
- Create reusable React components
- Implement component hierarchy and props passing
- Manage state using React hooks
- Handle form input efficiently
- Style the application using Tailwind CSS

---

## 🧱 Component Architecture

```
App
 └── TodoList
      └── TodoItem
```

### 🔹 App Component
- Acts as the parent component
- Manages the todos state
- Handles form submission
- Passes data and functions to child components via props

### 🔹 TodoList Component
- Receives the list of todos as props
- Renders multiple TodoItem components
- Passes delete handler to each item

### 🔹 TodoItem Component
- Displays individual todo
- Includes delete functionality
- Fully reusable and stateless

---

## 🔁 State Management
React's `useState` hook is used to manage:
- Todo list data
- Input field value

State is lifted to the parent component to ensure centralized data handling.

---

## 🧾 Form Handling
- Controlled input field
- `onChange` updates input state
- Add button submits new todos
- Empty input is prevented

---

## 🎨 Styling with Tailwind CSS
Tailwind CSS is used for:
- Layout and spacing
- Typography and colors
- Buttons and input styling
- Responsive UI design

### ✅ Benefits of Tailwind CSS
- Utility-first approach
- Faster development
- No separate CSS files
- Consistent design

---

## ✨ Features
- ➕ Add new todos
- ❌ Delete existing todos
- ♻ Reusable components
- 📦 Clean and scalable architecture
- 🎨 Modern UI using Tailwind CSS

---

## 🧠 Key React Concepts Used
- Functional Components
- Props
- State (`useState`)
- Controlled Components
- Component Reusability

---

## 🚀 Future Improvements
- Mark todos as completed
- Edit todo items
- Persist data using localStorage
- Add animations

---

## 🛠️ Installation & Setup

1. Clone the repository:
```
git clone <repository-url>
```

2. Navigate to the project folder:
```
cd todo-app
```

3. Install dependencies:
```
npm install
```

4. Start the development server:
```
npm run dev
```

---

## ✅ Conclusion
This Todo App is a beginner-friendly React project that follows best practices in component design, state management, and UI styling using Tailwind CSS. It is an excellent foundation for building more advanced React applications.
