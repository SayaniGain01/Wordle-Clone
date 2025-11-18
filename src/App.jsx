import { use, useEffect, useState } from "react";
import "./App.css";
import Line from "./Line";
import { WORDS } from "./words";

function App() {
  const [solution, setSolution] = useState('');
  const [guesses,setGuesses]= useState(Array(6).fill(null))
  const [currGuess,setCurrGuess] = useState('')
  const [isGameOver,setIsGameOver] = useState(false)

  useEffect(()=>{
    const handleType = (e)=>{
      if(isGameOver) return
      
      if (e.key === 'Enter'){
        if(currGuess.length !== 5) return
  
        const newGuesses = [...guesses]
        newGuesses[guesses.findIndex(val=>val == null)] = currGuess

        setGuesses(newGuesses)
        setCurrGuess('')

        const isCorrect = solution === currGuess
        if(isCorrect){
          setIsGameOver(true)
          setTimeout(() => {
            alert("Congratulations! You guessed the word🎉")
          }, 100);
          return
        }

        const islastGuess = guesses.filter(g=> g!==null).length === 5
        if(islastGuess){
          setIsGameOver(true)
          setTimeout(()=>{
            alert(`❌ Game Over! The word was: ${solution.toUpperCase()}`)
          },100)
          return
        }

        return
      }

      if(e.key === "Backspace"){
        setCurrGuess(prev=>prev.slice(0,-1))
        return
      }

      const isLetter = /^[a-zA-Z]$/.test(e.key)
      if(!isLetter){
        alert("Not a valid letter")
        return
      };

      if(currGuess.length>=5){
        return
      }

      if(isLetter){
        setCurrGuess(prev=>prev+e.key.toLowerCase())
      }
      
    }

    window.addEventListener("keydown",handleType)
    return()=> window.removeEventListener('keydown',handleType)

  },[currGuess,guesses,isGameOver])


  useEffect(() => {
    // const fetchWord = async () => {
      const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
      setSolution(randomWord);
    // };

    // fetchWord();
  }, []);

  return <div className="board">
    {guesses.map((guess,index) =>{
        const isCurrGuess = index === guesses.findIndex(val=>val == null)

        return(
        <Line 
          key={index} 
          guess={isCurrGuess ? currGuess: guess ?? ''}
          isFinal={!isCurrGuess && guess!= null}
          solution={solution}
        />
        );
})}
  </div>;
}

export default App;



