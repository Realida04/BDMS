import { Link } from "react-router-dom";
import "./App.css";
import AppRouter from "./lib/routes/AppRouter";
import Home from "./pages/PublicPreview/Hero";

function App() {
  return (
    <>
      <AppRouter />
    </>
  );
}

export default App;
