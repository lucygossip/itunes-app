import "./App.css";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { useState, useEffect } from "react";

function App() {
  const [token, setToken] = useState(null);
  useEffect(() => {
    // Generate token and set state
    async function fetchToken() {
      try {
        const res = await fetch("http://localhost:8080/api/token");
        const data = await res.json();
        setToken(data.token);
      } catch (error) {
        console.error("Failed to fetch token:", error);
      }
    }
    fetchToken();
  }, []);
  if (!token) return <div>Loading...</div>; // Display if no token is present
  return (
    <div className="App">
      <Header />
      <Routes>
        {/* Token gets passed into Home, to be passed onto components that need it */}
        <Route exact path="/" element={<Home token={token} />} />
      </Routes>
    </div>
  );
}

export default App;
