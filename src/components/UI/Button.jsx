// components/Button.jsx
import React from "react";
import classNames from "classnames";

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}) {
  const base = "py-2 px-4 rounded text-sm font-semibold transition duration-200";

  const styles = {
    primary: "bg-orange-500 text-white text-[16px] hover:bg-orange-600",
    secondary: "border border-gray-400 text-gray-800 hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-green-600 text-white hover:bg-green-700",
    facebook: "bg-[#f2f2f2] text-[#3B5998]  text-[14px] hover:bg-gray-300",
    google: "bg-[#f2f2f2] text-gray-900 text-[14px] hover:bg-gray-300",
  };

  return (
    <button
      className={classNames(base, styles[variant], fullWidth && "w-full", className)}   
      {...props}
    >
      {children}
    </button> 
  );
}
