import { Routes, Route } from "react-router-dom";
import Login from '../../pages/login'
import Register from "../../pages/Register";
import Donor from "../../pages/PublicPreview/Donor";
import Home from "../../pages/PublicPreview/Home";
import PatientDashBoard from "../../pages/Patient/patientDashboard";
import AdminDashBoard from "../../pages/Admin/AdminDashboard";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={<Donor />} />
      <Route path="/patient" element= {<PatientDashBoard/>}/>
      <Route path ="/admin" element={<AdminDashBoard/>}/>

    </Routes>
  );
};
export default AppRouter;
