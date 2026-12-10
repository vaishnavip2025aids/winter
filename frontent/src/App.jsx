
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import Task from "./pages/Task";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AIChat from "./pages/AIChat";
import Chat from "./components/Chat";

import Login from "./components/Login";
import Register from "./components/Register";
import SocketDemo from "./SocketDemo";
import SendMessage from "./SendMessage";

const App = () => {
  const [user, setUser] = useState(null);

  return (
    <>
      <Navbar />
      <SendMessage />
      <SocketDemo />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <Login onLogin={setUser} />
          }
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/service" element={<Service />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/ai" element={<AIChat />} />

        <Route path="/chat" element={<Chat />} />



        <Route path="/task" element={<Task />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/productDetails/:id"
          element={<ProductDetails />}
        />

        <Route
          path="*"
          element={
            <div className="p-10 text-center">
              <h1 className="text-2xl font-bold">
                404 - Page Not Found
              </h1>
            </div>
          }
        />
      </Routes>
    </>
  );
};

export default App;
