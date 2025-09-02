import Register from "./components/Register";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import UserDashboard from "./pages/UserDashboard";
function App() {


  return (
    <>
<Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Register />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
</Routes>
    </>
  )
}

export default App;
