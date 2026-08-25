
interface Poster {
    title: string;
    img: string;
}

export default function PosterCard() {

    const posters: Poster[] = [
        {title: "Your Name", img: "your-name"},
        {title: "Bleach", img: "bleach"},
        {title: "Naruto", img: "naruto"},
        {title: "Boruto", img: "Boruto"},
        {title: "Hwarang", img: "hwarang"},
        {title: "ACOTAR", img: "a-c-t-a-r"},
        {title: "AOT", img: "a-o-t"},
        {title: "Love Island", img: "love-island"},
        {title: "Goodwill Hunting", img: "goodwill-hunting"},
        {title: "Sterling Point", img: "st-pt"}
    ];
    
    return (
        <>
            {posters.map((poster) => {
                return (
                <div className="poster-container">
                    <span className="poster-img">{poster.img}</span>
                    <div className="poster-icon">icon</div>
                    <div className="poster-title">{poster.title}</div>
                </div>
                )
            })}
        </>
    )
}