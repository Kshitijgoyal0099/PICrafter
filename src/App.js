import "./App.css";
import { Routes, Route, Outlet } from "react-router-dom";
import Home from "./components/homePage/home";
import Search from "./components/searchPage/search";
import About from "./components/aboutPage/about";
import Contact from "./components/contactPage/contact";
import DisplayImage from "./components/displayImagePage/displayImage";
import EditImage from "./components/editImagePage/editImage";
import Footer from "./components/shared/footer";
import Header from "./components/shared/header";

const AppLayout = () => (
  <>
    <Header />
    <Outlet />
  </>
);

export default function App() {
  return (
    <div className="app-wrapper">
      <div className="app-content">
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/image/:id" element={<DisplayImage />} />
            <Route path="/image/:id/edit" element={<EditImage />} />
          </Route>
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
