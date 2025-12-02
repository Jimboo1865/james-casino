import { useState } from "react";
import CasinoLobby from './CasinoLobby';
import SlotMachine from './SlotMachine';

function App() {
  const [tokens, setTokens] = useState<number>(20);
  const [currentScreen, setCurrentScreen] = useState<string>('lobby');
  let content;
  if (currentScreen === 'lobby') {
    content = <CasinoLobby onPlayGame={goToSlots} />
    }
  else {
    content = <SlotMachine 
    onEndGame={backToLobby}
    tokens={tokens}
    setTokens={setTokens}
    />
  }

  function goToSlots() {
    setCurrentScreen('slots');
  }
  function backToLobby() {
    setCurrentScreen('lobby');
  }

  return ( 
    <div className="app-container">

      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="orb orb-4"></div>
      <div className="orb orb-5"></div>

      <div style={{ zIndex: 10, position: 'relative' }}>
        {content}
      </div>
    </div>
  );
}
export default App