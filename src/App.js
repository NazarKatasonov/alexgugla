import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Who from "./pages/Who";
import Where from "./pages/Where";
import Facts from "./pages/Facts";
import Bio from "./pages/Bio";
import Songs from "./pages/Songs";
import NotFound from "./pages/NotFound";
import ThemeToggle from "./ThemeToggle";


export default function App() {
  return (
    
    <Routes>
      
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="who" element={<Who />} />
        <Route path="where" element={<Where />} />
        <Route path="facts" element={<Facts />} />
        <Route path="bio" element={<Bio />} />
        <Route path="songs" element={<Songs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}