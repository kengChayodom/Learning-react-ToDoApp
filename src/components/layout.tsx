import { Outlet } from "react-router-dom";
import Narbar from "./Narbar";


export default function Layout(){
    
    return (
    <>
        <div>
            <Narbar />

            <div>
                <Outlet />
            </div>
        </div>
    </>)
}