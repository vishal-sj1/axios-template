import "./App.css";
import GetTutorial from "./components/GetTutorial";
import CreateTutorial from "./components/CreateTutorial";
import UpdateTutorial from "./components/UpdateTutorial";
import DeleteTutorial from "./components/DeleteTutorial";

function App() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-xl font-bold mb-4">React Axios Practice</h1>

      <CreateTutorial />
      <GetTutorial />
      <UpdateTutorial />
      <DeleteTutorial />
    </div>
  );
}

export default App;
