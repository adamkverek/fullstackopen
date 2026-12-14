import { useState } from 'react'

const StatisticLine = ({text, value}) => {

  return(


      <tr> 
        <td>{text}:</td> 
        <td>{value}</td> 
      </tr>
      
    
)
}

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

    if (total === 0) {
    return <p>No feedback given</p>
  }
  const average = (good * 1 + neutral * 0 + bad * -1) / total
  const positive = (good / total) * 100

  return (
    
    <div>
      
      <h2>statistics</h2>

      <table>
         <tbody>
      <StatisticLine text="Good" value={good}/>
      <StatisticLine text="Neutral" value={neutral}/>
      <StatisticLine text="Bad" value={bad}/>
      <StatisticLine text="Total" value={total}/>
      <StatisticLine text="Average" value={average}/>
      <StatisticLine text="Positive" value={positive + ' %'} />
        </tbody>
      </table>
     
    </div>
  
  )
}

const Button = ({ text, onClick }) => {
  return <button onClick={onClick}>{text}</button>
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h2>give feedback</h2>
      <Button onClick={() => setGood(good + 1)} text="Good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="Neutral" />
      <Button onClick={() => setBad(bad + 1)} text="Bad" />
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App