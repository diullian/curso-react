import {
  ArrowLeftCircle,
  ChevronRightIcon,
  DeleteIcon,
  MoveLeftIcon,
  Trash2Icon,
  TrashIcon,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Button from "./Button";
function Tasks(props) {
  const navigate = useNavigate();

  function onSeeDetails(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?title=${query.toString()}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => props.onTaskClick(task.id)}
            className={`bg-slate-400 w-full text-left text-white p-2 rounded-md ${task.isCompleted && "line-through"} `}
          >
            {" "}
            {task.title}
          </button>

          <Button
            onClick={() => {
              onSeeDetails(task);
            }}
          >
            <ChevronRightIcon></ChevronRightIcon>
          </Button>

          <Button
            onClick={() => {
              props.onTaskDelete(task.id);
            }}
          >
            <TrashIcon></TrashIcon>
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
