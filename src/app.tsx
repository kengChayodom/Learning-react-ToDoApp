import { useState } from "react"
import ToDoList from "./components/todolist"
import { Link, useSearchParams } from "react-router-dom";


interface List{
    id: string,
    name : string
}
export default function App(){
    const [todoList , setTodoList] = useState<List[]>([
        { id:"1",name:"Learning na kub"},
        { id:"2",name:"Learning EiEI"},
        { id:"3",name:"Learning keng"},
        { id:"4",name:"Learning malaja"},
    ])

    const [createInput , setCreateInput] = useState<string>("");

    const hanlderDelete = (id: string) =>{
        const temp = todoList.filter((e) => e.id !== id);
        setTodoList(temp);
    }

    const handlerAdd = () =>{
        if(!createInput){
            return;
        }
        const ToAddTodoList:List = {
            id: String(Date.now()),
            name: createInput
        }
        const temp = [...todoList,ToAddTodoList];
        setTodoList(temp);
        setCreateInput("");
    }

    const hanlderEdit = (id:string , newValue:string) => {
       const temp = todoList.map((value) => {
            
            if(value.id === id){
                value.name = newValue
            }
            return value
       })
       setTodoList(temp);
    }

    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";

    const filteredList = todoList.filter((item) => 
        item.name.toLowerCase().includes(query.toLowerCase())
    );
    
    return (
    <>
     
    <div className="flex flex-col items-center justify-center p-10 font-sans">
        <h1 className="font-bold text-3xl pt-30">Todo list for I เก่ง</h1>
        <div className="text-center ">
            <input placeholder="Search" className="border" type="text" value={query} onChange={(e) => setSearchParams({q: e.target.value})}/>
            <p> Current {query}</p>
        </div>

        <div className="flex gap-2 pt-5">
            <input placeholder="Add" className=" border border-gray-800" type="text" value={createInput} onChange={(e) => setCreateInput(e.target.value)}/>
            <button className="border-b-black border cursor-pointer" onClick={handlerAdd} >Add</button>
        </div>
        <div className="pt-5">
            {filteredList.map((value) => {
                return ( 
                    <div>
                        <Link to={`/todolist/${value.id}`} className="text-blue-500 ">
                    Open
                    </Link>
                        <div>
                            <ToDoList id={value.id} name={value.name} onDeleteList={hanlderDelete} onEditList={hanlderEdit} />
                        </div>
                    </div>
                    )             
            })}
        </div>
    </div>    
    </>)
}