import React from "react";

function Filter({ setCategory }) {
  return (
    <select onChange={(e) => setCategory(e.target.value)}>
      <option value="All">All</option>
      <option value="Electronics">Electronics</option>
      <option value="Fashion">Fashion</option>
      <option value="Accessories">Accessories</option>
    </select>
  );
}

export default Filter;