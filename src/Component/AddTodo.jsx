import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import {addtodo,removetodo} from '../features/Todo/Todoslice'

function Todos() {

    const [input, setinput]= useState('')
    const disatch = useDispatch()

    const handler=(e)=>{
        // e.prevent.Default()
        e.preventDefault()

        disatch(addtodo(input));
        setinput('')
    }
  return (
    <div>
      
<form onSubmit={handler}>

      <input type="text" value={input} onChange={(e)=>setinput(e.target.value)} />
<button type='submit'> add</button>
</form>

    </div>
  )
}

export default Todos
