import { useState } from 'react'
import './App.css'

function App() {

  // --- State ---
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [playerChoice, setPlayerChoice] = useState(null)
  const [computerChoice, setComputerChoice] = useState(null)
  const [result, setResult] = useState(null)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)

  // --- Choices list ---
  const choices = ['Rock', 'Paper', 'Scissors']

  // --- Emoji map ---
  function getEmoji(choice) {
    if (choice === 'Rock') return '🪨'
    if (choice === 'Paper') return '📄'
    if (choice === 'Scissors') return '✂️'
  }

  // --- Computer picks randomly ---
  function getComputerChoice() {
    const index = Math.floor(Math.random() * 3)
    return choices[index]
  }

  // --- Who wins? ---
  function getWinner(player, computer) {
    if (player === computer) return 'Tie'
    if (
      (player === 'Rock' && computer === 'Scissors') ||
      (player === 'Paper' && computer === 'Rock') ||
      (player === 'Scissors' && computer === 'Paper')
    ) {
      return 'Player Wins'
    }
    return 'Computer Wins'
  }

  // --- Result CSS class helper ---
  function getResultClass(res) {
    if (res === 'Player Wins') return 'result-win'
    if (res === 'Computer Wins') return 'result-lose'
    return 'result-tie'
  }

  // --- Play a round ---
  function play(choice) {
    const comp = getComputerChoice()
    const winner = getWinner(choice, comp)

    setPlayerChoice(choice)
    setComputerChoice(comp)
    setResult(winner)
    setRounds(rounds + 1)

    if (winner === 'Player Wins') {
      setPlayerScore(playerScore + 1)
      const newStreak = streak + 1
      setStreak(newStreak)
      if (newStreak > bestStreak) {
        setBestStreak(newStreak)
      }
    } else if (winner === 'Computer Wins') {
      setComputerScore(computerScore + 1)
      setStreak(0)
    }
  }

  // --- Reset everything ---
  function resetGame() {
    setPlayerScore(0)
    setComputerScore(0)
    setRounds(0)
    setPlayerChoice(null)
    setComputerChoice(null)
    setResult(null)
    setStreak(0)
    setBestStreak(0)
  }

  // --- Render ---
  return (
    <div className="game-wrapper">
      <h1 className="game-title">Rock Paper Scissors</h1>

      {/* Scoreboard */}
      <div className="scoreboard">
        <div className="score-card">
          <span className="score-label">YOU</span>
          <span className="score-number">{playerScore}</span>
        </div>
        <div className="score-card rounds-card">
          <span className="score-label">ROUNDS</span>
          <span className="score-number">{rounds}</span>
        </div>
        <div className="score-card">
          <span className="score-label">COMPUTER</span>
          <span className="score-number">{computerScore}</span>
        </div>
      </div>

      {/* Streak */}
      <div className="streak-bar">
        <span className="streak-item">🔥 Current Streak: <strong>{streak}</strong></span>
        <span className="streak-divider">|</span>
        <span className="streak-item">⭐ Best Streak: <strong>{bestStreak}</strong></span>
      </div>

      {/* Choices */}
      <div className="choices-section">
        <p className="choices-label">MAKE YOUR CHOICE</p>
        <div className="choices">
          {choices.map((choice) => (
            <button
              key={choice}
              className={`choice-btn ${playerChoice === choice ? 'selected' : ''}`}
              onClick={() => play(choice)}
            >
              <span className="choice-emoji">{getEmoji(choice)}</span>
              <span className="choice-name">{choice}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Result */}
      {playerChoice && (
        <div className="result-section">
          <div className="matchup">
            <div className="matchup-side">
              <p className="matchup-label">YOU</p>
              <p className="matchup-emoji">{getEmoji(playerChoice)}</p>
              <p className="matchup-name">{playerChoice}</p>
            </div>
            <span className="vs-badge">VS</span>
            <div className="matchup-side">
              <p className="matchup-label">COMPUTER</p>
              <p className="matchup-emoji">{getEmoji(computerChoice)}</p>
              <p className="matchup-name">{computerChoice}</p>
            </div>
          </div>
          <div className={`result-badge ${getResultClass(result)}`}>
            {result === 'Player Wins' && '🏆 Player Wins!'}
            {result === 'Computer Wins' && '💻 Computer Wins!'}
            {result === 'Tie' && "🤝 It's a Tie!"}
          </div>
        </div>
      )}

      {/* Reset */}
      <button className="reset-btn" onClick={resetGame}>Reset Game</button>
    </div>
  )
}

export default App
