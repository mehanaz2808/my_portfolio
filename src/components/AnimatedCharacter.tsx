import { useState, useEffect } from 'react';

const AnimatedCharacter = () => {
  const [isWaving, setIsWaving] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsWaving(true);
      setTimeout(() => setIsWaving(false), 600);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <style>{`
          @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(14deg); }
            75% { transform: rotate(-14deg); }
          }
          .waving {
            animation: wave 0.5s ease-in-out;
            transform-origin: 90% 5%;
            display: inline-block;
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          .bouncing {
            animation: bounce 1s ease-in-out infinite;
          }
          @keyframes eyes-blink {
            0%, 49%, 100% { height: 8px; }
            50% { height: 2px; }
          }
          .blinking-eyes {
            animation: eyes-blink 3s ease-in-out infinite;
          }
        `}</style>

        <div className="text-7xl bouncing">
          👩‍💼
        </div>

        <div
          className={`absolute -top-2 -right-2 text-5xl ${isWaving ? 'waving' : ''}`}
          style={{
            transformOrigin: '90% 5%',
          }}
        >
          👋
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-gray-900">Mehanaz Mohammad</h2>
        <p className="text-gray-600">Java Full Stack Developer</p>
        <div className="flex gap-2 mt-1">
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">React</span>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Spring Boot</span>
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Microservices</span>
        </div>
      </div>
    </div>
  );
};

export default AnimatedCharacter;
