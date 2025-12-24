import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [firstNum, setFirstNum] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecond, setWaitingForSecond] = useState(false)

  const inputNumber = (num) => {
    if (waitingForSecond) {
      setDisplay(num)
      setWaitingForSecond(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const inputOperator = (op) => {
    setFirstNum(parseFloat(display))
    setOperator(op)
    setWaitingForSecond(true)
  }

  const calculate = () => {
    if (firstNum === null || operator === null) return
    const second = parseFloat(display)
    let result = 0
    switch (operator) {
      case '+': result = firstNum + second; break
      case '-': result = firstNum - second; break
      case '*': result = firstNum * second; break
      case '/': result = second !== 0 ? firstNum / second : 'Error'; break
    }
    setDisplay(String(result))
    setFirstNum(null)
    setOperator(null)
  }

  const clear = () => {
    setDisplay('0')
    setFirstNum(null)
    setOperator(null)
    setWaitingForSecond(false)
  }

  const Button = ({ value, onClick, className = '' }) => (
    <button
      onClick={onClick}
      className={`h-[26px] text-[12px] border border-t-white border-l-white border-b-[#808080] border-r-[#808080] bg-[#ece9d8] hover:bg-[#ddd8c6] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white ${className}`}
    >
      {value}
    </button>
  )

  return (
    <div className="bg-[#ece9d8] p-2 h-full">
      {/* Display */}
      <input
        type="text"
        value={display}
        readOnly
        className="w-full h-[24px] text-right pr-2 mb-2 text-[14px] bg-white border border-[#808080] border-t-[#404040] border-l-[#404040]"
      />
      
      {/* Buttons */}
      <div className="grid grid-cols-4 gap-1">
        <Button value="C" onClick={clear} className="col-span-2 bg-[#ff9999]" />
        <Button value="←" onClick={() => setDisplay(display.slice(0, -1) || '0')} />
        <Button value="/" onClick={() => inputOperator('/')} />
        
        <Button value="7" onClick={() => inputNumber('7')} />
        <Button value="8" onClick={() => inputNumber('8')} />
        <Button value="9" onClick={() => inputNumber('9')} />
        <Button value="*" onClick={() => inputOperator('*')} />
        
        <Button value="4" onClick={() => inputNumber('4')} />
        <Button value="5" onClick={() => inputNumber('5')} />
        <Button value="6" onClick={() => inputNumber('6')} />
        <Button value="-" onClick={() => inputOperator('-')} />
        
        <Button value="1" onClick={() => inputNumber('1')} />
        <Button value="2" onClick={() => inputNumber('2')} />
        <Button value="3" onClick={() => inputNumber('3')} />
        <Button value="+" onClick={() => inputOperator('+')} />
        
        <Button value="0" onClick={() => inputNumber('0')} className="col-span-2" />
        <Button value="." onClick={() => inputNumber('.')} />
        <Button value="=" onClick={calculate} className="bg-[#99ccff]" />
      </div>
    </div>
  )
}