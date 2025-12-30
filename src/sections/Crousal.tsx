import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cardsData = [1, 2, 3, 4, 5, 6, 7];

const Carousel = () => {
  const [cards, setCards] = useState<number[]>(cardsData);

  const next = () => {
    setCards((prev) => [...prev.slice(1), prev[0]]);
  };

  const prev = () => {
    setCards((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  const centerIndex = 3; // card 4 center

  const cardWidth = 320; // 20rem = 320px
  const cardGap = -4; // spacing between cards

  return (
    <div className="relative w-4/5 mx-auto h-[80vh] flex items-center justify-center overflow-hidden">
      
      {/* Prev Button */}
      <button
        onClick={prev}
        className="absolute left-0 z-50 bg-black/60 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Cards */}
      <div className="relative w-full h-full flex items-center justify-center">
        {cards.map((card, index) => {
          const isCenter = index === centerIndex;
          const offset = (index - centerIndex) * (cardWidth + cardGap);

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
                width: "20rem", // 20rem fixed
                transform: `translateX(${offset}px) scale(${isCenter ? 1 : 0.9})`,
                opacity: isCenter ? 1 : 0.6,
                background: isCenter
                  ? "linear-gradient(135deg, #2563eb, #1e40af)"
                  : "linear-gradient(135deg, #111827, #1f2933)",
              }}
            >
              Card {card}
            </div>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={next}
        className="absolute right-0 z-50 bg-black/60 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <ChevronRight size={28} />
      </button>
    </div>
  );
};

export default Carousel;
