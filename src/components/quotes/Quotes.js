import React from "react";
import QuoteCard from "./QuoteCard";
import CategoryForm from "./CategoryForm";

  const Quotes=({quotes, categories, category, handleCategoryChange, addToFavorites, favoriteQuotes})=>{
  return (
<section className="all-quotes">
<div className="quotes wrapper">
  <div className="category-header">
  <h2>Pick your favorite quotes below.</h2>
   <p>{category !== "All" && category} {quotes.length} {quotes.length === 1 ? "quote" : "quotes"}</p>
  </div>
    <CategoryForm
    categories={categories}
    category={category}
    handleCategoryChange={handleCategoryChange}/>
    {quotes.map((quote) => (
  <QuoteCard key={quote.id} quote={quote} addToFavorites={addToFavorites} favoriteQuotes={favoriteQuotes}/>
))}
    </div>
  </section>
  );
};
export default Quotes;