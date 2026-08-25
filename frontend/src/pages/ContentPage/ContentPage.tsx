import ContentDescription from "../../components/ContentDescription/ContentDescription"
import ContentInfo from "../../components/ContentInfo/ContentInfo"
import SeeMore from "../../components/SeeMore/SeeMore"

export default function ContentPage() {
    return (
        <>
            <div className="content-page-container">
                <ContentDescription/>
                <ContentInfo/>
                <SeeMore/>
            </div>
            
        </>
    )
}