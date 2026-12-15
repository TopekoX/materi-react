import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';
import './index.css';

// ?bug=1 menghilangkan konversi "+" agar bug string terlihat (lihat sub-bab "Menghitung Nilai")
const showBug = new URLSearchParams(window.location.search).has('bug');
// ?duration=0 memulai dengan durasi 0 untuk memperlihatkan pesan error
const startDuration = Number(new URLSearchParams(window.location.search).get('duration') ?? 10);

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: startDuration,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: showBug ? newValue : +newValue,
    }));
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {!inputIsValid && <p className="center">Please enter a duration greater than zero.</p>}
      {inputIsValid && <Results input={userInput} />}
    </>
  );
}

export default App;
