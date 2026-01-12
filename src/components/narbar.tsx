import { NavLink } from "react-router-dom";

export default function Narbar(){
     
    return (
    <> 
        <div className="text-3xl flex justify-center gap-4 my-6 text-center font-sans text-gray-700 antialias">
            <nav>
                <NavLink to={"/"}> Home </NavLink>

                <NavLink to={"/about"}> About </NavLink>
            </nav>
        </div>
    </>)
}