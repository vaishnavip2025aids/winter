
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-blue-700 p-4">
            <div className="flex flex-wrap gap-6">

                <Link to="/" className="text-white">
                    Home
                </Link>

                <Link to="/task" className="text-white">
                    Tasks
                </Link>

                <Link to="/products" className="text-white">
                    Products
                </Link>

                <Link to="/about" className="text-white">
                    About
                </Link>

                <Link to="/service" className="text-white">
                    Service
                </Link>

                <Link to="/ai" className="text-white">
                    AI
                </Link>

                <Link to="/contact" className="text-white">
                    Contact
                </Link>

                <Link to="/chat" className="text-white">
                    Chat
                </Link>

                <Link to="/login" className="text-white">
                    Login
                </Link>

                <Link to="/register" className="text-white">
                    Register
                </Link>

            </div>
        </nav>
    );
};

export default Navbar;
