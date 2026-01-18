import React from 'react'

const Form = (props) => {
  return (
    <div>
      <form onSubmit={props.submitHandler}>
        <input
          type='text'
          placeholder='Enter your todo'
          className='border-2 border-[#9e72c3] outline-0 text-white p-2 rounded-md m-2'
          required
          value={props.todos}
          onChange={(e) => props.setTodos(e.target.value)}
        />
        <button
          type='submit'
          className='bg-[#9e72c3] text-white p-2 rounded-md hover:bg-purple-700'
        >
          Add Todo
        </button>
      </form>
    </div>
  )
}

export default Form