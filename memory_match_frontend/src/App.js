import React from 'react';
import GameBoard from './components/GameBoard';

// PUBLIC_INTERFACE
/**
 * Main App component for Memory Match Game
 * Provides the layout structure with header, game board, and footer
 */
function App() {
  return (
    <div className="container">
      <header className="header" role="banner">
        <div className="brand" aria-label="Memory Match Game">
          <div className="brand-badge" aria-hidden="true">
            <span>🧠</span>
          </div>
          <div>
            <div className="brand-title">Memory Match</div>
            <div className="brand-subtitle">Ocean Professional</div>
          </div>
        </div>
      </header>
      <main>
        <div className="board-wrap">
          <GameBoard />
        </div>
      </main>
      <footer className="footer">
        Made with ❤️ • Flip cards to find all pairs
      </footer>
    </div>
  );
}

export default App;
