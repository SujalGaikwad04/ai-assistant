import React, { useContext } from 'react'
import "./App.css"
import va from "./assets/ai.png"
import { datacontext } from './context/UserContext'
import speakimg from "./assets/speak.gif"
import aigif from "./assets/aivoice.gif"
function App() {
  let {recognition,speaking,setspeaking,prompt,response,setprompt,setResponse}=useContext(datacontext)
   return (
    <div className='main'>
      <img src={va} alt="" id="shifra"/>
      <span>I'm Shifra, your Advanced virtual Assistant</span>
      {!speaking? 
      <button onClick={()=>{
        setprompt("listening...")
        setspeaking(true)
        setResponse(false)
        recognition.start()
      }}>click here </button>
      :
      <div className='response'>
        {!response? 
        <img src={speakimg} alt="" id="speak" />
        :
        <img src={aigif} alt="" id="aigif" />}
        <p>{prompt}</p>
      </div>
    
    }

    </div>
  )
}

export default App
