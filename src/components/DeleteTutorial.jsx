import { useState } from "react";
import { deleteTutorial, deleteAllTutorial } from "../service/tutorial";

export default function DeleteTutorial(){

    const [id, setID] = useState("");

    const handleDeleteOne = async () =>{
        if(!id) return alert("Enter ID");

        try{
            await deleteTutorial(id);
            alert("deleted");
            setID("");
        }catch(err){
            console.error(err);
            alert("Delete failed");
        }
    }

    const handleDeleteAll = async () =>{
        try{
            await deleteAllTutorial();
            alert("All data deleted");
        }catch(err){
            console.error(err);
            alert("complete deletion failed");
        }
    }

    return(
        <div className="p-4 rounded mb-4 border">
            <h2 className="font-bold">Delete</h2>
            <button className="btn bg-red-500" onClick={handleDeleteAll}>Delete All</button>

            <input 
            value={id}
            placeholder="Enter ID"
            onChange={(e)=>setID(e.target.value)}
            className="input"
            />
            <button className="btn bg-red-500" onClick={handleDeleteOne}>Delete</button>

        </div>
    )
}