import { useParams } from "react-router-dom"

export default function ToDoListDetail(){
    
    const {id} = useParams();
    
    return (<>

        <div className="text-center text-4xl">
            <h1> TodoList Items {id}</h1>
        </div>
    </>)
}