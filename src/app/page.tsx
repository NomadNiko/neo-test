"use client";

import { useState } from "react";

export default function Home() {
  const [toggles, setToggles] = useState({
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
  });

  const handleToggle = (id: number) => {
    setToggles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const switches = [
    {
      id: 1,
      size: 200,
      iconSize: 70,
      iconClass: "fa-power-off",
      shape: "circle",
      color: "#f5d5d8",
      popOut: false
    },
    {
      id: 2,
      size: 150,
      iconSize: 50,
      iconClass: "fa-heart",
      shape: "circle",
      color: "#d5e5f5",
      popOut: true
    },
    {
      id: 3,
      size: 180,
      iconSize: 60,
      iconClass: "fa-certificate",
      shape: "square",
      color: "#f5f5d5",
      popOut: true
    },
    {
      id: 4,
      size: 160,
      iconSize: 55,
      iconClass: "fa-wifi",
      shape: "square",
      color: "#d5f5e5",
      popOut: false
    },
    {
      id: 5,
      size: 220,
      iconSize: 75,
      iconClass: "fa-lightbulb-o",
      shape: "circle",
      color: "#e5d5f5",
      popOut: false
    },
    {
      id: 6,
      size: 140,
      iconSize: 45,
      iconClass: "fa-sun-o",
      shape: "square",
      color: "#d5f5f5",
      popOut: true
    },
  ];

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
      />

      <div className="min-h-screen flex items-center justify-center p-8" style={{ background: '#fafafa' }}>
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-2 gap-8">
            {switches.map((sw) => (
              <div
                key={sw.id}
                className="p-8 flex items-center justify-center"
                style={{
                  background: sw.color,
                  borderRadius: '20px',
                  boxShadow: sw.id % 2 === 1
                    ? 'inset -5px -5px 9px rgba(255, 255, 255, 0.45), inset 5px 5px 9px rgba(94, 104, 121, 0.3)'
                    : '-5px -5px 9px rgba(255, 255, 255, 0.45), 5px 5px 9px rgba(94, 104, 121, 0.3)',
                }}
              >
                <div
                  onClick={() => handleToggle(sw.id)}
                  style={{
                    height: `${sw.size}px`,
                    width: `${sw.size}px`,
                    borderRadius: sw.shape === 'circle' ? '50%' : '20px',
                    boxShadow: sw.popOut
                      ? (toggles[sw.id]
                          ? `-10px -10px 15px rgba(255, 255, 255, 0.5), 10px 10px 15px rgba(70, 70, 70, 0.12)`
                          : `inset -10px -10px 15px rgba(255, 255, 255, 0.5), inset 10px 10px 15px rgba(70, 70, 70, 0.12)`)
                      : (toggles[sw.id]
                          ? `-10px -10px 15px rgba(255, 255, 255, 0.5), 10px 10px 15px rgba(70, 70, 70, 0.12), inset -10px -10px 15px rgba(255, 255, 255, 0.5), inset 10px 10px 15px rgba(70, 70, 70, 0.12)`
                          : `-10px -10px 15px rgba(255, 255, 255, 0.5), 10px 10px 15px rgba(70, 70, 70, 0.12)`),
                    border: `${sw.size * 0.1}px solid ${sw.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <i
                    className={`fa ${sw.iconClass}`}
                    style={{
                      fontSize: `${sw.iconSize}px`,
                      color: toggles[sw.id] ? '#15e38a' : '#7a7a7a',
                      transition: 'color 0.3s ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
