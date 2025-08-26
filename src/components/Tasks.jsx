import NewTask from "./NewTask.jsx";

export default function Tasks({ onAdd, onDelete, tasksList }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
      <NewTask onA={onAdd} />
      {tasksList.length === 0 ? (
        <p className="text-stone-800 mb-4">
          This project doesn't have any tasks
        </p>
      ) : (
        <p className="text-stone-800 mb-4">Your tasks</p>
      )}
      <ul className="p-4 mt-8 rounded-md bg-stone-100 ">
        {tasksList.map((task) => {
          return (
            <li
              key={task.id}
              className="flex justify-between my-4 bg-stone-200 p-2"
            >
              <p>{task.text}</p>
              <button
                onClick={() => onDelete(task.id)}
                className="text-stone-700 hover:text-red-500"
              >
                delete
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
