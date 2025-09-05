'use client'

import React, { useEffect, useMemo, useRef, useState } from "react";

interface Card {
  suit: string;
  value: string;
  numericValue: number;
}

interface GameState {
  playerCards: Card[];
  dealerCards: Card[];
  playerScore: number;
  dealerScore: number;
  gameStatus: 'playing' | 'bust' | 'win' | 'lose' | 'tie' | 'dealer-turn';
  bet: number;
  balance: number;
  gameHistory: number[];
}

const suits = ['♠', '♥', '♦', '♣'];
const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

const createDeck = (): Card[] => {
  const deck: Card[] = [];
  for (let suit of suits) {
    for (let value of values) {
      let numericValue = parseInt(value);
      if (isNaN(numericValue)) {
        numericValue = value === 'A' ? 11 : 10;
      }
      deck.push({ suit, value, numericValue });
    }
  }
  return deck;
};

const shuffleDeck = (deck: Card[]): Card[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const calculateScore = (cards: Card[]): number => {
  let score = cards.reduce((sum, card) => sum + card.numericValue, 0);
  let aces = cards.filter(card => card.value === 'A').length;
  
  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }
  
  return score;
};

const getCardColor = (suit: string): string => {
  return suit === '♥' || suit === '♦' ? 'text-red-500' : 'text-black';
};

export default function BlackjackMiniApp() {
  const [gameState, setGameState] = useState<GameState>({
    playerCards: [],
    dealerCards: [],
    playerScore: 0,
    dealerScore: 0,
    gameStatus: 'playing',
    bet: 10,
    balance: 1000,
    gameHistory: []
  });

  const [deck, setDeck] = useState<Card[]>([]);
  const [isDealing, setIsDealing] = useState(false);

  // Initialize deck
  useEffect(() => {
    const newDeck = shuffleDeck(createDeck());
    setDeck(newDeck);
  }, []);

  const dealCard = (): Card | null => {
    if (deck.length === 0) return null;
    const card = deck[0];
    setDeck(prev => prev.slice(1));
    return card;
  };

  const startNewGame = () => {
    if (gameState.balance < gameState.bet) return;
    
    setIsDealing(true);
    const newDeck = shuffleDeck(createDeck());
    setDeck(newDeck);
    
    const playerCard1 = newDeck[0];
    const dealerCard1 = newDeck[1];
    const playerCard2 = newDeck[2];
    const dealerCard2 = newDeck[3];
    
    const newPlayerCards = [playerCard1, playerCard2];
    const newDealerCards = [dealerCard1, dealerCard2];
    
    const playerScore = calculateScore(newPlayerCards);
    const dealerScore = calculateScore(newDealerCards);
    
    setGameState(prev => ({
      ...prev,
      playerCards: newPlayerCards,
      dealerCards: newDealerCards,
      playerScore,
      dealerScore,
      gameStatus: 'playing',
      balance: prev.balance - prev.bet
    }));
    
    setDeck(prev => prev.slice(4));
    setIsDealing(false);
  };

  const hit = () => {
    if (gameState.gameStatus !== 'playing' || isDealing) return;
    
    const newCard = dealCard();
    if (!newCard) return;
    
    const newPlayerCards = [...gameState.playerCards, newCard];
    const newPlayerScore = calculateScore(newPlayerCards);
    
    let newGameStatus: GameState['gameStatus'] = 'playing';
    if (newPlayerScore > 21) {
      newGameStatus = 'bust';
    } else if (newPlayerScore === 21) {
      newGameStatus = 'dealer-turn';
    }
    
    setGameState(prev => ({
      ...prev,
      playerCards: newPlayerCards,
      playerScore: newPlayerScore,
      gameStatus: newGameStatus
    }));
    
    if (newGameStatus === 'dealer-turn') {
      setTimeout(() => dealerTurn(), 1000);
    }
  };

  const stand = () => {
    if (gameState.gameStatus !== 'playing' || isDealing) return;
    setGameState(prev => ({ ...prev, gameStatus: 'dealer-turn' }));
    setTimeout(() => dealerTurn(), 1000);
  };

  const dealerTurn = () => {
    let newDealerCards = [...gameState.dealerCards];
    let newDealerScore = calculateScore(newDealerCards);
    
    while (newDealerScore < 17) {
      const newCard = dealCard();
      if (!newCard) break;
      newDealerCards.push(newCard);
      newDealerScore = calculateScore(newDealerCards);
    }
    
    let newGameStatus: GameState['gameStatus'] = 'lose';
    if (newDealerScore > 21) {
      newGameStatus = 'win';
    } else if (newDealerScore < gameState.playerScore) {
      newGameStatus = 'win';
    } else if (newDealerScore === gameState.playerScore) {
      newGameStatus = 'tie';
    }
    
    const winnings = newGameStatus === 'win' ? gameState.bet * 2 : 
                    newGameStatus === 'tie' ? gameState.bet : 0;
    
    setGameState(prev => ({
      ...prev,
      dealerCards: newDealerCards,
      dealerScore: newDealerScore,
      gameStatus: newGameStatus,
      balance: prev.balance + winnings,
      gameHistory: [...prev.gameHistory, winnings - prev.bet]
    }));
  };

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      playerCards: [],
      dealerCards: [],
      playerScore: 0,
      dealerScore: 0,
      gameStatus: 'playing'
    }));
  };

  const canPlay = gameState.balance >= gameState.bet && gameState.gameStatus === 'playing' && gameState.playerCards.length === 0;
  const canHit = gameState.gameStatus === 'playing' && gameState.playerCards.length > 0 && !isDealing;
  const canStand = gameState.gameStatus === 'playing' && gameState.playerCards.length > 0 && !isDealing;

  return (
    <div className="bg-gray-800 rounded-lg p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">🃏 Blackjack</h1>
        <div className="text-sm text-gray-300">
          Balance: ${gameState.balance} | Bet: ${gameState.bet}
        </div>
      </div>

      {/* Dealer Cards */}
      <div className="mb-6">
        <h3 className="text-white mb-2">Dealer {gameState.dealerScore > 0 && `(${gameState.dealerScore})`}</h3>
        <div className="flex gap-2 min-h-[80px]">
          {gameState.dealerCards.map((card, index) => (
            <div
              key={index}
              className={`w-12 h-16 bg-white rounded border-2 border-gray-300 flex flex-col items-center justify-center text-sm font-bold ${getCardColor(card.suit)}`}
            >
              <div>{card.value}</div>
              <div>{card.suit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Player Cards */}
      <div className="mb-6">
        <h3 className="text-white mb-2">You ({gameState.playerScore})</h3>
        <div className="flex gap-2 min-h-[80px]">
          {gameState.playerCards.map((card, index) => (
            <div
              key={index}
              className={`w-12 h-16 bg-white rounded border-2 border-gray-300 flex flex-col items-center justify-center text-sm font-bold ${getCardColor(card.suit)}`}
            >
              <div>{card.value}</div>
              <div>{card.suit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Game Status */}
      {gameState.gameStatus !== 'playing' && (
        <div className="text-center mb-4">
          <div className={`text-lg font-bold ${
            gameState.gameStatus === 'win' ? 'text-green-400' :
            gameState.gameStatus === 'lose' ? 'text-red-400' :
            gameState.gameStatus === 'bust' ? 'text-red-400' :
            'text-yellow-400'
          }`}>
            {gameState.gameStatus === 'win' && 'You Win! 🎉'}
            {gameState.gameStatus === 'lose' && 'You Lose! 😞'}
            {gameState.gameStatus === 'bust' && 'Bust! 💥'}
            {gameState.gameStatus === 'tie' && 'Tie! 🤝'}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="space-y-3">
        {canPlay && (
          <button
            onClick={startNewGame}
            disabled={isDealing}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded"
          >
            {isDealing ? 'Dealing...' : 'Deal Cards'}
          </button>
        )}

        {gameState.gameStatus === 'playing' && gameState.playerCards.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={hit}
              disabled={!canHit}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded"
            >
              Hit
            </button>
            <button
              onClick={stand}
              disabled={!canStand}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded"
            >
              Stand
            </button>
          </div>
        )}

        {(gameState.gameStatus === 'win' || gameState.gameStatus === 'lose' || gameState.gameStatus === 'bust' || gameState.gameStatus === 'tie') && (
          <button
            onClick={resetGame}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            New Game
          </button>
        )}
      </div>

      {/* Game History */}
      {gameState.gameHistory.length > 0 && (
        <div className="mt-4 text-center">
          <div className="text-sm text-gray-400">
            Recent: {gameState.gameHistory.slice(-5).map((result, i) => (
              <span key={i} className={`ml-1 ${result > 0 ? 'text-green-400' : result < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                {result > 0 ? '+' : ''}{result}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}