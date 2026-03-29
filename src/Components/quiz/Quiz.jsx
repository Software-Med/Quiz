import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './quiz.css'

const Quiz = ({ Data, btn, total, status, setStatus }) => {
  const { question, options, id, answer } = Data
  const [btnV, setbtnV] = useState("Reveal Answer")
  const [Class, setClass] = useState("non-active")
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [start, setStart] = useState(false)
  const [score, setScore] = useState(0)



  const handlebtn = () => {
    if (btnV === 'Next') {
      btn()
      setbtnV('Reveal Answer')
      setClass('non-active')
      setSelectedIdx(null)
    } else {
      if (selectedIdx !== null && options[selectedIdx] === answer) {
        setScore(prev => prev + 1)
      }
      setbtnV('Next')
      setClass('active')
    }
  }

  const handleOptionClick = (idx) => {
    if (btnV === 'Next') return
    setSelectedIdx(idx)
  }

  return (
    <div className='container'>
      <h1>Software-Med Quiz</h1>
      <hr />

      {!start && 
      <>
        <h2>Welcome to the Software-Med Quiz! Test your knowledge with a variety of questions.</h2>
        <p>Click the button below to start the quiz.</p>
        <button className='start-button' onClick={() => setStart(!start)}>Start Quiz</button>
      </>}

        {start && status ? <> 
          <h2>{question}</h2>
          <ul className={Class}>
            {options.map((opt, idx) => {
              let liClass = ''
              if (btnV === 'Next') {
                if (opt === answer) {
                  liClass = 'correct'
                } else if (selectedIdx === idx) {
                  liClass = 'wrong'
                }
              } else if (selectedIdx === idx) {
                liClass = 'selected'
              }
              return (
                <li
                  key={idx}
                  className={liClass}
                  onClick={() => handleOptionClick(idx)}
                >
                  {opt}
                </li>
              )
            })}
          </ul>
          <button onClick={handlebtn}>{btnV}</button>
          <div className="index">Question {id} of {total}</div>
          <div className="score">Score: {score}</div>
        </> 
        : start && <>
        <h2>Welldone you scored: {score} out of {total}</h2> 
        <p>Click button to start again</p>
        <button
          onClick={() => {
            setScore(0)
            setStart(!start)
            setSelectedIdx(null)
            setbtnV('Reveal Answer')
            setClass('non-active')
            setStatus()
          }}>Home</button>
        </>}

      

      <p className='footer'>© 2025 Software-Med. All rights reserved.</p>
    </div>
  )
}

export default Quiz