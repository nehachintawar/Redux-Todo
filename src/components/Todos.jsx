import React from "react";
import { useSelector, useDispatch } from 'react-redux'
import {removeTodo} from '../features/todo/todoSlice'
function Todos() {
    const todos = useSelector(state => state.todos);
       const dispatch = useDisplatch()

    return (


        <div>
           <div>Todos</div>
           {todos.map((todo) => (
            <li className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded-2xl" key={todo.id}>
          
          <div className="text-white">{todo.text}</div>
         
            <button onClick ={() => dispatch(removeTodo(todo.id))}
            >X</button>
            </li>
           ))}
        </div>
    )
}