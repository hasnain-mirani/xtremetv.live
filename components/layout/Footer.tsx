import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t mt-10">
      <div className="max-w-5xl mx-auto px-4 py-6 text-xs text-gray-500 flex justify-between">
        <span>© {new Date().getFullYear()} IPTV</span>
        <span>Made with Next.js</span>
      </div>
    </footer>
  );
};

export default Footer;
