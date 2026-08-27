import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import FormArticle from "./pages/FormArticle";
import Preview from "./pages/Preview";

function App() {
   return (
      <Router>
         <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            {/* Navigasi Utama (Polos, hanya alignment horizontal) */}
            <nav
               style={{
                  display: "flex",
                  gap: "20px",
                  paddingBottom: "15px",
                  borderBottom: "1px solid black",
                  marginBottom: "20px",
               }}>
               <Link to="/">Dashboard (All Posts)</Link>
               <Link to="/add">Add New</Link>
               <Link to="/preview">Preview</Link>
            </nav>

            {/* Tempat halaman akan dirender */}
            <Routes>
               <Route path="/" element={<Dashboard />} />
               <Route path="/add" element={<FormArticle />} />
               {/* Route untuk edit, membutuhkan ID artikel di URL */}
               <Route path="/edit/:id" element={<FormArticle />} />
               <Route path="/preview" element={<Preview />} />
            </Routes>
         </div>
      </Router>
   );
}

export default App;
