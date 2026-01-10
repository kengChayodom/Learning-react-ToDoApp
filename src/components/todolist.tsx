import { useState } from "react"


interface ListProp{
    id: string
    name: string
    onDeleteList: (id: string) => void
    onEditList: (id: string , newValue: string) => void
}

export default function ToDoList( {id,name ,onDeleteList,onEditList}:ListProp){
    const [isEdit , setIsEdit] = useState<boolean>(false);
    const [currentInput , setCurrentInput] = useState<string>("");

    const Edited =() => {
        if(!currentInput){
            return;
        }
        onEditList(id , currentInput)
    }

    return (<>
    
    { isEdit ? (<> 
    <div className="flex items-center gap-5">
        <input  className="border border-b-black " type="text" value={currentInput} onChange={(e) => setCurrentInput(e.target.value)}/>
        <div className="flex justify-between items-center gap-5">
            <button  className="border cursor-pointer" onClick={() => {
            setIsEdit(false)
            Edited()
            }}>
            Save
            </button>
            
            <button className="border cursor-pointer" onClick={() => {
            setIsEdit(false) 
            setCurrentInput("")
            }}>
            Cancle
            </button>
        </div>
        
        </div>
    </>) : (<> 
    
        <div className="flex justify-between items-center gap-3.5">
            <h4 className="text-xl">{name}</h4>
            <div className="flex gap-2">
                <button className="border cursor-pointer" onClick={() => {
                    setIsEdit(true)
                    setCurrentInput(name)
                }}
                >
                    Edit
                </button>

                <button className="border cursor-pointer" onClick={() => {
                    onDeleteList(id)
                }}>
                    Delete
                </button>
            </div>
           
        </div>
        
    </>)}

    </>)
}