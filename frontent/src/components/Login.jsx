
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = ({ onLogin, onSwitch }) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await API.post(
                "/auth/login",
                formData
            );

            setMessage(response.data.msg);

            if (onLogin) {
                onLogin(response.data.user);
            }

            navigate("/task");

        } catch (error) {
            setMessage(
                error.response?.data?.msg || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-5">

            <form
                onSubmit={handleLogin}
                className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-lg"
            >

                <h1 className="text-center text-3xl font-bold text-blue-600">
                    Welcome Back
                </h1>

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
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded bg-blue-600 p-3 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                {message && (
                    <p className="text-center text-sm text-red-600">
                        {message}
                    </p>
                )}

                <p className="text-center">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={() => onSwitch ? onSwitch() : navigate("/register")}
                        className="font-semibold text-blue-600"
                    >
                        Register
                    </button>
                </p>

            </form>
        </div>
    );
};

export default Login;
