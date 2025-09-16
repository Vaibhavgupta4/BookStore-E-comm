import React from "react";
import Home from "./pages/Home.jsx";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import AllBooks from "./pages/AllBooks.jsx";
import Login from "./pages/login.jsx";
import SignUp from "./pages/signUp.jsx";
import Cart from "./pages/cart.jsx";
import Profile from "./pages/profile.jsx"
import ViewBookDetails from "./components/viewBookDetails.jsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/allBooks" element={<AllBooks />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/bookCard" element={<bookCard />} />
        <Route path="/view-book/:id" element={<ViewBookDetails />} />
      </Routes>
      <Footer />
    </>
  );
}