import { Link } from "react-router-dom";
import "./PosterCard.css";
import AOT from "../../assets/Attack On Titan - Japanese Anime Poster (1).jpg";
import AOT2 from "../../assets/42643527719181703.jpg";
import FT from "../../assets/Fairy Tail volume 9.jpg";
import Elsa from "../../assets/Elsa Scarlet.jpg";


interface Poster {
    title: string;
    img: string;
}

export default function PosterCard() {

    const posters: Poster[] = [
        {title: "Your Name", img: AOT},
        {title: "Bleach", img: AOT2},
        {title: "Naruto", img: Elsa},
        {title: "Boruto", img: FT},
        {title: "Hwarang", img: AOT},
        {title: "ACOTAR", img: Elsa},
        {title: "AOT", img: AOT2},
        {title: "Love Island", img: FT},
        {title: "Goodwill Hunting", img: AOT},
        {title: "Sterling Point", img: AOT2}
    ];
    
    return (
        <>
            
            <div className="poster-container">
                {posters.map((poster) => {
                    return (
                        <div className="poster-card">
                            <Link to="/page"><span role="button" className="poster-img"><img src={poster.img}></img></span></Link>
                            <div className="absolute-positioning">
                                <div className="poster-title">{poster.title}</div>
                            </div>
                        </div>
            
                    )
                })}
            </div>
            
        </>
    )
}