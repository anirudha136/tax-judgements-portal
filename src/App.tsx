import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import { ensureDefaultAdmin } from "./utils/auth";

function App() {
  useEffect(() => {
    ensureDefaultAdmin();
  }, []);

  console.log("App component rendering");

  return (
    <div className="app">
      <h1>Tax Judgements Portal - Test</h1>
      <Navbar />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
