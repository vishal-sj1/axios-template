import { useState } from "react";
import {
  getAllTutorials,
  getTutorialById,
  findByTitle,
} from "../service/tutorial";

export default function GetTutorials() {
  const [data, setData] = useState([]);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGetAll = async () => {
    setLoading(true);
    try {
      const res = await getAllTutorials();
      setData(res.data);
    } catch (err) {
      console.error(err);
      alert("Error While Fetching Data");
    }
    setLoading(false);
  };

  const handleGetById = async () => {
    if (!id) return alert("Enter Id");
    try {
      const res = await getTutorialById(id);
      setData([res.data]);
    } catch (err) {
      console.error(err);
      alert("Not Found");
    }
  };

  const handleFind = async () => {
    try{
      const res = await findByTitle(title);
      setData(res.data);
    }catch(err){
      console.error(err);
    }
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h2 className="font-bold mb-2">GET</h2>

      <button onClick={handleGetAll} className="btn">
        Get All
      </button>

      {loading && <p>Loading...</p>}

      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Id"
        className="input"
      />
      <button onClick={handleGetById} className="btn">
        Get by Id
      </button>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="input"
      />
      <button onClick={handleFind} className="btn">
        find by keyword
      </button>

      <pre className="bg-gray-200 p-2 mt-2">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
