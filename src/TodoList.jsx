import React from 'react'
import { X } from 'lucide-react'
const List = (props) => {
  return (
    <div>
      <ul>
        {props.allTodos.map((todo, index) => (
          <li key={index} className='border-2 flex justify-between border-[#9e72c3] text-white p-2 w-full rounded-md m-2'>
            {todo}
          <X 
            className="cursor-pointer"
            onClick={() => props.deleteTodo(index)}
          />
          </li>
        ))}
        
      </ul>
    </div>
  )
}

export default List