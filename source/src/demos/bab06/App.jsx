import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';
import ResultsCrash from './steps/ResultsCrash.jsx';
import ResultsGlobal from './steps/ResultsGlobal.jsx';
import './index.css';

// ?step=crash (128), string (129), global (130). Tanpa step = versi sudah diperbaiki.
const step = new URLSearchParams(window.location.search).get('step');
const stringBug = step === 'crash' || step === 'string';
const Table = step === 'crash' ? ResultsCrash : step === 'global' ? ResultsGlobal : Results;

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: stringBug ? newValue : +newValue,
    }));
  }

  return (
    <div id="wrap">
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      <Table input={userInput} />
    </div>
  );
}

export default App;
