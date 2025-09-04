import React from 'react';

const AnimatedLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={"crezia-logo-neo " + className} aria-hidden>
    <span>CZ</span>
  </div>
);

const Header: React.FC = () => {
  return (
    <header className="crezia-header">
      <div className="crezia-header-bg" />
      <div className="crezia-header-particles">
        <div className="crezia-particle" />
        <div className="crezia-particle" />
        <div className="crezia-particle" />
        <div className="crezia-particle" />
        <div className="crezia-particle" />
        <div className="crezia-particle" />
      </div>
      <div className="crezia-header-inner flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <AnimatedLogo className="logo-sm" />
          <h1 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-100 via-sky-200 to-indigo-300">Crezia</h1>
        </div>
        <div className="text-xs md:text-sm text-slate-300 text-center tagline-rotator">
          <span className="tagline-text tagline-text-1">
            AI Text <span className="tagline-arrow" aria-hidden>→</span> Image Generator
          </span>
          <span className="tagline-text tagline-text-2">
            Developed by Akash S
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;