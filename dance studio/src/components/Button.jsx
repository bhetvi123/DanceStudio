import React from 'react';

export default function Button({ text, type = "button", disabled, color = "blue", onClick }) {
    const colors = {
        orange: "bg-orange-600 hover:bg-orange-700",
        blue: "bg-blue-600 hover:bg-blue-700",
        green: "bg-green-600 hover:bg-green-700",
        red: "bg-red-600 hover:bg-red-700",
        gray: "bg-gray-600 hover:bg-gray-700"
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`w-full text-white font-bold py-3 px-6 rounded-lg transition disabled:opacity-50 ${colors[color] || colors.orange}`}
        >
            {text}
        </button>
    );
}
