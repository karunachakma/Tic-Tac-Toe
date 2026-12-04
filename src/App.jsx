
import { useState, useRef } from 'react'
import './App.css'

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(squares) {
  for (const [a, b, c] of winningLines) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return {
        winner: squares[a],
        line: [a, b, c],
      }
    }
  }

  return null
}

function App() {
  const [history, setHistory] = useState([
    { squares: Array(9).fill(null) },
  ])
  const [currentMove, setCurrentMove] = useState(0)
  const [scores, setScores] = useState({ X: 0, O: 0 })
  const [round, setRound] = useState(1)
  const countedRound = useRef(false)

  const current = history[currentMove]
  const squares = current.squares
  const result = getWinner(squares)
  const winner = result?.winner
  const winningLine = result?.line || null
  const isDraw = !winner && squares.every(Boolean)
  const xIsNext = currentMove % 2 === 0

  function handleClick(index) {
    if (squares[index] || winner || isDraw) return

    const nextSquares = [...squares]
    nextSquares[index] = xIsNext ? 'X' : 'O'

    const nextHistory = history.slice(0, currentMove + 1)
    const nextMove = nextHistory.length

    setHistory([
      ...nextHistory,
      { squares: nextSquares },
    ])
    setCurrentMove(nextMove)

    const nextResult = getWinner(nextSquares)

    if (nextResult && !countedRound.current) {
      setScores((previous) => ({
        ...previous,
        [nextResult.winner]: previous[nextResult.winner] + 1,
      }))
      countedRound.current = true
    }
  }

  function jumpTo(move) {
    setCurrentMove(move)
  }

  function undoMove() {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1)
    }
  }

  function restartGame() {
    setHistory([{ squares: Array(9).fill(null) }])
    setCurrentMove(0)
    setRound((previous) => previous + 1)
    countedRound.current = false
  }

  function resetAll() {
    setHistory([{ squares: Array(9).fill(null) }])
    setCurrentMove(0)
    setScores({ X: 0, O: 0 })
    setRound(1)
    countedRound.current = false
  }

  let status

  if (winner) {
    status = `Player ${winner} Wins! 🎉`
  } else if (isDraw) {
    status = "It's a Draw! 🤝"
  } else {
    status = `Player ${xIsNext ? 'X' : 'O'}'s Turn`
  }

  return (
    <main className="game-container">
      <header className="header">
        <p className="subtitle">ULTIMATE GAMING EXPERIENCE</p>
        <h1>
          NEON <span>TIC TAC TOE</span>
        </h1>
        <p className="description">
          Challenge your friend and become the champion!
        </p>
      </header>

      <section className="scoreboard">
        <div className="score-card player-x">
          <span className="player-label">PLAYER X</span>
          <strong>{scores.X}</strong>
        </div>

        <div className="round-info">
          <span>ROUND</span>
          <strong>{round}</strong>
        </div>

        <div className="score-card player-o">
          <span className="player-label">PLAYER O</span>
          <strong>{scores.O}</strong>
        </div>
      </section>

      <section className="game-panel">
        <div className={`status ${winner ? 'winner-status' : ''}`}>
          {status}
        </div>

        <div className="board">
          {squares.map((square, index) => {
            const isWinningCell = winningLine?.includes(index)

            return (
              <button
                key={index}
                className={[
                  'square',
                  square === 'X' ? 'x-mark' : '',
                  square === 'O' ? 'o-mark' : '',
                  isWinningCell ? 'winning-square' : '',
                ].join(' ')}
                onClick={() => handleClick(index)}
                disabled={Boolean(square) || Boolean(winner) || isDraw}
                aria-label={`Cell ${index + 1}${square ? `: ${square}` : ': empty'}`}
              >
                {square}
              </button>
            )
          })}
        </div>

        <div className="controls">
          <button
            className="control-btn undo-btn"
            onClick={undoMove}
            disabled={currentMove === 0}
          >
            ↶ Undo
          </button>

          <button
            className="control-btn restart-btn"
            onClick={restartGame}
          >
            ↻ Next Round
          </button>
        </div>
      </section>

      <section className="history-panel">
        <h2>GAME HISTORY</h2>
        <p className="history-description">
          Select a move to travel back in time
        </p>

        <div className="history-list">
          {history.map((move, index) => (
            <button
              key={index}
              className={`history-btn ${
                currentMove === index ? 'active-history' : ''
              }`}
              onClick={() => jumpTo(index)}
            >
              {index === 0 ? 'Start Game' : `Move #${index}`}
            </button>
          ))}
        </div>
      </section>

      <button className="reset-btn" onClick={resetAll}>
        Reset Everything
      </button>

      <footer>
        <p>Made with ❤️ using React</p>
        <span>NEON TIC TAC TOE © 2026</span>
      </footer>
    </main>
  )
}

export default App
