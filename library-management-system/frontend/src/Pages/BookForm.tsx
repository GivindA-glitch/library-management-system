import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../Services/api";

const BookForm = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch book data
  useEffect(() => {
    if (id) {
      API.get(`/books/${id}`)
        .then((res) => {
          setTitle(res.data.title);
          setAuthor(res.data.author);
          setDescription(res.data.description);
        })
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const bookData = { title, author, description };

    try {
      if (id) {
        // Update book
        await API.put(`/books/${id}`, { id: Number(id), ...bookData });
      } else {
        // Create book
        await API.post("/books", bookData);
      }

      navigate("/");
    } catch (error) {
      console.error("Error saving book:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{id ? "Edit Book" : "Add Book"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Author:</label><br />
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description:</label><br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          {id ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default BookForm;