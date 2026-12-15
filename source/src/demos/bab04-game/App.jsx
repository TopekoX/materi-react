import { useState } from 'react';
import '../bab04/index.css';
import './game.css';

const stage = new URLSearchParams(window.location.search).get('stage') || 'isolation';

// Tahap "Instance terisolasi" + "State berdasarkan state lama"
function PlayerBasic({ initialName, symbol }) {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <li>
      <span className="player">
        {isEditing ? <input type="text" required defaultValue={initialName} /> : <span className="player-name">{initialName}</span>}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={() => setIsEditing((editing) => !editing)}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}
function StageIsolation() {
  return (
    <ol id="players">
      <PlayerBasic initialName="Player 1" symbol="X" />
      <PlayerBasic initialName="Player 2" symbol="O" />
    </ol>
  );
}

// Tahap "Two-way binding"
function PlayerBound({ initialName, symbol }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);
  let editable = <span className="player-name">{playerName}</span>;
  if (isEditing) editable = <input type="text" required value={playerName} onChange={(e) => setPlayerName(e.target.value)} />;
  return (
    <li>
      <span className="player">{editable}<span className="player-symbol">{symbol}</span></span>
      <button onClick={() => setIsEditing((e) => !e)}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}
function StageBound() {
  return (
    <ol id="players">
      <PlayerBound initialName="Player 1" symbol="X" />
      <PlayerBound initialName="Player 2" symbol="O" />
    </ol>
  );
}

// Tahap "Update state immutable": papan, selalu 'X'
const INITIAL = [[null, null, null], [null, null, null], [null, null, null]];
function StageBoard() {
  const [gameBoard, setGameBoard] = useState(INITIAL);
  function handleSelectSquare(r, c) {
    setGameBoard((prev) => {
      const updated = [...prev.map((inner) => [...inner])];
      updated[r][c] = 'X';
      return updated;
    });
  }
  return (
    <ol id="game-board">
      {gameBoard.map((row, ri) => (
        <li key={ri}>
          <ol>
            {row.map((sym, ci) => (
              <li key={ci}><button onClick={() => handleSelectSquare(ri, ci)}>{sym}</button></li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

// Tahap "Lifting state up" + "Nilai turunan": satu state gameTurns, tampilkan juga isinya
function StageLifting() {
  const [gameTurns, setGameTurns] = useState([]);
  const active = gameTurns.length > 0 && gameTurns[0].player === 'X' ? 'O' : 'X';
  const board = INITIAL.map((r) => [...r]);
  for (const t of gameTurns) board[t.square.row][t.square.col] = t.player;

  function select(row, col) {
    setGameTurns((prev) => {
      const cur = prev.length > 0 && prev[0].player === 'X' ? 'O' : 'X';
      return [{ square: { row, col }, player: cur }, ...prev];
    });
  }
  return (
    <>
      <ol id="players" className="highlight-player">
        <li className={active === 'X' ? 'active' : undefined}><span className="player"><span className="player-name">Player 1</span><span className="player-symbol">X</span></span></li>
        <li className={active === 'O' ? 'active' : undefined}><span className="player"><span className="player-name">Player 2</span><span className="player-symbol">O</span></span></li>
      </ol>
      <ol id="game-board">
        {board.map((row, ri) => (
          <li key={ri}>
            <ol>
              {row.map((sym, ci) => (
                <li key={ci}><button onClick={() => select(ri, ci)} disabled={sym !== null}>{sym}</button></li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      <pre className="state-dump">{`gameTurns = ${JSON.stringify(gameTurns, null, 1).replace(/\n\s*/g, ' ')}`}</pre>
    </>
  );
}

const STAGES = { isolation: StageIsolation, bound: StageBound, board: StageBoard, lifting: StageLifting };

export default function App() {
  const Stage = STAGES[stage] || StageIsolation;
  return (
    <main>
      <div id="game-container" className="stage">
        <Stage />
      </div>
    </main>
  );
}
