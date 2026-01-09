

import './App.css'

import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { increment, decrement, reset , incrementByAmount } from './features/counter/counterSlice'
import { useState } from 'react'


function App() {
  const [amount, setAmount] = useState(0)

  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  function handleIncrement() {
    dispatch(increment())
  }

  function handleDecrement() {
    dispatch(decrement())
  }

  function handleReset() {
    dispatch(reset())
  }

  function handleAmountChange(e) {
    dispatch(incrementByAmount(amount))
    setAmount(0)
  }

  return (
    <>
      <div style={{display : "flex" , justifyContent : "space-between" , flexDirection : "column" , height : "400px"  }}>
        <button onClick={handleIncrement}> +</button>
        <p>count {count}</p>
        <button onClick={handleDecrement}> - </button>

        <button onClick={handleReset}> reset</button>

        <input type="number"
        value={amount}
        onChange={(e)=>setAmount(Number(e.target.value))} />

        <button onClick={handleAmountChange}>Submit</button>

      </div>
    </>
  )
}

export default App
