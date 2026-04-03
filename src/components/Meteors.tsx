"use client";

import { useEffect, useState } from "react";

const ALL_METEORS = [
  { top: "5%", left: "15%", delay: "0s", duration: "3s" },
  { top: "12%", left: "35%", delay: "2s", duration: "2.8s" },
  { top: "8%", left: "55%", delay: "4.5s", duration: "3.2s" },
  { top: "3%", left: "72%", delay: "1.2s", duration: "2.5s" },
  { top: "15%", left: "88%", delay: "3.5s", duration: "3s" },
  { top: "20%", left: "25%", delay: "5.5s", duration: "2.8s" },
  { top: "7%", left: "45%", delay: "7s", duration: "3.4s" },
  { top: "18%", left: "65%", delay: "1.5s", duration: "2.6s" },
  { top: "2%", left: "10%", delay: "8s", duration: "3.5s" },
  { top: "10%", left: "80%", delay: "5s", duration: "3s" },
  { top: "25%", left: "50%", delay: "9s", duration: "2.4s" },
  { top: "6%", left: "92%", delay: "3s", duration: "3.2s" },
];

export default function Meteors() {
  const [count, setCount] = useState(12);

  useEffect(() => {
    // Fewer meteors on mobile for performance
    if (window.innerWidth < 768) setCount(5);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {ALL_METEORS.slice(0, count).map((m, i) => (
        <span
          key={i}
          className="absolute inline-flex will-change-transform"
          style={{
            top: m.top,
            left: m.left,
          }}
        >
          <span
            className="meteor"
            style={{
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
          />
        </span>
      ))}
    </div>
  );
}
