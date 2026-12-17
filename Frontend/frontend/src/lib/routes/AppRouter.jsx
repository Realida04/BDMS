import { Routes, Route } from "react-router-dom";
import Login from "../../pages/login";
import Register from "../../pages/Register";
import Donor from "../../pages/PublicPreview/Donor";
import Home from "../../pages/PublicPreview/Home";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={<Donor />} />

    </Routes>
  );
};
export default AppRouter;
