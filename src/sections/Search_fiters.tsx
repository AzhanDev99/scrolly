import Filtres from "../components/Filtres"
// import Typography from "../components/Typography"
import searchicondark from "../assets/svgs/searchdark.svg"
import usericondark from "../assets/svgs/usericondark.svg"
import allicondark from "../assets/svgs/allicondark.svg"
import clockicondark from "../assets/svgs/clockicondark.svg"
import searchiconlight from "../assets/svgs/searchlight.svg"
import usericonlight from "../assets/svgs/usericonlight.svg"
import alliconlight from "../assets/svgs/alliconlight.svg"
import clockiconlight from "../assets/svgs/clockiconlight.svg"




type Props = {}

const Search_fiters = ({}: Props) => {

  return (
<>
<div className='w-full h-32 flex flex-col sm:flex-row items-center justify-between pt-10 px-6 sm:px-16 bg-(--bg)'>
    <div className="w-full sm:w-[55%] h-fit ">
      <Filtres text="Search by title or author..." imgdark={searchicondark} imglight={searchiconlight}/>
    </div>
    
<div className="flex gap-2 sm:gap-4 w-full sm:w-[45%] justify-between sm:justify-end">
    <Filtres text="Author" imgdark={usericondark} imglight={usericonlight}/>
  <Filtres text="All Time" imgdark={clockicondark} imglight={clockiconlight}/>
  <Filtres text="All Scrollys" imgdark={allicondark} imglight={alliconlight}/>
</div>
</div>
</>
  )
}

export default Search_fiters