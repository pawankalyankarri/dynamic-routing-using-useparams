import { Outlet } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";

function App() {
  return (
   <div className="grid h-screen w-full sm:grid-rows-[20%_1fr]">
    <div className="bg-green-300"><Header/></div>
    <div><Outlet/></div>
   </div>
  );
}

export default App;
