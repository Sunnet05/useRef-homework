import { createRoot } from 'react-dom/client'
import React from 'react'
import { useRef } from 'react'
import { useState } from 'react';
import videoV from './assets/video.mp4'

// 1
function InpAndBtn() {
  let focusInput = useRef(null);
  let btnFocuser = () => {
    focusInput.current.focus()
  }
  return(
    <>
      <input type="text" ref={focusInput}/>
      <button onClick={btnFocuser}>click me</button>
    </>
  )
}


// 2
function ConsoleInput(){
  let infoConsole = useRef(null);
  let btnConsoler = () => {
    console.log(infoConsole.current.value);
    
  }
  return(
    <>
    <input type="text" ref={infoConsole} />
    <button onClick={btnConsoler}>click me</button>
    </>
  )
}

// 3
function Counter() {
  let count = useRef(0)
  let plusCounter = () => {
    count.current++
    console.log(count.current)
  }
  return(
    <>
    <button onClick={plusCounter}>click me</button>
    </>
  )
}

// 4
function CountRender() {
  let [age, setAge] = useState();
  let count = useRef(0)
  count.current += 1
  return(
    <>
      <input type="number" placeholder='jasi'onChange={(e)=>setAge(e.target.value)}/>
      <h2>{count.current} marte renderlendi</h2>
    </>
  )
}

// 5
function Timer() {
  let [time, setTime] = useState(0)
  let sec = useRef(0)
  let startTimer = () => {
    setInterval(() => {
      sec.current += 1; 
      console.log(time);
      
    }, 100);
  }
  let stopTimer = () => {
    setTime(sec.current)

  }
  return(
    <>
      <p>time: {sec.current}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  )
}

// 6
function OldAndNew() {
  let txt =useRef("Hello Wold!")
  let [newTxt, setNewTxt] = useState("")
  return(
    <>
      <h2>{txt.current + newTxt}</h2>
      <input type="text" onChange={(s) => setNewTxt(s.target.value)}/>
    </>
  )
}

// 7
function ScrollPage() {
  let scroll1 = useRef(null)
  let scroll2 = useRef(null)
  let scrolling1 = () => {
    scroll2.current.scrollIntoView({behavior:"instant"})
  }
  let scrolling2 = () => {
    scroll1.current.scrollIntoView({behavior:"instant"})
  }
  return(
    <div style={{height:"150vh"}}>
      <button ref={scroll1} onClick={scrolling1} style={{marginBottom:"140vh"}}>👇</button>
      <br />
      <button ref={scroll2} onClick={scrolling2}>👆</button>
    </div>
  )
}

// 8
function ColorChanger () {
  let colorId = useRef(null)
  let [color, setColor] = useState()
  let changer = () => {
    colorId.current = Math.floor(Math.random()*9);
    if (colorId.current == 1) {
      setColor("#FF0000")
    }else if (colorId.current == 2) {
      setColor("#FFFF00")
    }else if (colorId.current == 3) {
      setColor("#002366")
    }else if (colorId.current == 4) {
      setColor("#FF8C00")
    }else if (colorId.current == 5) {
      setColor("#FF1493")
    }else if (colorId.current == 6) {
      setColor("#008000")
    }else if (colorId.current == 7) {
      setColor("#800080")
    }else if (colorId.current == 8) {
      setColor("#000000")
    }else if (colorId.current == 9) {
      setColor("#FFD700")
    }
  } 
  return(
    <>
    <div style={{backgroundColor:color,width:"200px", height:"200px"}}>{color}</div>
    <button onClick={changer}>click</button>
    </>
  )

}

function VideoPlayer(){
  let playOrStop = useRef(null)
  return(
    <>
    <video ref={playOrStop} src={videoV} style={{width:"200px", height:'200px'}}></video>
    <button onClick={() => playOrStop.current.play()}>Play</button>
    <button onClick={() => playOrStop.current.pause()}>Pause</button>
    </>
  )
}


createRoot(document.getElementById('root')).render(
  <>
  <InpAndBtn/>
  <hr />
  <ConsoleInput/>
  <hr />
  <Counter/>
  <hr />
  <CountRender/>
  <hr />
  <Timer/>
  <hr />
  <OldAndNew/>
  <hr />
  <ScrollPage/> 
  <hr />
  <ColorChanger/>
  <hr />
  <VideoPlayer/>
  </>

)
