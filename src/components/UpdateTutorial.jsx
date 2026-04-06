import { useState } from "react";
import { updateTutorial } from "../service/tutorial";

export default function UpdateTutorial() {
  const [id, setID] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(false);

  const handleUpdate = async () => {
    if (!id) return alert("Enter Id");
    try {
      const res = await updateTutorial(id, {
        title,
        description,
        published,
      });

      console.log(res.data);
      alert("Updated");

      setID("");
      setTitle("");
      setDescription("");
      setPublished(false);
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h2 className="font-bold">PUT</h2>

      <input
        value={id}
        placeholder="Id"
        onChange={(e) => setID(e.target.value)}
        className="input"
      />
      <input
        value={title}
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        className="input"
      />
      <input
        value={description}
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
        className="input"
      />

      <label>
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        Publish
      </label>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
