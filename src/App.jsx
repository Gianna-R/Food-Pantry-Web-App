import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import LoginAccount from "./Components/Login Account/LoginAccount.jsx";
import GeneralAccount from "./Components/General Account/GeneralAccount.jsx";
import PantryRole from "./Components/Pantry Role/PantryRole.jsx";
import VolunteerForm from "./Components/Volunteer Form/VolunteerForm.jsx";
import "./App.css";

function App() {
 return(
  <BrowserRouter>
  <Routes>
    <Route path ="/" element= {<Navigate to="/login" replace />} />
    <Route path = "/login" element={<LoginAccount />} />
    <Route path = "/signup" element={<GeneralAccount />} />
    <Route path = "/roles" element={<PantryRole />} />
    <Route path = "/volunteerform" element={<VolunteerForm />} />
  </Routes>
  </BrowserRouter>
 );
}

export default App;
