import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./components/Home"
import NotFound from "./components/NotFound"
import Products from "./components/Products"
import ProductDetails from "./components/ProductDetails"
import Counter from "./components/Counter"
import Students from "./components/Students"

const App = () => {
  return (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/students" element={<Students/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/product/:slug" element={<ProductDetails/>} />
            <Route path="/counter" element={<Counter/>} />
            <Route path="*" element={<NotFound/>} />
          </Routes>
        </BrowserRouter>    
  )
}

export default App
