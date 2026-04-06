import { useState } from "react";
import { createTutorial, getAllTutorials } from "../service/tutorial";

export default function CreateTutorial() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handlleCreate = async () => {
    if (!title || !description) {
      alert("Please fill all the fields");
      return;
    }
    try {

      const res = await createTutorial({
        title,
        description,
        published: false,
      });

      console.log(res.data);
      alert("Tutorial Create");

      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
      alert("Error While Creating Tutorial");
    }
  };

  return (
    <div className="p-4 rounded mb-4 border">
      <h2 className="font-bold">POST</h2>

      <input
        value={title}
        type="text"
        placeholder="Enter Title"
        onChange={(e) => setTitle(e.target.value)}
        className="input"
      />
      <input
        value={description}
        type="text"
        placeholder="Enter Description"
        onChange={(e) => setDescription(e.target.value)}
        className="input"
      />
      <button className="btn" onClick={handlleCreate}>
        Insert
      </button>
    </div>
  );
}
