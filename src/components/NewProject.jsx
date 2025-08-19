import { useRef } from "react";
import Input from "./Input.jsx";
import Modal from "./Modal.jsx";

export default function NewProject({ onAdd, onCancel }) {
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  const modal = useRef();

  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredDueDate.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    });
  }

  return (
    <>
      <Modal ref={modal}>
        <h2 className="mb-2 text-center font-bold uppercase md:text-xl rounded-r-xl text-stone-900">
          Invalid Input
        </h2>
        <p className="mb-1 text-center text-sm font-bold uppercase text-red-700">
          Please fill in all required fields.
        </p>
        <p className="mb-3 text-center text-sm font-bold uppercase text-red-700">
          Make sure you provide a valid value
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              onClick={onCancel}
              className="text-stone-800 hover:text-stone-950"
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="bg-stone-800 text-stone-50 hover:bg-stone-950 px-6 py-2 rounded-md"
            >
              Save
            </button>
          </li>
        </menu>

        <div>
          <Input ref={title} type="text" label={"Title"} textarea={false} />
          <Input ref={description} label={"Description"} textarea={true} />
          <Input
            ref={dueDate}
            type="date"
            label={"Due Date"}
            textarea={false}
          />
        </div>
      </div>
    </>
  );
}
