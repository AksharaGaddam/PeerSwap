import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function Home() {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.animate([
        { opacity: 0, transform: 'translateY(60px)' },
        { opacity: 1, transform: 'translateY(0px)' }
      ], {
        duration: 700,
        easing: 'ease-out'
      });
    }
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#20232a 70%,#4682f7 100%)"
    }}>
      <div
        ref={cardRef}
        style={{
          background: "#2c2d33",
          padding: "40px 32px",
          borderRadius: "16px",
          boxShadow: "0 8px 32px 0 rgba(0,0,0,0.18)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
        <h1 style={{
          color: "#4F8FF9",
          fontWeight: "bold",
          fontSize: "2rem",
          marginBottom: "16px",
          letterSpacing: "1px",
          animation: "glow 2s infinite alternate"
        }}>
          PeerSwap DApp
        </h1>
        <p style={{
          color: "#bfcbd2",
          fontWeight: "normal",
          fontSize: "1.2rem",
          marginBottom: "30px",
          textAlign: "center"
        }}>
          Welcome to PeerSwap. Swap assets instantly, peer-to-peer, on Algorand.
        </p>
        <button
          onClick={() => navigate("/swap")}
          className="peerswap-btn"
          style={{
            padding: "16px 48px",
            fontSize: "1.2rem",
            color: "#fff",
            background: "linear-gradient(90deg,#4F8FF9 60%,#1FB4E7 100%)",
            border: "none",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(79,143,249,0.20)",
            fontWeight: "bold",
            cursor: "pointer",
            outline: "none",
            position: "relative",
            zIndex: 1,
            overflow: "hidden"
          }}
        >
          <span className="peerswap-btn-text">Enter PeerSwap</span>
          {/* Glowing border sweep */}
          <span className="peerswap-btn-sweep" />
        </button>
      </div>
      {/* Animations and pseudo styles */}
      <style>{`
        @keyframes glow {
          from {
            text-shadow: 0 0 6px #4F8FF9, 0 0 18px #1FB4E7;
          }
          to {
            text-shadow: 0 0 25px #4F8FF9, 0 0 60px #1FB4E7;
          }
        }
        .peerswap-btn {
          animation: pulse 1.5s infinite;
          transition: transform 0.18s cubic-bezier(.5,1.8,.5,1.1);
        }
        .peerswap-btn:hover {
          transform: scale(1.07);
        }
        .peerswap-btn:active {
          transform: scale(0.93);
        }
        /* Glowing border sweep effect */
        .peerswap-btn-sweep {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          pointer-events: none;
          border-radius: 8px;
          background: linear-gradient(120deg,rgba(79,143,249,0.0) 30%,rgba(79,143,249,0.30) 70%,rgba(31,180,231,0.14) 100%);
          opacity: 0.6;
          animation: sweep 2.2s infinite linear;
          z-index: 0;
        }
        @keyframes sweep {
          0% {
            opacity: 0.2;
            transform: scaleX(0.6) scaleY(1);
          }
          40% {
            opacity: 0.6;
            transform: scaleX(1.1) scaleY(1.25);
          }
          65% {
            opacity: 1;
            transform: scaleX(1.25) scaleY(1.1);
          }
          100% {
            opacity: 0.2;
            transform: scaleX(0.6) scaleY(1);
          }
        }
        @keyframes pulse {
          0% {
            box-shadow: 0 2px 10px rgba(79,143,249,0.20);
          }
          65% {
            box-shadow: 0 6px 32px rgba(79,143,249,0.25), 0 0px 80px #4F8FF988;
          }
          100% {
            box-shadow: 0 2px 10px rgba(79,143,249,0.20);
          }
        }
        .peerswap-btn-text {
          position: relative;
          z-index: 2;
        }
      `}</style>
    </div>
  );
}
