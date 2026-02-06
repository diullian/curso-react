import { useState } from "react";
import Input from "./Input";
function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="my-4 space-y-4 p-6 bg-slate-200 rounded-md shadow">
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        className="border border-slate-300 outline-state-400 px-4 py-2 rounded-md"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      ></Input>

      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="border border-slate-300 outline-state-400 px-4 py-2 rounded-md"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></Input>

      <button
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
        onClick={() => {
          if (!title || !description) {
            return alert("Preencha descrição e título");
          }
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
