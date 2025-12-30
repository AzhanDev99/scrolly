import arrowiconlight from "../assets/svgs/arrowdown.svg";
import arrowicondark from "../assets/svgs/arrowdownblack.svg";
import Typography from "./Typography";
import { useTheme } from "../context/ThemeProvider";
type Props = {};

const Button = ({}: Props) => {
  const { theme } = useTheme();

  const isDark = theme === "dark";
  return (
    <>
      <div className='bg-(--button-background) px-4 sm:px-6 py-2 w-fit rounded-full flex items-center justify-center'>
        <button className='flex items-center justify-centern gap-4'>
          <Typography variant='buttontext'>Explore Scrollys</Typography>
          <img src={isDark ? arrowicondark : arrowiconlight} alt='' />
        </button>
      </div>
    </>
  );
};

export default Button;
