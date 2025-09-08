import Navbar from "./components/Navbar/Navbar"
import SideBar from "./components/Sidebar/Sidebar"
import {Route, Routes} from "react-router-dom"
import AddProduct from "./pages/AddProduct/AddProduct"
import ListProduct from "./pages/ListProduct/ListProduct"
import Orders from "./pages/Orders/Orders"
function App() {
  const url = "https://food-delivery-website-backend-20.vercel.app/"
  return (
    <div>
      <Navbar />
      <hr />
      <div className="app-content">
        <SideBar />
        <Routes>
          <Route path="/add" element={<AddProduct url={url}/>} ></Route>
          <Route path="/list" element={<ListProduct url={url}/>} ></Route>
          <Route path="/orders" element={<Orders url={url}/>} ></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
