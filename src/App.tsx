import { BrowserRouter, Link, Route, Routes } from "react-router"
import Home from "./components/Home"
import Student from "./components/Student"
import NotFound from "./components/NotFound"
import { Provider } from "react-redux"
import { persistor, store } from "./redux/store"
import { PersistGate } from "redux-persist/integration/react"

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/student" element={<Student/>} />
            <Route path="*" element={<NotFound/>} />
          </Routes>
        </BrowserRouter>    
      </PersistGate>
    </Provider>
  )
}

export default App
