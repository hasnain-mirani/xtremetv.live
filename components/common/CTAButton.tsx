"use client";
import React from "react";

export type CTAButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

const CTAButton: React.FC<CTAButtonProps> = ({ loading, children, className = "", ...rest }) => {
  return (
    <button
      {...rest}
      className={`rounded-xl px-4 py-2 font-medium bg-black text-white disabled:opacity-60 ${className}`}
      disabled={loading || rest.disabled}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
};

export default CTAButton;
