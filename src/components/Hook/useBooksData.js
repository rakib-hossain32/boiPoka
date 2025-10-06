import axios from "axios";
import { useEffect, useState } from "react";

const useBooksData = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true)
    axios(
      "https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json"
    )
      .then((data) => setBooks(data.data))
      .catch((err) => setError(err))
      .finally(()=> setLoading(false))
  }, []);

  return { books, loading, error };
};

export default useBooksData;
