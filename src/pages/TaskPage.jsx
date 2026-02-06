import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";
function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="h-screen w-screen bg-slate-500 p-6">
      <div className="w-[500px] mx-auto space-y-4">
        <div className="flex justify-center relative">
          <button
            className="absolute left-0 top-0 bottom-0"
            onClick={() => navigate(-1)}
          >
            <ChevronLeftIcon></ChevronLeftIcon>
          </button>
        </div>

        <Title>Detalhes de Tarefas</Title>

        <div className="bg-slatel-200 p-4 rounded-md">
          <h2 className="text-xl font-bold text-slate-600">{title}</h2>
          <p className="text-slatel-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
