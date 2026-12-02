
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = ({ onSwitch }) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password.length < 8) {
            setMessage("Password must contain at least 8 characters");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await API.post(
                "/auth/register",
                formData
            );

            setMessage(response.data.msg);

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            setTimeout(() => {
                if (onSwitch) {
                    onSwitch();
                } else {
                    navigate("/login");
                }
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.msg || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-5">

            <form
                onSubmit={handleRegister}
                className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-lg"
            >

                <h1 className="text-center text-3xl font-bold text-blue-600">
                    Create Account
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    minLength={3}
                    className="w-full rounded border p-3"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full rounded border p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                {message && (
                    <p className="text-center text-sm text-blue-600">
                        {message}
                    </p>
                )}

                <p className="text-center">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={() => onSwitch ? onSwitch() : navigate("/login")}
                        className="font-semibold text-blue-600"
                    >
                        Login
                    </button>
                </p>

            </form>
        </div>
    );
};

export default Register;
