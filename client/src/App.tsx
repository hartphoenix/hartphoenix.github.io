import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PostList } from "./PostList";
import { PostDetail } from "./PostDetail";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="site">
        <header className="site-header">
          <h1>Hart's Blog</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/blog" replace />} />
            <Route path="/blog" element={<PostList />} />
            <Route path="/blog/:slug" element={<PostDetail />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <p>&copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
