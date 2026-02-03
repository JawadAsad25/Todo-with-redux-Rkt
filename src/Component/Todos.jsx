import React from 'react'
import { useSelector ,useDispatch } from 'react-redux'
 import { removetodo } from '../features/Todo/Todoslice'

function Todos() {
   const todos = useSelector(state=> state.todo.todos)
   const disptch = useDispatch()
  return (
    <div>
      {todos.map((todos)=>
    <li key={todos.id}>{todos.text}
    <button onClick={()=>disptch(removetodo(todos.id))}>
        
        delete</button>
    </li>
    )}
    </div>
  )
}

export default Todos
