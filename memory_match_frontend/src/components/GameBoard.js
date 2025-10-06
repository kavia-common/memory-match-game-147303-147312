import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Card from './Card';

// Available emojis for the game
const EMOJIS = ['🐶','🐱','🦊','🐻','🐼','🐨','🐯','🦁','🐷','🐸','🐵','🦄','🐙','🐢','🐳','🐝','🦋','🌸'];

/**
 * Creates and shuffles a deck of cards
 * @param {number} size - Grid size (4 or 6)
 * @returns {Array} Shuffled deck of card objects
 */
function makeDeck(size) {
  const pairs = (size * size) / 2;
  const chosen = EMOJIS.slice(0, pairs);
  const deck = [...chosen, ...chosen].map((v, i) => ({ 
    id: i + '-' + v, 
    value: v 
  }));
  
  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  
  return deck;
}

// PUBLIC_INTERFACE
/**
 * GameBoard component - Main game logic and rendering
 * Manages game state, card flipping, matching logic, and player stats
 */
export default function GameBoard() {
  const [size, setSize] = useState(4); // supports 4 or 6
  const [deck, setDeck] = useState(() => makeDeck(4));
  const [flipped, setFlipped] = useState([]); // ids of currently flipped (max 2)
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [isBusy, setIsBusy] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const timerRef = useRef(null);
  const [seconds, setSeconds] = useState(0);

  // Timer effect
  useEffect(() => {
    timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // PUBLIC_INTERFACE
  /**
   * Resets the game to initial state
   * @param {number} newSize - Optional new board size
   */
  const reset = useCallback((newSize = size) => {
    setDeck(makeDeck(newSize));
    setFlipped([]);
    setMatched(new Set());
    setMoves(0);
    setSeconds(0);
  }, [size]);

  // Reset when size changes
  useEffect(() => { 
    reset(size); 
  }, [size, reset]);

  // PUBLIC_INTERFACE
  /**
   * Handles card flip logic and matching
   * @param {Object} card - Card object to flip
   */
  const handleFlip = useCallback((card) => {
    if (isBusy) return;
    if (matched.has(card.id)) return;
    if (flipped.includes(card.id)) return;

    const next = [...flipped, card.id];
    setFlipped(next);
    
    if (next.length === 2) {
      setIsBusy(true);
      setMoves(m => m + 1);
      
      const [aId, bId] = next;
      const a = deck.find(c => c.id === aId);
      const b = deck.find(c => c.id === bId);
      const isMatch = a.value === b.value;
      
      setTimeout(() => {
        if (isMatch) {
          setMatched(prev => new Set([...prev, aId, bId]));
        }
        setFlipped([]);
        setIsBusy(false);
      }, isMatch ? 400 : 800);
    }
  }, [deck, flipped, isBusy, matched]);

  const allMatched = useMemo(() => matched.size === deck.length, [matched, deck]);

  return (
    <>
      <div 
        className={`board size-${size}`} 
        role="grid" 
        aria-label={`Memory board ${size} by ${size}`}
      >
        {deck.map(card => (
          <Card 
            key={card.id}
            card={card}
            flipped={flipped.includes(card.id) || matched.has(card.id) || showHints}
            matched={matched.has(card.id)}
            onFlip={() => handleFlip(card)}
          />
        ))}
      </div>
      
      <div className="game-controls">
        <div className="stat" aria-live="polite">
          Moves: {moves}
        </div>
        <div className="stat" aria-live="polite">
          Time: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </div>
        <button 
          className="button ghost" 
          onClick={() => reset()} 
          aria-label="Reset game"
        >
          Reset
        </button>
        <button 
          className="button" 
          onClick={() => setSize(s => s === 4 ? 6 : 4)} 
          aria-label="Toggle board size"
        >
          Board: {size}x{size}
        </button>
        <label className="toggle" title="Show all cards temporarily">
          <input 
            type="checkbox" 
            checked={showHints} 
            onChange={(e) => setShowHints(e.target.checked)} 
          />
          Hints
        </label>
        {allMatched && (
          <span className="stat completion-message">
            🎉 Completed in {moves} moves!
          </span>
        )}
      </div>
    </>
  );
}
