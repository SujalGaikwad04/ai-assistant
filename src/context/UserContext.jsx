import React, { createContext, useState } from 'react'
import run from '../assets/gemini.js';
export const datacontext=createContext()

function UserContext({children}) {
  let [speaking,setspeaking]=useState(false)
  let[prompt,setprompt]=useState("listening...")
  let[response,setResponse]=useState(false)

    function speak(text){
        let text_speak=new SpeechSynthesisUtterance(text)
        text_speak.volume=1;
        text_speak.rate=1;
        text_speak.pitch=1;
        text_speak.lang="hi-GB";
       window.speechSynthesis.speak(text_speak) 
    }
    async function aiResponse(prompt){
      try {
        console.log("Sending prompt:", prompt);
        let text = await run(prompt);
        let newText=text.split("**")&&text.split("*")&&text.replace("google","Sujal Gaikwad")&&text.replace("Google","Sujal Gaikwad")
        setprompt(newText)
        setResponse(true)
        setTimeout(()=>{
        setspeaking(false)          
        },5000)

        console.log("Received response:", text);
        speak(newText);
      } catch (error) {
        console.error("Error in aiResponse:", error);
        speak("Sorry, I encountered an error. Please try again.");
      }
    }
    let speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
    let recognition =new speechRecognition()
    recognition.onresult=(e)=>{
      let currentIndex=e.resultIndex
      let transcript=e.results[currentIndex][0].transcript
      setprompt(transcript)
      takeCommand(transcript.toLowerCase())
    }

    function takeCommand(command) {
    if (command.includes("open") && command.includes("youtube")) {
        window.open("https://www.youtube.com/", "_blank")
        speak("opening Youtube")
        setResponse(true)
        setprompt("opening Youtube..")
                setTimeout(()=>{
        setspeaking(false)          
        },5000)
    }else if (command.includes("open") && command.includes("google")) {
        window.open("https://www.google.com/", "_blank")
        speak("opening Google")
        setResponse(true)
        setprompt("opening Google..")
                setTimeout(()=>{
        setspeaking(false)          
        },5000)
      } else if (command.includes("time")) {
    let time = new Date().toLocaleString(undefined, {
        hour: "numeric",
        minute: "numeric"})
    speak(time)
    setResponse(true)
    setprompt(time)
                setTimeout(()=>{
        setspeaking(false)          
        },5000)
} else if (command.includes("date")) {
    let date = new Date().toLocaleString(undefined, {
        day: "numeric",
        month: "short"})
    speak(date)
    setResponse(true)
    setprompt(date)
                setTimeout(()=>{
        setspeaking(false)          
        },5000)
}
    else{
      aiResponse(command)
    }
}


    let value={
      recognition,
      speaking,setspeaking,
      prompt,setprompt,
      response,setResponse
    }
  return (
    <div>
        <datacontext.Provider value={value}>
      {children}
      </datacontext.Provider>
    </div>
  )
}

export default UserContext
