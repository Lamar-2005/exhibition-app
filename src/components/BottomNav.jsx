import React from 'react';
import './BottomNav.css';

function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button className="active" type="button">Home</button>
      <button type="button">Pass</button>
      <button type="button">Map</button>
      <button type="button">More</button>
    </nav>
  );
}

export default BottomNav;
