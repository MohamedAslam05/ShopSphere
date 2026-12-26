import React from "react";

function Sidebar({ setCategory }) {
  return (
    <div className="sidebar">
      <p onClick={()=>setCategory("All")}>All</p>
      <p onClick={()=>setCategory("Electronics")}>Electronics</p>
      <p onClick={()=>setCategory("Fashion")}>Fashion</p>
      <p onClick={()=>setCategory("Accessories")}>Accessories</p>
      <p onClick={()=>setCategory("Footwear")}>Footwear</p>
      <p onClick={()=>setCategory("Bags")}>Bags</p>
      <p onClick={()=>setCategory("Gadgets")}>Gadgets</p>
    </div>
  );
}

export default Sidebar;