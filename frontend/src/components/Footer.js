import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
        <p>
          Built with React, Node.js, and MongoDB |
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
