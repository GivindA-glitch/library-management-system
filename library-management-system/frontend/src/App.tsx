import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BookList from "./Pages/BookList";
import BookForm from "./Pages/BookForm";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    localStorage.getItem("token") !== null
  );

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/" />
              : <Login setIsAuthenticated={setIsAuthenticated} />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated
              ? <Navigate to="/" />
              : <Register />
          }
        />

        <Route
          path="/"
          element={
            isAuthenticated
              ? <BookList setIsAuthenticated={setIsAuthenticated} />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/add"
          element={
            isAuthenticated
              ? <BookForm />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/edit/:id"
          element={
            isAuthenticated
              ? <BookForm />
              : <Navigate to="/login" />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;