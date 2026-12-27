
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#070812] text-white border-t border-white/10">

      <div className="absolute w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full -top-20 left-1/4"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-2xl font-bold tracking-wide">
              KARTHIKA<span className="text-purple-400">.</span>
            </h2>
            <p className="text-gray-400 mt-4 leading-7 max-w-sm">
              Building modern digital experiences through creativity,
              code and continuous learning.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-400">
              <Link className="hover:text-purple-400 transition" to="/home">Home</Link>
              <Link className="hover:text-purple-400 transition" to="/blogs">Blogs</Link>
              <Link className="hover:text-purple-400 transition" to="/admin">Admin</Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Let's Connect</h3>
            <p className="text-gray-400 mb-4">
              Have an idea or opportunity? Let's connect and create something amazing.
            </p>
            <Link
              to="/login"
              className="inline-block px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 hover:scale-105 transition duration-300 font-medium"
            >
              Get In Touch ↗
            </Link>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© 2026 Karthika. All rights reserved.</p>
          <p>Designed & Built with ❤️ by Karthika</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
