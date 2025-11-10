import React from "react";
import "./Column.css";
import { Task } from "../Task/Task";

export const Column = ({ column, addRuleInsideGroup,handleEditRule,handleDeleteRule={handleDeleteRule} }) => {
  return (
    <div className="column">
      {/* <h4>{column.name}</h4> */}

      <div >
        {column.tasks.map((task) => (
          <Task key={task.id} {...task} column={column.type} handleEditRule={handleEditRule} columnId ={column.id} handleDeleteRule={handleDeleteRule}/>
        ))}
      </div>

      {column.type === "group" && (
        <button
        className="btn"
         style={{width : "100px"}}
          onClick={() => addRuleInsideGroup(column.id)}
        >
          ➕ Add Rule
        </button>
      )}
    </div>
  );
};
