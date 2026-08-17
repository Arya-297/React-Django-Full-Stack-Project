import { BrowserRouter,Route,Routes,} from "react-router-dom"//Navigate
import Login from "./page/Login"
import Home from "./page/Home"
import NotFound from "./page/NotFound"
import Register from "./page/Register"
import ProtectionRoute from "./componenets/Protected"
  

// function Logout(){
//   localStorage.clear()
//   return <Navigate to="Login"/>
// }
// function RegisterLogout(){
//   localStorage.clear()
//   return <Register/>
// }

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route 
      path="/"
      element={
        <ProtectionRoute>
          <Home/>
        </ProtectionRoute>
      }
      />
  
    <Route path="/login"  element={<Login/>}/>
    <Route path="/Register"  element={<Register/>}/>
    <Route path="*"  element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App