import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';
import PlayerState from './steps/PlayerState.jsx';
import PlayerRef from './steps/PlayerRef.jsx';
import PlayerRefOnly from './steps/PlayerRefOnly.jsx';
import PlayerRefCrash from './steps/PlayerRefCrash.jsx';
import TimerStatic from './steps/TimerStatic.jsx';
import TimerTimeout from './steps/TimerTimeout.jsx';
import TimerLetInside from './steps/TimerLetInside.jsx';
import TimerLetOutside from './steps/TimerLetOutside.jsx';
import TimerRef from './steps/TimerRef.jsx';
import TimerDialogOpen from './steps/TimerDialogOpen.jsx';
import TimerForward from './steps/TimerForward.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const players = {
  'name-state': PlayerState,
  'name-ref': PlayerRef,
  'ref-only': PlayerRefOnly,
  'ref-crash': PlayerRefCrash,
};
const timers = {
  'static': TimerStatic,
  'timeout': TimerTimeout,
  'let-inside': TimerLetInside,
  'let-outside': TimerLetOutside,
  'timer-ref': TimerRef,
  'dialog-open': TimerDialogOpen,
  'forward': TimerForward,
};
const step = new URLSearchParams(window.location.search).get('step');
const PlayerView = players[step] ?? Player;
const Challenge = timers[step] ?? TimerChallenge;

export default function App() {
  return (
    <div id="wrap">
      <PlayerView />
      <div id="challenges">
        <Challenge title="Easy" targetTime={1} />
        <Challenge title="Not easy" targetTime={5} />
        <Challenge title="Getting tough" targetTime={10} />
        <Challenge title="Pros only" targetTime={15} />
      </div>
    </div>
  );
}
