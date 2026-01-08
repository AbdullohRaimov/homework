import React from "react";
import "./block.css";

function Block({ rasm, title, text }) {
  return (
    <div className="block">
      <img src={rasm} alt={title} />
      <h3>{title}</h3>
      <p>{text}</p>
      <button>Read more</button>
    </div>
  );
}

export default Block;
