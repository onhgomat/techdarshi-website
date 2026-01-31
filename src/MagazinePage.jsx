import React from "react";
import { useParams } from "react-router-dom";
import { magazines } from "../App";

function MagazinePage() {
  const { id } = useParams();
  const mag = magazines.find((m) => m.id === parseInt(id));

  if (!mag) return <p>Magazine not found.</p>;

  const month = new Date(mag.date).toLocaleString("default", { month: "long" });

  return (
    <div className="magazine-page" style={{ padding: "30px" }}>
      <h1>{mag.title}</h1>
      <p>{month}</p>

      <img
        src={mag.image}
        alt={mag.title}
        style={{ width: "100%", borderRadius: "15px", marginTop: "20px" }}
      />
    </div>
  );
}

export default MagazinePage;
