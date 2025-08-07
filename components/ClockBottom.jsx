import { useContext } from "react"
import ClockContext from "../contexts/ClockContext"
import BottomDetail from "./BottomDetail";

export default function ClockBottom({isMore}) {
    const { clockData } = useContext(ClockContext);

    return (
        <div className={`clock-bottom-container h-auto w-full bg-[var(--bg-color)] z-2 opacity-90 flex relative ${isMore ? "block" : "hidden"}`}>
            <div className="clock-bottom-wrapper max-w-[1080px] w-full h-fit-content my-0 mx-auto lg:py-[5rem] md:py-[6rem] grid md:grid-rows-2 md:grid-cols-[1fr_1fr] md:gap-y-10 lg:gap-y-7 md:px-[2rem] sm:grid-rows-4 sm:grid-cols-1 px-7 py-12 gap-y-[10px]">
                <BottomDetail detail={{info: "Current Timzone", content: clockData.region}} />
                <BottomDetail detail={{info: "Day of the week", content: clockData.month}}/>
                <BottomDetail detail={{info: "Day of the year", content: clockData.year}}/>
                <BottomDetail detail={{info: "Week Number", content: clockData.week}}/>                
            </div>

            <div className="creator__box absolute bottom-[5%] right-[5%]">
                    <h3 className="text-white">By <span className="font-[800]">Wassim Azura</span></h3>
            </div>
        </div>    
    )
}