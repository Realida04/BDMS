import { Routes, Route } from "react-router-dom";
import Login from "../../pages/login";
import Register from "../../pages/Register";
import Hero from "../../pages/PublicPreview/Hero";
import Donor from "../../pages/PublicPreview/Donor";
import About from "../../pages/PublicPreview/About";
import Contact from "../../components/contact";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/donor" element={<Donor />} />
      <Route path="about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
  );
};
export default AppRouter;
