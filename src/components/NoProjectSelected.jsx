import Button from "./Button.jsx";
import img from "../assets/no-projects.png";

export default function NoProjectSelected({ onStartAddProject }) {
  return (
    <div className="mt-24 text-center w-2/3">
      <img src={img} className="w-16 h-16 object-contain mx-auto"></img>
      <h2 className="text-xl font-bold text-stone-500 my-4">
        No Project Selected
      </h2>
      <p className="text-stone-400 mb-4">
        Select project or get started with a new
      </p>
      <p className="mt-8">
        <Button onClick={onStartAddProject} text={"Add New Project"} />
      </p>
    </div>
  );
}
