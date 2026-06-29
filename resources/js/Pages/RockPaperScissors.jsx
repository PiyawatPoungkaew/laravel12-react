import { useState } from 'react';
import { Head } from '@inertiajs/react';

export default function RockPaperScissors() {
    const [playerChoice, setPlayerChoice] = useState("-");
    const [botChoice, setBotChoice] = useState("-");
    const [result, setResult] = useState("เริ่มเกมได้เลย!");

    const choices = ["ค้อน", "กรรไกร", "กระดาษ"];

    const playGame = (playerSelection) => {
        setPlayerChoice(playerSelection);
        
        // บอทสุ่มเลือก
        const randomBot = choices[Math.floor(Math.random() * choices.length)];
        setBotChoice(randomBot);
        
        // ตัดสินแพ้ชนะ
        if (playerSelection === randomBot) {
            setResult("เสมอ! 🤝");
        } else if (
            (playerSelection === "ค้อน" && randomBot === "กรรไกร") ||
            (playerSelection === "กรรไกร" && randomBot === "กระดาษ") ||
            (playerSelection === "กระดาษ" && randomBot === "ค้อน")
        ) {
            setResult("คุณชนะ! 🎉");
        } else {
            setResult("คุณแพ้! 😢");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
            <Head title="เกมเป่ายิ้งฉุบ" />
            
            <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>✌️ มินิเกม เป่ายิ้งฉุบ ✊</h1>
            
            <div style={{ marginBottom: "20px", fontSize: "1.2rem" }}>
                <p>คุณเลือก: <strong style={{ color: "blue" }}>{playerChoice}</strong></p>
                <p>บอทเลือก: <strong style={{ color: "red" }}>{botChoice}</strong></p>
            </div>
            
            <h2 style={{ fontSize: "1.8rem", color: result.includes("ชนะ") ? "green" : result.includes("แพ้") ? "red" : "gray", marginBottom: "30px" }}>
                ผลลัพธ์: {result}
            </h2>
            
            {/* ปุ่มกดเล่นเกม */}
            <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
                <button onClick={() => playGame("ค้อน")} style={btnStyle}>✊ ค้อน</button>
                <button onClick={() => playGame("กรรไกร")} style={btnStyle}>✌️ กรรไกร</button>
                <button onClick={() => playGame("กระดาษ")} style={btnStyle}>✋ กระดาษ</button>
            </div>
        </div>
    );
}

// ตกแต่งปุ่มให้ดูสวยงาม
const btnStyle = {
    padding: "10px 20px", 
    fontSize: "1.2rem", 
    cursor: "pointer", 
    borderRadius: "8px",
    backgroundColor: "#333",
    color: "white",
    border: "none"
};