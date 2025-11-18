
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
        AI Screen Reader
      </h1>
      <p className="mt-3 text-lg text-gray-400">
        Your personal text-to-speech assistant, powered by Gemini.
      </p>
    </header>
  );
};

export default Header;
