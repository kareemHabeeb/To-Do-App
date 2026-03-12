import React from 'react'

const Doit = ({item,index,deleteTodo,editTodo}) => { 
return ( <li> <span className="task-text">{item}</span> 


  <div className="task-buttons"> 
    <button className="edit-btn" onClick={() => editTodo(index)}>
      Edit
    </button>

    <button className="delete-btn" onClick={() => deleteTodo(index)}>
      Delete
    </button>
  </div>
</li>

)
}

export default Todoitem
