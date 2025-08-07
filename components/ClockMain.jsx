import { useContext } from "react";
import ClockContext from "../contexts/ClockContext";

function ClockMain({isMore, setIsMore}) {
    const { clockData } = useContext(ClockContext);

    return (
        <section className="clock-main-container h-[100vh] w-full flex-auto z-2 relative">
            <div className="clock-main-wrapper flex flex-col justify-between md:pt-[56px] md:pb-[98px] mx-auto my-0 max-w-[1100px] h-full w-full text-white p-[2rem] md:px-[3rem] lg:px-[2rem]">
                <div className="quote-wrapper h-auto grid grid-cols-[1fr_1.67rem] gap-x-10  max-w-[573px] mb-[3rem]">
                    <div className="quote-box">
                        <h3 className="quote-text italic mb-[10px] md:text-[1rem] text-[13px]">{`"${clockData.quote?.quote || ""}"`}</h3>

                        <h4 className="quote-author font-[600]">{clockData.quote.author}</h4>
                    </div>

                    <button className="refresh h-5 w-5 cursor-pointer flex items-start" onClick={() => window.location.reload()}><img src="/assets/desktop/icon-refresh.svg" className="h-auto w-auto"/></button>
                </div>

                <div className="clock-inner w-full h-auto grid md:grid-cols-[1fr_max-content] md:grid-rows-1 items-end justify-end grid-cols-1 grid-rows-[1fr_max-content] gap-y-10">
                    <div className="clock-time flex flex-col justify-between">
                        <div className="clock-period flex flex-row items-center gap-[10px] h-auto w-full">
                            <img className="w-7 h-auto " src={`/assets/desktop/icon-${clockData.period === "PM" ? "moon" : "sun"}.svg`}/>
                            <h2 className="lg:text-[20px] md:text-[17px] sm:text-[15px] tracking-[4px]">GOOD {clockData.greet.toUpperCase()},  IT'S CURRENTLY</h2>
                        </div>

                        <div className="current_time w-full flex flex-row items-center gap-[10px] md:gap-[30px]">
                            <h1 className="time-now lg:text-[180px] md:text-[150px] text-[100px] font-[800]">{clockData.currentTime}</h1>
                            <h2 className="time-period text-[25px] md:text-[50px]">{clockData.period}</h2>
                        </div>

                        <h2 className="time_zone font-[700] lg:text-[30px] md:text-[25px] text-[20px] tracking-[3px]" >IN {clockData.region} {clockData.zip_code}</h2>
                    </div>

                    <button className={`expand text-gray-600 bg-white rounded-[var(--border-radius)] font-[700] md:tracking-[7px] tracking-[5px] rounded-[var(--border-radius)] flex flex-row items-center justify-between md:w-[150px] md:h-[56px] h-[45px] md:text-[16px] text-[13px] pt-[8px] pr-[9px] pb-[8px] pl-[21px] gap-x-1 w-[120px]`} onClick={() => setIsMore(!isMore)}>{isMore ? "LESS" : "MORE"} <img className={`hover:opacity-80 ${!isMore ? "transform rotate-180" : ""} md:w-auto md:h-[40px] h-auto w-[30px]`} src={`/assets/desktop/icon-arrow-up.svg`}/></button>
                </div>
            </div>
        </section>
    )
}

export default ClockMain;