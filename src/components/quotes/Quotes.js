import React from "react";
import QuoteCard from "./QuoteCard";
import CategoryForm from "./CategoryForm";

  const Quotes=({quotes, categories, category, handleCategoryChange})=>{
  return (
<section className="all-quotes">
<div className="quotes wrapper">
  <div className="category-header">
  <p>Browse through your collection of quotes</p>
  </div>
    <CategoryForm
    categories={categories}
    category={category}
    handleCategoryChange={handleCategoryChange}/>
    {quotes.map((quote) => (
  <QuoteCard key={quote.id} quote={quote} />
))}
    </div>
  </section>
  );
};
export default Quotes;