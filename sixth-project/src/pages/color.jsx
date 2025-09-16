import React, { useState, useEffect } from "react";

const Color = () => {
  const [bgColor, setBgColor] = useState("pink");

  useEffect(() => {
    document.body.style.backgroundColor = bgColor;

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [bgColor]);

  return (
    <div style={{ margin: "100px" }}>
      <button
      
        onClick={() => setBgColor("red")}
        className=" p-10 border rounded-3xl bg-red-600 text-white font-bold"
      >
        Red
      </button>
      <button
        onClick={() => setBgColor("blue")}
        className=" p-9 border rounded-3xl bg-blue-600 text-white font-bold"
      >
        Blue
      </button>
      <button
        onClick={() => setBgColor("green")}
        className=" p-8 border rounded-3xl bg-green-600 text-white font-bold"
      >
        Green
      </button>
    </div>
  );
};

export default Color;
