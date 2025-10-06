import React from 'react';

// PUBLIC_INTERFACE
/**
 * Card component - Renders an individual memory card with flip animation
 * @param {Object} props - Component props
 * @param {Object} props.card - Card data object with id and value
 * @param {boolean} props.flipped - Whether the card is currently flipped
 * @param {boolean} props.matched - Whether the card has been matched
 * @param {Function} props.onFlip - Callback function when card is clicked
 */
export default function Card({ card, flipped, matched, onFlip }) {
  return (
    <div 
      className={`card ${flipped ? 'flipped' : ''} ${matched ? 'match' : ''}`} 
      role="gridcell" 
      aria-label="card"
    >
      <button 
        onClick={onFlip} 
        aria-pressed={flipped} 
        aria-label={flipped ? `Card ${card.value}` : 'Hidden card'}
        disabled={matched}
      >
        <div className="card-inner">
          <div className="face front">
            {flipped ? (
              <span className="emoji" aria-hidden="true">
                {card.value}
              </span>
            ) : (
              <span aria-hidden="true">🎴</span>
            )}
          </div>
          <div className="face back">
            <span className="emoji" aria-hidden="true">
              {card.value}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
