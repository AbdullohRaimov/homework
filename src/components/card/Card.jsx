import React from "react";
import "./Card.css";

function Card({ rasm, name, ish, soxa }) {
  return (
    <div className="card">
      <img src={rasm} alt={name} />
      <h3>{name}</h3>
      <p className="job">{ish}</p>
      <p className="field">{soxa}</p>
    </div>
  );
}

export default Card;