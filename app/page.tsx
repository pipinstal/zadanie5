import { getTasks } from "@/db/queries";
import { addTask, removeTask } from "./actions";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="p-10 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold mb-4">
        Список задач
      </h1>

      <form action={addTask} className="flex gap-2 mb-6">
        <input
          name="title"
          placeholder="Новая задача"
          className="border p-2 flex-1"
        />

        <button className="bg-blue-500 text-white px-4 py-2">
          Добавить
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between border p-2"
          >
            {task.title}

            <form
              action={async () => {
                "use server";
                await removeTask(task.id);
              }}
            >
              <button className="text-red-500">
                Удалить
              </button>
            </form>

          </li>
        ))}
      </ul>

    </div>
  );
}