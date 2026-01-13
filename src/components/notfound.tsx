import { Link } from "react-router-dom"


export default function  NotFound(){

    return (<>
    <div className="flex justify-center items-center text-2xl h-screen">
        <h1>Not found page 🐌</h1>
        <Link to="/">
            <button className="border">Go back Home</button>
        </Link>
    </div>
    </>)
}