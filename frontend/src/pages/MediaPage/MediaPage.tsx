import Header from "../../components/Header/Header";
import Nav from "../../components/Nav/Nav";
import PosterCard from "../../components/PosterCard/PosterCard";

interface MediaProps {
    status: string;
}

export default function MediaPage({ status }: MediaProps) {
    return (
        <div className="media-page">
            <Header status={status}/>
            
            <Nav/>
            <PosterCard/>
        </div>
    );
}