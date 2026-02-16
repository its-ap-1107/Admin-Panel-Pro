import React from "react";

const Button = ({ text, onClick, type = "button", className = "", disabled = false }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300 ease-in-out transform hover:scale-105 ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
        >
            {text}
        </button>
    );
};

export default Button;
