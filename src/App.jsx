import React, { useState } from 'react'
import Form from './TodoItem'
import List from './TodoList'
const App = () => {

  const [todos, setTodos] = useState("");
  const [allTodos, setAllTodos] = useState([]);


  const submitHandler = (e) => {
    const copyTodos = [...allTodos];
    copyTodos.push(todos);
    setAllTodos(copyTodos);
    e.preventDefault();
    console.log("Form submitted");
    setTodos("");
  }

  const deleteTodo = (idx) => {
    const deleteT = [...allTodos];
    deleteT.splice(idx, 1);
    setAllTodos(deleteT);
  }

  return (
    <div className='bg-[#0f0529] h-screen w-full text-white flex justify-center'>
      <div className='lg:bg-[#4A2574] lg:h-3/4 flex flex-col p-4 lg:m-25 rounded-md lg:w-1/3 lg:justify-start lg:items-center'>
      <h1 className='text-4xl font-bold p-10'>Todo App</h1>
      <Form submitHandler={submitHandler} todos={todos} setTodos={setTodos} />
      <List allTodos={allTodos} deleteTodo={deleteTodo} />
      </div>
    </div>
  )
}

export default App