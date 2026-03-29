import { useEffect, useState } from 'react'
import Quiz from "./quiz/Quiz"

const Appcont = () => {
  const url = "https://opentdb.com/api.php?amount=10&category=17&type=multiple";
  const [questions, setQuestions] = useState([])
  const [count, setCount] = useState(0)
  const [sta, setSta] = useState(true)
  const [loading, setLoading] = useState(true)

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  const fetchQuestions = () => {
    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then(data => {
        const formatted = data.results.map((q, idx) => ({
          id: idx + 1,
          question: q.question,
          options: shuffle([q.correct_answer, ...q.incorrect_answers]),
          answer: q.correct_answer
        }))
        setQuestions(formatted)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => {
    fetchQuestions()
  }, [])

  const total = questions.length

  const handleButton = () => {
    if (count <= total - 2) {
      setCount(count + 1)
    } else {
      setSta(!sta)
    }
  }

  const handleHome = () => {
    setSta(!sta)
    setCount(0)
    fetchQuestions()
  }

  if (loading) return <div className='container'><h2>Loading...</h2></div>
  if (!questions.length) return <div className='container'><h2>Please Refresh. Unable to fetch questions.</h2></div>

  return (
    <>
      <Quiz Data={questions[count]} btn={handleButton} total={total} status={sta} setStatus={handleHome} />
    </>
  )
}

export default Appcont