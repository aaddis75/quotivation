import React from "react";
import { Filter } from "react-feather";

const CategoryForm = ({ categories, category, handleCategoryChange }) => {
  return (
    <div className="category-form">
        <Filter />
      <label htmlFor="category">Filter Quotes:</label>
      <select 
      id="category" 
      name="category" 
      value={category}
      onChange={handleCategoryChange}
      >

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryForm;
