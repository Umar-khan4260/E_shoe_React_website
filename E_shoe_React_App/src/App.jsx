import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Testimonial from "./components/Testimonial";
import HeroSection from "./components/HeroSection";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./components/Home.jsx";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Shop from "./components/Shop.jsx";
import Contact from "./components/Contact.jsx";
import Login from "./components/Login.jsx";
import SignUP from "./components/SignUP.jsx";
import Cart from "./components/Cart.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Navbar />
        <Home />
        <Footer />
      </div>
    ),
  },
  {
    path: "/shop",
    element: (
      <div>
        <Navbar />
        <Shop />
        <Footer />
      </div>
    ),
  },
  {
    path: "/contact",
    element: (
      <div>
        <Navbar />
        <Contact />
        <Footer />
      </div>
    ),
  },
    {
    path: "/login",
    element: (
      <div>
        <Navbar />
        <Login />
        <Footer />
      </div>
    ),
  },
  {
    path: "/sign-up",
    element: (
      <div>
        <Navbar />
        <SignUP />
        <Footer />
      </div>
    ),
  },
  {
    path: "/cart",
    element: (
      <div>
        <Navbar />
        <Cart />
        <Footer />
      </div>
    ),
  }

]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
