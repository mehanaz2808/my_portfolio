import { useEffect, useState } from 'react';

const FloatingEmojis = () => {
  const [emojis, setEmojis] = useState<Array<{
    id: number;
    emoji: string;
    x: number;
    y: number;
    duration: number;
  }>>([]);

  useEffect(() => {
    const emojiList = ['✨', '🚀', '💻', '⚡', '🎯', '🌟', '💡', '🎨', '🔥', '🌈'];
    let id = 0;

    const interval = setInterval(() => {
      if (emojis.length < 8) {
        const randomEmoji = emojiList[Math.floor(Math.random() * emojiList.length)];
        const randomDuration = 4 + Math.random() * 3;

        setEmojis(prev => [...prev, {
          id: id++,
          emoji: randomEmoji,
          x: Math.random() * 100,
          y: 100,
          duration: randomDuration
        }]);
      }
    }, 1500);

    const cleanupInterval = setInterval(() => {
      setEmojis(prev => prev.slice(-7));
    }, 5000);

    return () => {
      clearInterval(interval);
      clearInterval(cleanupInterval);
    };
  }, [emojis.length]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {emojis.map((item) => (
        <div
          key={item.id}
          className="fixed text-3xl"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            animation: `float-up ${item.duration}s ease-in forwards`,
            opacity: 0.7,
          }}
        >
          {item.emoji}
        </div>
      ))}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes wave {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(14deg);
          }
          75% {
            transform: rotate(-14deg);
          }
        }
        .wave {
          animation: wave 0.5s ease-in-out infinite;
          display: inline-block;
          transform-origin: 70% 70%;
        }
      `}</style>
    </div>
  );
};

export default FloatingEmojis;
