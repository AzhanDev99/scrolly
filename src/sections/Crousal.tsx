import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "../context/ThemeProvider";

const cardsData = [1, 2, 3, 4, 5, 6, 7];

const Carousel = () => {
  const [cards, setCards] = useState<number[]>(cardsData);

  const next = () => {
    setCards((prev) => [...prev.slice(1), prev[0]]);
  };

  const prev = () => {
    setCards((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <div className='relative  w-full h-full px-20'>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  h-32 w-full z-50'>
        {/* Prev Button */}
        <button
          onClick={prev}
          className={
            isDark
              ? `absolute left-10 z-50 p-3 rounded-full 
             bg-white/20 backdrop-blur-md border border-white/30
             hover:scale-110 transition-transform`
              : `absolute left-10 z-50 p-3 rounded-full 
             bg-black/20 backdrop-blur-md border border-black/30
             hover:scale-110 transition-transform`
          }>
          <ChevronLeft color='white' size={50} />
        </button>

        <button
          onClick={next}
          className={
            isDark
              ? `absolute right-10 z-50 p-3 rounded-full 
             bg-white/20 backdrop-blur-md border border-white/30
             hover:scale-110 transition-transform`
              : `absolute right-10 z-50 p-3 rounded-full 
             bg-black/20 backdrop-blur-md border border-black/30
             hover:scale-110 transition-transform`
          }>
          <ChevronRight color='white' size={50} />
        </button>
      </div>

      <div className='relative w-full h-[80vh] flex items-center justify-center overflow-hidden my-20'>
        {/* Cards */}
        <div className='relative w-full h-full flex items-center justify-center'>
          {cards.map((card, index) => {
            const isCenter = index === 3;

            return (
              <div
                key={card}
                className={`
                absolute transition-all duration-500 ease-in-out
                rounded-2xl border border-white/20 backdrop-blur-md
                flex items-center justify-center text-6xl font-bold
                text-white
                ${isCenter ? "z-30 scale-100" : "z-10 scale-90"}
              `}
                style={{
                  height: "80vh",
                  width: "18rem",
                  transform: `
                  translateX(${(index - 3) * 220}px)
                  scale(${isCenter ? 1 : 0.9})
                `,
                  opacity: isCenter ? 1 : 0.6,
                  background: isCenter
                    ? "linear-gradient(135deg, #2563eb, #1e40af)"
                    : "linear-gradient(135deg, #111827, #1f2933)",
                }}>
                Card {card}
              </div>
            );
          })}
        </div>

        {/* Next Button */}
        {/* <button
        onClick={next}
        className="absolute right-6 z-50 bg-black/60 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <ChevronRight size={28} />
      </button> */}
      </div>
    </div>
  );
};

export default Carousel;
