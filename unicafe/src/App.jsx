import { useState } from 'react'

const Button= (props)=><button onClick={props.func}>{props.text}</button>
const StatisticLine =(props)=>{return(<><td>{props.text}</td><td>{props.value}</td></>)}
    
const Statistics = (props) => {
  
 if (props.good!=0 || props.bad!=0 || props.neutral !=0  ) {
  return(<div>
    
     <h1>statistics</h1>
     <table><tbody>
      <tr><StatisticLine text="good" value={props.good}/></tr>
      <tr><StatisticLine text="neutral" value={props.neutral}/></tr>
      <tr><StatisticLine text="bad" value={props.bad}/></tr>
      <tr><StatisticLine text="total" value={props.good+props.bad+props.neutral}/></tr>
      <tr><StatisticLine text="average" value={((props.good*1)+(props.bad*-1)+props.neutral*0)/(props.good+props.bad+props.neutral)}/></tr>
      <tr><StatisticLine text="positive feedback" value={(props.good)*100/(props.good+props.bad+props.neutral)}/></tr>
     </tbody>
     </table>
      {/* <p>good {props.good}</p>
      <p>neutral {props.neutral}</p>
      <p>bad {props.bad}</p>
      <p>total{props.good+props.bad+props.neutral}</p>
      <p>average {((props.good*1)+(props.bad*-1)+props.neutral*0)/3}</p>
      <p>positive feedback {(props.good)*100/(props.good+props.bad+props.neutral)}</p> */}
    </div>
  )
 }
 else{
  return(
    <div>
      <h1>statistics</h1>
      No feedback given
    </div>
  )
 }
 
}
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button func={()=>setGood(good+1)} text="good"/>
        <Button func={()=>setNeutral(neutral+1)} text="neutral"/>
          <Button func={()=>setBad(bad+1)} text="bad"/>
      {/* <button onClick={()=>setGood(good+1)}>good</button>
      <button onClick={()=>setNeutral(neutral+1)}>neutral</button>
      <button onClick={()=>setBad(bad+1)}> bad</button> */}
      <Statistics good={good} bad={bad} neutral={neutral}/>
    </div>
  )
}

export default App