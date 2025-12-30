import Button from "../components/Button";
import Carousel from "../sections/Crousal";
import Navbar from "../sections/Navbar";
import Search_fiters from "../sections/Search_fiters";
import Typography from "../components/Typography";
import Scrollycards from "../components/Scrollycards";
import Reservedrights from "../sections/Reservedrights";
// import Crousal from '../components/Crousal'
type Props = {};

const Hero = ({}: Props) => {
  return (
    <>
      {/* <Crousal /> */}
      <Navbar />
       <div className='bg-(--bg) h-fit w-full flex items-center flex-col'>
        <Typography
          variant='Mainheading'
          className='w-[75%] sm:w-[50%] text-center pt-16 sm:pt-28 pb-5 sm:pb-10'>
          Discover Stories That Scroll With You.
        </Typography>
        <Button />
        <Carousel />
        <Search_fiters />
       <Scrollycards />
        <Reservedrights />
      </div>
    </>
  );
};

export default Hero;
