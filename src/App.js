import { useState, useEffect } from "react";
import { Loader } from "react-feather";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import Quotes from "./components/quotes/Quotes";
import FavoriteQuotes from "./components/quotes/FavoriteQuotes";
import Message from "./components/Message";

function App() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("All");
  const [favoriteQuotes, setFavoriteQuotes] = useState(() => {
    const storedFavorites = localStorage.getItem("favoriteQuotes");
    if (storedFavorites !== null) {
      return JSON.parse(storedFavorites);
    }

    return [];
  });

  const maxFaves = 3;
  const [messageText, setMessageText] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const removeMessage = () => {
    setShowMessage(false);
  };

  const quotesUrl =
    "https://gist.githubusercontent.com/skillcrush-curriculum/6365d193df80174943f6664c7c6dbadf/raw/1f1e06df2f4fc3c2ef4c30a3a4010149f270c0e0/quotes.js";

  const categories = [
    "All",
    "Leadership",
    "Empathy",
    "Motivation",
    "Learning",
    "Success",
    "Empowerment",
  ];

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const response = await fetch(quotesUrl);
      const data = await response.json();
      setQuotes(data);
    } catch (e) {
      console.log("There was an error:", e);
    }
    setLoading(false);
  };

  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
  };

  const addToFavorites = (quoteId) => {
    const selectedQuote = quotes.find((quote) => quote.id === quoteId);
    const alreadyFavorite = favoriteQuotes.find(
      (favoriteQuote) => favoriteQuote.id === selectedQuote.id,
    );
    if (alreadyFavorite) {
      setMessageText("This quote is already in your favorites. Choose another");
      setShowMessage(true);
    } else if (favoriteQuotes.length < maxFaves) {
      setFavoriteQuotes((prevFavorites) => [...prevFavorites, selectedQuote]);
      console.log("Added to favorites!");
    } else {
      setMessageText(
        "Max number of Favorite Quotes reached. Please delete one to add another!",
      );
      setShowMessage(true);
    }
  };

  const removeFromFavorites = (quoteId) => {
    const updatedFavorites = favoriteQuotes.filter((quote) => {
      return quote.id !== quoteId;
    });
    setFavoriteQuotes(updatedFavorites);
  };

  const filteredQuotes =
    category === "All"
      ? quotes
      : quotes.filter((quote) => quote.categories.includes(category));

useEffect(() => {
  localStorage.setItem("favoriteQuotes", JSON.stringify(favoriteQuotes));
}, [favoriteQuotes]);

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <div className="App">
      {showMessage && (
        <Message messageText={messageText} removeMessage={removeMessage} />
      )}
      <Header />
      <main>
        <FavoriteQuotes
          favoriteQuotes={favoriteQuotes}
          maxFaves={maxFaves}
          removeFromFavorites={removeFromFavorites}
        />
        {loading ? (
          <Loader />
        ) : (
          <Quotes
            quotes={filteredQuotes}
            categories={categories}
            category={category}
            handleCategoryChange={handleCategoryChange}
            addToFavorites={addToFavorites}
            favoriteQuotes={favoriteQuotes}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
export default App;
