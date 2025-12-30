import { useTheme } from "../context/ThemeProvider";
import Typography from "./Typography"


type Props = {
    text:string,
    imgdark:string,
    imglight:string,
}

const Filtres = ({text,imgdark,imglight}: Props) => {
          const { theme } = useTheme();
    const isDark = theme === "dark";
  return (
<>
<div className='bg-(--bg) border-2 border-(--filter-border) flex items-center justify-center gap-2 px-2 sm:px-6 py-2 rounded-2xl'>
<img className="w-6 sm:w-7" src={isDark ?imgdark : imglight} alt="" />
<Typography variant="subheading">{text}</Typography>
</div>
</>
  )
}

export default Filtres