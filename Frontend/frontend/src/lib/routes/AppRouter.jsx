import { Routes, Route } from "react-router-dom";
import Login from '../../pages/Auth/login'
import Register from "../../pages/Auth/Register";
import Donor from "../../pages/PublicPreview/Donor";
import Home from "../../pages/PublicPreview/Home";
import AdminDashBoard from "../../pages/Admin/AdminDashboard"
import PatientDashboard from "../../pages/Patient/PatientDashboard";




const AppRouter = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<NavBar/>}/> */}
      
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={<Donor />} />
     <Route path ="/patient" element={<PatientDashboard/>}/>
      <Route path ="/admin" element={<AdminDashBoard/>}/>

    </Routes>
  );
};
export default AppRouter;
