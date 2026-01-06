import logo from "../assets/images/darklogo.png"
import lightthemelogo from "../assets/images/lightlogo.png"
import themechanger from "../assets/svgs/darktheme.svg"
import lightthemeicon from "../assets/svgs/lighttheme.svg"

import { useTheme } from "../context/ThemeProvider";
type Props = {}

const Navbar = ({}: Props) => {
      const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";
  return (
<>
<div className='w-full px-10   flex justify-between border-b border-(--border) bg-(--bg)'>
    <img className="w-[50%] sm:w-[15%]"   src={isDark ? logo : lightthemelogo} alt="Logo" />
    <button onClick={toggleTheme}>
    <img className="w-6 sm:w-8" src={isDark ?  themechanger : lightthemeicon} alt="Theme Icon Changer" />
    </button>
</div>

</>
  )
}

export default Navbar