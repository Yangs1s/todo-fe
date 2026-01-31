import { addTask } from "../../utils/taskApi";

export default function AddButton({ taskValue, setTaskValue, onAddSuccess }) {
  const handleAdd = async () => {
    try {
      const response = await addTask(taskValue);
      if (response.status === 200) {
        await onAddSuccess();
        setTaskValue("");
      }
      return response;
    } catch (error) {}
  };
  return (
    <button className="button-add" onClick={handleAdd}>
      추가
    </button>
  );
}
