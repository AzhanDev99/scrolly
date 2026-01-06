import Typography from "./Typography";
import eyeicon from "../assets/svgs/eyeicondark.svg";
import charticon from "../assets/svgs/chart-line.svg";
import cardsdata from "../data/cards.json";
import eyelight from "../assets/svgs/eyelight.svg";
import chartlinelight from "../assets/svgs/chartlinelight.svg";

import { useTheme } from "../context/ThemeProvider";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type CardType = {
  id?: number;
  img?: string;
  name?: string;
  author?: string;
  views?: number;
  graph?: string;
};

const Scrollycards = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [currentpage, setCurrentpage] = useState(1);
  const totalNoOfCards = 10;

  const indexoflastcard = currentpage * totalNoOfCards;
  const indexoffirstcard = indexoflastcard - totalNoOfCards;
  const currentcard = cardsdata.slice(indexoffirstcard, indexoflastcard);
  const totalpages = Math.ceil(cardsdata.length / totalNoOfCards);

  const gotonextpage = () => {
    setCurrentpage((prev) => Math.min(prev + 1, totalpages));
  };
  const gotoprevpage = () => {
    setCurrentpage((prev) => Math.max(prev - 1, 1));
  };
  const goToPage = (page: number) => {
    setCurrentpage(page);
  };
  return (
    <>
      <div className='w-full bg-(--bg) flex px-6 sm:px-16 justify-between flex-wrap gap-2 sm:gap-5'>
        {currentcard.map((card: CardType) => (
          <div className='w-[47%] sm:w-[18%] sm:pb-3 bg-white/10 rounded-2xl overflow-hidden border-2 border-(--filter-border) hover:border-black scale-100 hover:scale-105 transition-all duration-300 hover:cursor-pointer group relative hover:pb-0'>
            <img
              className='h-20 sm:h-40 bg-blue-500 w-full object-cover group-hover:absolute group-hover:h-full group-hover:w-full group-hover:opacity-80'
              src={card.img}
              alt=''
            />
            <div className='flex flex-col py-2 px-2 group-hover:opacity-100 group-hover:backdrop-blur-sm group-hover:h-full group-hover:w-full group-hover:p-0 group-hover:items-center group-hover:justify-center group-hover:gap-5'>
              <Typography variant='body' className="group-hover:text-2xl group-hover:font-bold group-hover:text-(--button-text)">{card.author}</Typography>
              <Typography variant='subheading'>Lorem Ipsum</Typography>
              <div className='flex gap-4'>
                <div className='flex gap-2 w-14'>
                  <img src={isDark ? eyeicon : eyelight} alt='' />
                  <Typography variant='body'>{card.views}</Typography>
                </div>
                <div className='flex gap-2'>
                  <img
                    className='w-4'
                    src={isDark ? charticon : chartlinelight}
                    alt=''
                  />
                  <Typography variant='body'>{card.graph}</Typography>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='w-full py-20 flex items-center justify-center gap-4'>
        <button
          onClick={gotoprevpage}
          disabled={currentpage === 1}
          className='flex disabled:opacity-50'>
          <ChevronLeft color='white' size={28} />
          <Typography variant='subheading'>Previous</Typography>
        </button>

        {Array.from({ length: totalpages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => goToPage(i + 1)}
            className={`px-4 py-2 rounded-full ${
              currentpage === i + 1 ? "bg-gray-300 text-(--text-black)" : "bg-none text-(--text-white)"
            }`}>
            {i + 1}
          </button>
        ))}

        <button
          onClick={gotonextpage}
          disabled={currentpage === totalpages}
          className='flex disabled:opacity-50'>
          <Typography variant='subheading'>Next </Typography>
                      <ChevronRight color="white" size={28} />
        </button>

        <Typography variant='subheading' className='pl-10'>
          Showing {indexoffirstcard + 1} <span className="px-2">to</span> 
           {Math.min(indexoflastcard, cardsdata.length)} of {cardsdata.length}
          results
        </Typography>
      </div>
    </>
  );
};

export default Scrollycards;
