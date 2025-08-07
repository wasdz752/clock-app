export default function BottomDetail({detail}) {
    return (
        <div className="bottom-detail flex flex-col">
            <h3 className="detail__info text-gray-600 tracking-[2px] md:mb-5 text-[12px] md:text-[15px]">{detail.info.toUpperCase()}</h3>

            <h2 className="detail__content text-[var(--text-color)] font-[800] text-[20px] md:text-[2rem]">{detail.content}</h2>
        </div>
    )
}