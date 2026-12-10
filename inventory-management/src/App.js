
import { BrowserRouter, Routes,Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Menu";
import { Toaster } from "react-hot-toast";
import TableQr from "./pages/TableQr";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
   <BrowserRouter>
    <Routes>
     <Route path="/" element={<Home/>}/>
     <Route path="/dashboard" element={<Dashboard/>}/>
     <Route path="/menu" element={<Menu/>}/>
     <Route path="/tables" element={<TableQr/>}/>
     <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </BrowserRouter>

<Toaster position="top right"/>
    </>
  );
}

export default App;
