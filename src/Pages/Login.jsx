import React, { useState } from "react";
import axios from "axios";
import Logo from "../assets/Logo/logo.svg";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}shoplogin/`, {
                email,
                password,
            });

            setSuccess("Login Successful!");
            localStorage.setItem("shop_id",res.data.shop_id)
            localStorage.setItem("shop_name",res.data.shop_name)
            console.log(res.data.shop_id)
            alert("Login Successful!");
            navigate("/admin/customer");

        } catch (err) {
            setError(err.response?.data?.error || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFF5EB] p-4">
            <div className="w-full max-w-md backdrop-blur-xl bg-white/30 border border-white/40 shadow-xl rounded-2xl p-8">
                <div className="flex justify-center mb-4">
                    <img src={Logo} alt="Logo" className="w-20 h-20 object-contain drop-shadow" />
                </div>

                {error && <p className="text-red-600 text-center">{error}</p>}
                {success && <p className="text-green-600 text-center">{success}</p>}

                <h2 className="text-xl font-semibold text-center mb-6 text-gray-900">
                    Welcome Admin
                </h2>

                <form onSubmit={handleLogin} className="flex flex-col items-center gap-5">
                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full md:w-80 p-3 rounded-lg bg-white/40 backdrop-blur-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        className="w-full md:w-80 p-3 rounded-lg bg-white/40 backdrop-blur-md border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="w-full md:w-80 p-3 rounded-lg bg-blue-600/80 text-white font-semibold hover:bg-blue-700/90 transition shadow-lg"
                    >
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
}
