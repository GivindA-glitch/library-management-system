import React, { useEffect, useState } from "react";
import API from "../Services/api";
import { useNavigate } from "react-router-dom";

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
}

interface BookListProps {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

const BookList: React.FC<BookListProps> = ({ setIsAuthenticated }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      const response = await API.get("/books");
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = async (id: number) => {
    try {
      await API.delete(`/books/${id}`);
      fetchBooks();
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    setIsAuthenticated(false);
  };

  return (
    <div style={styles.container}>

      {/* Header Section */}
      <div style={styles.header}>
        <h2 style={styles.heading}>📚 Library Management System</h2>

        <div>
          <button
            style={styles.addButton}
            onClick={() => navigate("/add")}
          >
            + Add New Book
          </button>

          <button
            style={styles.logoutButton}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={styles.tableHeaderRow}>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Author</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id} style={styles.tableRow}>
              <td style={styles.td}>{book.title}</td>
              <td style={styles.td}>{book.author}</td>
              <td style={styles.td}>{book.description}</td>
              <td style={styles.td}>
                <button
                  style={styles.editButton}
                  onClick={() => navigate(`/edit/${book.id}`)}
                >
                  Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  heading: {
    color: "white",
    margin: 0,
  },

  addButton: {
    backgroundColor: "#ffffff",
    color: "#4e73df",
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    marginRight: "10px",
  },

  logoutButton: {
    backgroundColor: "#e74a3b",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
  },

  table: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    borderCollapse: "collapse" as const,
  },

  tableHeaderRow: {
    backgroundColor: "#4e73df",
    color: "white",
  },

  th: {
    padding: "12px",
    textAlign: "left" as const,
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #eee",
  },

  tableRow: {
    transition: "background 0.3s",
  },

  editButton: {
    backgroundColor: "#1cc88a",
    color: "white",
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginRight: "8px",
  },

  deleteButton: {
    backgroundColor: "#e74a3b",
    color: "white",
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default BookList;