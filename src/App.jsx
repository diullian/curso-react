import { useEffect, useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import Test from "./components/Test";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [
      {
        id: 1,
        title: "Estudar Programação",
        description: "Lorem ipsum dolor",
        isCompleted: false,
      },
      {
        id: 2,
        title: "Estudar Inglês",
        description: "Lorem ipsum dolor",
        isCompleted: false,
      },
      {
        id: 3,
        title: "Estudar React",
        description: "Lorem ipsum dolor",
        isCompleted: false,
      },
    ],
  );

  useEffect(() => {
    const fetchTasks = async () => {
      //CHAMAR API
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        },
      );
      //PEGAR OS DADOS QUE ELE RETORNA
      const data = await response.json();
      console.log(data);
      //PERSISTIR ESTES DADOS NO STAT
      fetchTasks(data);
    };

    fetchTasks();
  }, []);

  useEffect(
    function () {
      console.log("FOI ALTERADO");

      localStorage.setItem("tasks", JSON.stringify(tasks));
    },
    [tasks],
  );

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      console.log("ID TASK" + task.id + " // comps: " + taskId);
      if (task.id == taskId) {
        //return (task.isCompleted = !task.isCompleted);
        return { ...task, isCompleted: !task.isCompleted };
      }

      return task;
    });

    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title: title,
      description: description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  function onTaskDelete(taskId) {
    console.log("DELETEI " + taskId);

    const idx = tasks.findIndex((x) => x.id == taskId);
    const listDelete = [...tasks];
    listDelete.splice(idx, 1);

    //const reduceTasks = tasks.map((task) => {
    //  if (task.id == taskId) {
    //    reduceTasks.splice(task[0], 1);
    //  }
    //});
    setTasks(listDelete);
    // const newTasks = tasks.map((task) => {
    //   if (task.id == taskId) {
    //     return tasks.splice(task, 1);
    //   }
    // });
    //return setTasks(newTasks);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4 mx-auto">
        <h1 className="text-white text-3xl font-bold text-center">
          Gerenciador de Tarefas
        </h1>
        <Test />
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />

        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onTaskDelete={onTaskDelete}
        />
      </div>
    </div>
  );
}

export default App;
