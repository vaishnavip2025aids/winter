
import React from "react";

const Input = ({ className = "", type = "text", ...props }) => {
  return (
    <input
      type={type}
      className={`w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 ${className}`}
      {...props}
    />
  );
};

export { Input };
