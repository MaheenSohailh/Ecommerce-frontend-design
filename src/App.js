import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import Country from "./components/Country";
import Services from "./components/Services";
import Recommended from "./components/Recommended";
import Sendinquiry from "./components/Sendinquiry";
import Electronics from "./components/Electronics";
import Outdoor from "./components/Outdoor";
import DealsAndOffers from "./components/DealsAndOffers";
import Hero from "./components/Hero";
import Products from "./pages/Products";
import Productsgrid from "./pages/Productsgrid";
import Productdetail from "./pages/Productdetail";
import Mycart from "./pages/Mycart";

function Layout() {
  const location = useLocation();

  const hideHomeSections = ["/Products", "/Productsgrid", "/Productdetail", "/Mycart"].some(path =>
    location.pathname.startsWith(path)
  );

  const hideHeader = location.pathname === "/Mycart";

  return (
    <>
      {!hideHeader && <Header />}

      <main className="min-h-[70vh]">
        {!hideHomeSections && (
          <>
            <Hero />
            <DealsAndOffers />
            <Outdoor />
            <Electronics />
            <Sendinquiry />
            <Recommended />
            <Services />
            <Country />
          </>
        )}

        <Routes>
          <Route path="/Products/*" element={<Products />} />
          <Route path="/Productsgrid" element={<Productsgrid />} />
          <Route path="/Productdetail" element={<Productdetail />} />
          <Route path="/Mycart" element={<Mycart />} />
        </Routes>
      </main>

      {!location.pathname.startsWith("/Productdetail") &&
        !location.pathname.startsWith("/Mycart") && <Newsletter />}

      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;