import FavoriteQuoteCard from "./FavoriteQuoteCard";
const FavoriteQuotes = ({ favoriteQuotes, maxFaves, removeFromFavorites }) => {
  const remainingQuotes = maxFaves - favoriteQuotes.length;

  return (
    <section className="favorite-quotes">
      <div className="wrapper quotes">
        <h3>Top {maxFaves} favorite quotes</h3>
        {favoriteQuotes.length > 0 && (
          <ul>
            {favoriteQuotes.map((quote, index) => (
              <FavoriteQuoteCard
                quote={quote}
                key={quote.id}
                removeFromFavorites={removeFromFavorites}
                listPosition={index + 1}
              />
            ))}
          </ul>
        )}
        {favoriteQuotes.length < maxFaves && (
          <div className="favorite-quotes-description">
            <p>
              You can add {remainingQuotes} more{" "}
              {remainingQuotes === 1 ? "quote" : "quotes"} to your top{" "}
              {maxFaves} favorites by selecting from the options below.
              <br /> Once you choose, they will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FavoriteQuotes;
