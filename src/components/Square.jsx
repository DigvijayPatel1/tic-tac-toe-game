import React from "react";

export default function Square({ Click, value }) {
  return (
    <button 
      onClick={Click} 
      className="w-24 h-24 flex items-center justify-center text-4xl font-bold border rounded-lg hover:bg-gray-200 transition"
    >
      {value}
    </button>
  )
}
