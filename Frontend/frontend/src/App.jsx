import { Link } from "react-router-dom";
import "./App.css";
import AppRouter from "./lib/routes/AppRouter";
import Home from "./pages/PublicPreview/Hero";
import NavBar from "./components/Navbar";

function App() {
  return (
    <>
    <NavBar />
      <AppRouter />
    </>
  );
}

export default App;
