import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TShirtPage from "./pages/TShirtPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import LookbookPage from "./pages/LookbookPage";
import ArchivePage from "./pages/ArchivePage";
import LenisWrapper from "./components/LenisWrapper";

export default function App() {
  return (
    <LenisWrapper>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/t-shirts" element={<TShirtPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/lookbook" element={<LookbookPage />} />
          <Route path="/archive" element={<ArchivePage />} />
        </Routes>
      </Router>
    </LenisWrapper>
  );
}
