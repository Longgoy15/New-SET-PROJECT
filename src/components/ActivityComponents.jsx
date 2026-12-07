import React, { useEffect, useState } from 'react'
import TodoList from './TodoList'
import GradeCalculator from './GradeCalculator'

// Exercise 1 components
export function Ex2Act1() {
  useEffect(() => { alert('Exercise1 Activity1'); console.log('First JS program.'); }, [])
  return (
    <div>
      <h1>Exercise 1 - Activity 1</h1>
      <p>Welcome to JavaScript!</p>
    </div>
  )
}

export function Ex2Act2() {
  const name = 'Andrew'; const age = 20; const isStudent = true
  return (
    <div>
      <h1>Exercise 1 - Activity 2: Variables</h1>
      <p>My name is {name}, I am {age} years old. Student: {String(isStudent)}</p>
    </div>
  )
}

export function Ex2Act3() {
  useEffect(() => {
    function calculate(a,b){ console.log('Sum:',a+b); console.log('Difference:',a-b); console.log('Product:',a*b); console.log('Quotient:',a/b); }
    calculate(67,4)
  }, [])
  return (
    <div>
      <h1>Exercise 1 - Activity 3: Simple Calculator</h1>
      <p>Check the console for arithmetic outputs.</p>
    </div>
  )
}

export function Ex2Act4(){
  useEffect(()=>{ const userName = prompt('Enter your name:'); const favNum = prompt('Enter your favorite number:'); alert('Hello ' + userName + '! Your favorite number is ' + favNum + '.'); console.log('User:',userName,'Favorite number:',favNum); },[]) 
  return <div><h1>Exercise 1 - Activity 4: User Input</h1><p>Prompts displayed on load.</p></div>
}

export function Ex2Act5(){
  useEffect(()=>{ const ageInput = parseInt(prompt('Enter your age:'),10) || 0; if (ageInput >= 18) { alert('You are eligible.'); console.log('Eligible: age =', ageInput); } else { alert('You are not eligible.'); console.log('Not eligible: age =', ageInput); } },[])
  return <div><h1>Exercise 1 - Activity 5: Conditional Statements</h1></div>
}

export function Ex2Act6(){
  const [output, setOutput] = useState('')
  useEffect(()=>{
    let out = ''
    out += 'For loop 1 to 10:\n'
    for(let i=1;i<=10;i++){ out += i + ' ' }
    out += '\nWhile loop 10 to 1:\n'
    let j=10; while(j>=1){ out += j + ' '; j-- }
    setOutput(out)
    console.log('For loop 1 to 10:'); for(let i=1;i<=10;i++) console.log(i)
    console.log('While loop 10 to 1:'); let k=10; while(k>=1){ console.log(k); k-- }
  },[])
  return <div><h1>Exercise 1 - Activity 6: Loops</h1><pre style={{background:'#f0f0f0',padding:10,borderRadius:4,whiteSpace:'pre-wrap'}}>{output}</pre></div>
}

export function Ex2Act7(){
  return (
    <div>
      <h1>Exercise 1 - Activity 7</h1>
      <button className="btn btn-primary" onClick={()=>{ alert('Button Clicked!'); console.log('Button was clicked'); }}>Click Me</button>
    </div>
  )
}

export function Ex2Act8(){
  const [name, setName] = useState('')
  const [favoriteNumber, setFavoriteNumber] = useState('')
  const [result, setResult] = useState('')

  function createGreeting() {
    setResult(name.trim() && favoriteNumber.trim()
      ? `Hello, ${name.trim()}! Your favorite number is ${favoriteNumber.trim()}.`
      : 'Please enter your name and favorite number.')
  }

  return (
    <div>
      <h1>Exercise 1 - Activity 8: Greeting Generator</h1>
      <p><strong>Objective:</strong> Practice variables and HTML interaction.</p>
      <div className="panel-card">
        <div className="form-group">
          <label htmlFor="greetingName">Your name:</label>
          <input id="greetingName" className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
        </div>
        <div className="form-group">
          <label htmlFor="favoriteNumber">Favorite number:</label>
          <input id="favoriteNumber" type="number" className="form-input" value={favoriteNumber} onChange={e => setFavoriteNumber(e.target.value)} placeholder="Enter a number" />
        </div>
        <button className="btn btn-primary" onClick={createGreeting}>Create Greeting</button>
        {result && <p className="result-box">{result}</p>}
      </div>
    </div>
  )
}

export function Ex1Act9(){
  const [age, setAge] = useState('')
  const [result, setResult] = useState('')

  function checkAge() {
    const value = parseInt(age, 10)
    if (isNaN(value) || value < 0) setResult('Please enter a valid age.')
    else if (value >= 18) setResult('You are an adult.')
    else setResult('You are a minor.')
  }

  return (
    <div>
      <h1>Exercise 1 - Activity 9: Age Checker</h1>
      <p><strong>Objective:</strong> Practice variables and an if/else statement.</p>
      <div className="panel-card">
        <div className="form-group">
          <label>Enter your age:</label>
          <input type="number" min="0" className="form-input" value={age} onChange={e => setAge(e.target.value)} placeholder="Example: 18" />
        </div>
        <button className="btn btn-primary" onClick={checkAge}>Check Age</button>
        {result && <p className="result-box">{result}</p>}
      </div>
    </div>
  )
}

// Exercise 3 components
export function Ex3Act1(){
  const [bg, setBg] = useState('#ffffff')
  const colors = ['#FFB6C1', '#FFD700', '#87CEEB', '#90EE90', '#FFB347', '#DDA0DD', '#F0E68C']
  return (
    <div style={{background:bg,padding:8,borderRadius:6}}>
      <h1>Exercise 3 - Activity 1: Change Background Color</h1>
      <p>Click the button to change the background color of the content box.</p>
      <button id="colorBtn" className="btn btn-primary" onClick={()=>{ const c = colors[Math.floor(Math.random()*colors.length)]; setBg(c) }}>Change Background Color</button>
      <div className="text-muted">Current color: <span id="colorValue">{bg}</span></div>
    </div>
  )
}

export function Ex3Act2(){
  const [isDark, setIsDark] = useState(false)
  return (
    <div>
      <h1>Exercise 3 - Activity 2: Dark Mode Toggle</h1>
      <p>Toggle between light and dark mode. The entire content box will change.</p>
      <button className="btn btn-dark" onClick={()=>setIsDark(s=>!s)}>{isDark ? 'Light Mode' : 'Dark Mode'}</button>
      <div style={{marginTop:12, padding:12, background:isDark? '#333':'', color:isDark? '#fff':''}}>Preview area</div>
    </div>
  )
}

export function Ex3Act3(){
  const [items, setItems] = useState(['Item 1','Item 2'])
  const [val, setVal] = useState('')
  return (
    <div>
      <h1>Exercise 3 - Activity 3: Add List Items</h1>
      <input value={val} onChange={e=>setVal(e.target.value)} placeholder="Enter item name" className="form-input small" />
      <button className="btn btn-success" onClick={()=>{ const name = val.trim() || ('Item ' + (items.length+1)); setItems(prev=>[...prev,name]); setVal('')}}>Add Item</button>
      <ul>{items.map((it,i)=><li key={i} className="card-list-item">{it}</li>)}</ul>
    </div>
  )
}

export function Ex3Act4(){
  const [paras, setParas] = useState(['Paragraph 1','Paragraph 2','Paragraph 3','Paragraph 4'])
  return (
    <div>
      <h1>Exercise 3 - Activity 4: Remove Paragraph</h1>
      <p>Click the button below to remove paragraphs one by one.</p>
      <button className="btn btn-danger" onClick={()=>setParas(p=>p.slice(0,-1))}>Remove Paragraph</button>
      <div id="paraContainer">{paras.map((t,i)=><p key={i} className="card-list-item">{t}</p>)}</div>
    </div>
  )
}

export function Ex3Act5(){
  const [text, setText] = useState('')
  return (
    <div>
      <h1>Exercise 3 - Activity 5: Character Counter</h1>
      <input id="charInput" value={text} onChange={e=>setText(e.target.value)} placeholder="Type something..." className="form-input" />
      <p className="form-label">Character Count: <span id="charCount">{text.length}</span> / 100</p>
      <div id="charDisplay" className="card-list-item">Characters: {text.length}</div>
    </div>
  )
}

export function Ex3Act6(){
  const [n1,setN1]=useState(''); const [n2,setN2]=useState(''); const [sum,setSum]=useState(null)
  return (
    <div>
      <h1>Exercise 3 - Activity 6: Addition Calculator</h1>
      <input type="number" id="num1" className="form-input small" value={n1} onChange={e=>setN1(e.target.value)} />
      <input type="number" id="num2" className="form-input small" value={n2} onChange={e=>setN2(e.target.value)} />
      <button className="btn btn-primary" onClick={()=>{ setSum((parseFloat(n1)||0)+(parseFloat(n2)||0)) }}>Calculate</button>
      <div id="result" className="result-box" style={{display: sum === null ? 'none':'block'}}>Sum: <span id="sumValue">{sum}</span></div>
    </div>
  )
}

export function Ex3Act7(){
  const images = [] // user images not migrated
  const [idx,setIdx]=useState(0)
  const [src,setSrc]=useState('')
  return (
    <div>
      <h1>Exercise 3 - Activity 7: Change Image</h1>
      <p>Image rotation requires configuring image paths in the project.</p>
      <img id="dynamicImage" src={src} style={{maxWidth:300,display:'block'}} alt="" />
      <button className="btn btn-primary" onClick={()=>{ if(images.length===0){ alert('No images configured') } else { const n=(idx+1)%images.length; setIdx(n); setSrc(images[n]); } }}>Change Image</button>
    </div>
  )
}

export function Ex3Act9(){
  const [number, setNumber] = useState('')
  const [result, setResult] = useState('')

  function checkNumber() {
    const value = parseInt(number, 10)
    if (isNaN(value)) setResult('Please enter a number.')
    else if (value % 2 === 0) setResult(value + ' is an even number.')
    else setResult(value + ' is an odd number.')
  }

  return (
    <div>
      <h1>Exercise 3 - Activity 9: Even or Odd Checker</h1>
      <p>Enter a number and check whether it is even or odd.</p>
      <input type="number" className="form-input small" value={number} onChange={e => setNumber(e.target.value)} placeholder="Enter a number" />
      <button className="btn btn-primary" onClick={checkNumber}>Check Number</button>
      {result && <p className="result-box">{result}</p>}
    </div>
  )
}

export function Ex4Act7(){
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [result, setResult] = useState('')

  function compareNumbers() {
    const first = parseFloat(firstNumber)
    const second = parseFloat(secondNumber)
    if (isNaN(first) || isNaN(second)) setResult('Please enter both numbers.')
    else if (first > second) setResult(first + ' is greater than ' + second + '.')
    else if (second > first) setResult(second + ' is greater than ' + first + '.')
    else setResult('Both numbers are equal.')
  }

  return (
    <div>
      <h1>Exercise 4 - Activity 7: Number Comparison</h1>
      <p>Enter two numbers to find out which one is greater.</p>
      <div className="panel-card">
        <div className="form-group">
          <label>First number:</label>
          <input type="number" className="form-input" value={firstNumber} onChange={e => setFirstNumber(e.target.value)} placeholder="Enter first number" />
        </div>
        <div className="form-group">
          <label>Second number:</label>
          <input type="number" className="form-input" value={secondNumber} onChange={e => setSecondNumber(e.target.value)} placeholder="Enter second number" />
        </div>
        <button className="btn btn-primary" onClick={compareNumbers}>Compare</button>
        {result && <p className="result-box">{result}</p>}
      </div>
    </div>
  )
}

// mapping helper
export const activityComponents = {
  '1-1': Ex2Act1,
  '1-2': Ex2Act2,
  '1-3': Ex2Act3,
  '1-4': Ex2Act4,
  '1-5': Ex2Act5,
  '1-6': Ex2Act6,
  '1-7': Ex2Act7,
  '1-8': Ex2Act8,
  '1-9': Ex1Act9,
  '3-1': Ex3Act1,
  '3-2': Ex3Act2,
  '3-3': Ex3Act3,
  '3-4': Ex3Act4,
  '3-5': Ex3Act5,
  '3-6': Ex3Act6,
  '3-7': Ex3Act7,
  '3-8': TodoList,
  '3-9': Ex3Act9,
  '4-1': GradeCalculator,
  '4-7': Ex4Act7
}

export default activityComponents
