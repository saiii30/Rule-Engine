import React from "react";
import "./Input.css";

export const Input = ({ onSubmit }) => (
  <div className="container">
    <button className="btn" onClick={() => onSubmit("rule")}>Add Rule</button>
    <button className="btn" onClick={() => onSubmit("group")}>Add Group</button>
  </div>
);
