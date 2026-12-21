import { Routes, Route } from "react-router-dom";
import Login from "../../pages/Auth/login";
import Register from "../../pages/Auth/Register";
import Donor from "../../pages/PublicPreview/Donor";
import Home from "../../pages/PublicPreview/Home";

import AdminLayout from "../../pages/Admin/AdminLayout";
import AdminDashboard from "../../pages/Admin/AdminDashboard";
import Donors from "../../pages/Admin/Donors";

import PatientDashboard from "../../pages/Patient/PatientDashboard";
import ReceivedList from "../../pages/Admin/ReceivedList";
import PatientLayout from "../../pages/Patient/PatientLayout"
import RequestBlood from "../../pages/Patient/RequestBlood";

import MyProfile from "../../pages/Patient/MyProfile";
import MyRequest from "../../pages/Patient/MyRequest";
import BloodRequestsManagement from "../../pages/Admin/bloodRequestsManagement";
import ReceiverManagement from "../../pages/Admin/ReceiverManagement";
import NotificationBell from "../../pages/Admin/NotificationBell";
import { Settings } from "lucide-react";
import Reports from "../../pages/Admin/Reports";
import BloodCampaignTracker from "../../pages/Admin/BloodCampaign";
import PatientCampaigns from "../../pages/Patient/PatientCampaign";
const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={<Donor />} />
      <Route path="/patient" element={<PatientDashboard />} />
     

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />

        <Route path="donors" element={<Donors />} />
        <Route path="receivedList" element={<ReceivedList />} />
        <Route path="bloodRequestManagement" element={<BloodRequestsManagement/>}/>
        <Route path="receiverManagement" element={<ReceiverManagement/>} />
           <Route path="BloodCampaign" element={<BloodCampaignTracker/>}/>
        <Route path="Reports" element={<Reports/>}/>
      </Route>

      <Route path="/patient" element={<PatientLayout/>}>
      <Route index element={<PatientDashboard/>}/>
      <Route path="MyProfile" element={<MyProfile/>}/>
      <Route path="MyRequest" element={<MyRequest/>}/>
      <Route path="RequestBlood" element={<RequestBlood/>}/>
      <Route path="PatientCampaign" element={<PatientCampaigns/>}/>
   
      


      </Route>
    </Routes>
  );
};

export default AppRouter;
