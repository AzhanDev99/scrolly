import Typography from "./Typography";
import eyeicon from "../assets/svgs/eyeicondark.svg";
import charticon from "../assets/svgs/chart-line.svg";
import cardsdata from "../data/cards.json";
import eyelight from "../assets/svgs/eyelight.svg"
import chartlinelight from "../assets/svgs/chartlinelight.svg"

import { useTheme } from "../context/ThemeProvider";

type CardType = {
  id?: number;
  img?: string;
  name?: string;
  author?: string;
  views?: number;
  graph?: string;
};

const Scrollycards = () => {
    const {theme} = useTheme();
    const isDark = theme ==="dark" 
  return (
    <>
      <div className='w-full bg-(--bg) flex px-6 sm:px-16 justify-between flex-wrap gap-2 sm:gap-5'>
        {cardsdata.map((card: CardType) => (
          <div className='w-[47%] sm:w-[18%] sm:pb-3 bg-white/10 rounded-2xl overflow-hidden border-2 border-(--filter-border)'>
            <img
              className='h-20 sm:h-40 bg-blue-500 w-full object-cover'
              src={card.img}
              alt=''
            />
            <div className='flex flex-col py-2 px-2'>
              <Typography variant='body'>{card.author}</Typography>
              <Typography variant='subheading'>Lorem Ipsum</Typography>
              <div className='flex gap-4'>
                <div className='flex gap-2'>
                  <img src={isDark ? eyeicon : eyelight} alt='' />
                  <Typography variant='body'>{card.views}</Typography>
                </div>
                <div className='flex gap-2'>
                  <img className='w-4' src={isDark ?charticon :chartlinelight} alt='' />
                  <Typography variant='body'>{card.graph}</Typography>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full h-32 flex items-center justify-center">
        <button>
            <img src="" alt="" />
            <Typography variant="subheading">Previous</Typography>
        </button>
        {/* <div className="w-[30%] bg-blue-400 py-5"></div> */}
        <button>
            <img src="" alt="" />
            <Typography variant="subheading">next</Typography>
        </button>

        <Typography variant="subheading" className="pl-10">Showing 11 of 50 results</Typography>
      </div>
    </>
  );
};

export default Scrollycards;
