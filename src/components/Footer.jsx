import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-auto">
      <div className="container">
        <p className="mb-1">© {new Date().getFullYear()} Dhivakar.S | All Rights Reserved</p>
        <small>Made with ❤️ using React and Bootstrap</small>
      </div>
    </footer>
  );
}

export default Footer;
