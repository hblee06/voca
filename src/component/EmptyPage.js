import { Link } from "react-router-dom";

export default function EmptyPage() {
    return(
        <>
        <h2>間違った接近です。</h2> 
        <Link to="/">戻る</Link>       
        </>
    );
}