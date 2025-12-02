import {useState} from 'react';
import './App.css';
import { Home, Coins } from 'lucide-react';
interface SlotProps {
    onEndGame: () => void
    tokens : number;
    setTokens: (n: number) => void;
}
 const slotImages = [
    "https://freecsc.com/Images/lemon.png",
    "https://freecsc.com/Images/cherry.png",
    "https://freecsc.com/Images/banana.png",
    "https://freecsc.com/Images/melon.png"
];
function SlotMachine(props: SlotProps) {
    const [slots, setSlots] = useState<string[]>([
        slotImages[0],
        slotImages[1],
        slotImages[2]
    ]);
    const [msg, setMsg] = useState<string>('')
    const [spinning, setSpinning] = useState<boolean>(false);
    function spin() {

        if (props.tokens < 1) {
            setMsg("You are out of money!")
            return;
        }

        let currentTokens = props.tokens -1;
        props.setTokens(currentTokens);

        setSpinning(true);

        setTimeout(() => {

            let i1 = Math.floor(Math.random() * slotImages.length);
            let i2 = Math.floor(Math.random() * slotImages.length);
            let i3 = Math.floor(Math.random() * slotImages.length);

            let img1 = slotImages[i1];
            let img2 = slotImages[i2];
            let img3 = slotImages[i3];

            setSlots([img1, img2, img3]);

            if (img1 === img2 && img2 === img3) {
                setMsg("YOU WON!");
                props.setTokens(currentTokens + 14);
            }
            else {
                setMsg("");
            }

            setSpinning(false);
        },1000);
    }
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* 1. The Minimal Title */}
        <h1 className="title">Slots</h1>

        {/* 2. The New Glass Header Bar */}
        <div className="glass-header">
            
            {/* Left Side: Home Button */}
            <button className="btn-glass" style={{ padding: '10px 20px', fontSize: '0.8rem' }} onClick={props.onEndGame}>
                <Home size={18} style={{ marginRight: '8px' }} />
                Lobby
            </button>

            {/* Right Side: Tokens */}
            <div style={{ display: 'flex', alignItems: 'center', color: 'white', fontWeight: '300' }}>
                <Coins size={18} style={{ marginRight: '8px', color: '#ffd700' }} />
                <span style={{ letterSpacing: '2px' }}>{props.tokens}</span>
            </div>
        </div>
            <div className="slot-container">

                {/* Slot 1 */}
                <div className="slot-window">
                    <img
                        className={spinning ? "wheel-spinning" : "slot-img"}
                        src={slots[0]}
                        alt="slot1"
                    />
                </div>

                {/* Slot 2 */}
                <div className="slot-window">
                    <img
                        className={spinning ? "wheel-spinning" : "slot-img"}
                        src={slots[1]}
                        alt="slot2"
                    />
                </div>

                {/* Slot 3 */}
                <div className="slot-window">
                    <img
                        className={spinning ? "wheel-spinning" : "slot-img"}
                        src={slots[2]}
                        alt="slot3"
                    />
                </div>
            </div>
            <h2 
                className="win-message"
                style={{ color: 'red' }}
            >
                {msg}
            </h2>
            <button
                className="btn-glass btn-large"
                onClick={spin}
                disabled={spinning || props.tokens ===0}
                >
                    {props.tokens ===0 ? "No Tokens" : (spinning ? "Spinning..." : "Spin")}
            </button>
        </div>
    );
}
export default SlotMachine