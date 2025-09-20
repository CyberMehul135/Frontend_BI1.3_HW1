import { useState } from "react";
import useFetch from "../useFetch";

const Books = () => {
  const [successMessage, setSuccessMessage] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;
  const { data, loading, error } = useFetch(`${API_URL}/books`);

  const handleDelete = async (bookId) => {
    try {
      const response = await fetch(`${API_URL}/books/${bookId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw "Failed to delete book.";
      }

      const data = await response.json();
      if (data) {
        setSuccessMessage("Book deleted successfully.");
        console.log(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {data ? (
        <ul>
          {data.map((book) => (
            <li key={book._id}>
              {book.title}{" "}
              <button onClick={() => handleDelete(book._id)}>Delete</button>{" "}
            </li>
          ))}
        </ul>
      ) : (
        loading && <p>Loading...</p>
      )}
      <p style={{ color: "red" }}>{successMessage}</p>
    </div>
  );
};

export default Books;
