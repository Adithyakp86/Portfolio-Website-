import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-4 border-t dark:border-gray-700">
      <div className="max-w-6xl mx-auto text-center">
        <p>© {new Date().getFullYear()} Adithya K P. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;