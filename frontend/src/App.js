import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from '@/pages/Home';
import Restaurant from '@/pages/Restaurant';
import Cart from '@/pages/Cart';
import Tracking from '@/pages/Tracking';
import { Toaster } from '@/components/ui/sonner';
import "@/App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/tracking" element={<Tracking />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
