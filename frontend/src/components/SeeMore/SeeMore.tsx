import PosterCard from "../PosterCard/PosterCard"

export default function SeeMore() {
    return (
        <>
            <div className="see-more-container">
                <div className="see-more-txt">
                    <span className="see-more-title">See More</span>
                    <span className="see-more-subtitle">Ordered by genre similarity</span>
                </div>

                <PosterCard/>
            </div>
        </>
    )
}