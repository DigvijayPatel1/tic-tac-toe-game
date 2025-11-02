import Square from './components/Square'
import React, { useState } from 'react'

function App() {

  const [state, setState] = useState(Array(9).fill(null))
  const [isXturn, setisXturn] = useState(true)

  const checkWinner = (curState) => {
    const winner = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [6, 4, 2]
    ]

    for (let logic of winner){
      const [a, b, c] = logic;
      if (state[a] !== null && state[a] === state[b] && state[b] === state[c] ){
        return state[a]
      }
    }

    return false
  }

  const resetGame = () => {
    setState(Array(9).fill(null))
    setisXturn(true)
  }

  const winner = checkWinner(state)

  const handleClick = (index) => {
    if (state[index] !== null){
      return
    }
    const copyState = [...state]
    copyState[index] = isXturn ? "X" : "O"
    setState(copyState)
    setisXturn(!isXturn)
  }
  
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 relative">
      <div className="grid grid-cols-3 gap-4 p-6 bg-white rounded-2xl shadow-xl">
        {state.map((value, index) => (
          <Square key={index} Click={() => handleClick(index)} value={value} />
        ))}
      </div>

      {winner && (
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 flex flex-col items-center justify-center text-white text-4xl font-bold">
          <p>{winner} Won the Game!</p>
          <button 
            onClick={resetGame}
            className="mt-6 px-6 py-3 text-lg bg-blue-500 hover:bg-blue-600 rounded-lg shadow-lg transition"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}

export default App