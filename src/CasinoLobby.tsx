import {useState} from 'react';
import { Sparkles } from 'lucide-react';
interface LobbyProps {
    onPlayGame: () => void;
}

function CasinoLobby(props: LobbyProps) {
    return (
        <div className='casino-lobby'>
            <h1 className='title'>James Casino</h1>

            <button className='btn-glass btn-large' onClick={props.onPlayGame}>
                <Sparkles size={24} />
                Play Slots
                <Sparkles size={24} />
            </button>

            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                <button className='btn-glass' disabled>
                    Blackjack 
                    <span style={{ fontSize: '0.6rem', display: 'block', marginTop: '5px' }}>(Soon)</span>
                </button>

                <button className='btn-glass' disabled>
                    Roulette 
                    <span style={{ fontSize: '0.6rem', display: 'block', marginTop: '5px' }}>(soon)</span>
                </button>
            </div>
        </div>
    );
}
export default CasinoLobby;