import { updateTask } from "../../utils/taskApi";
import { useState } from "react";
export default function UpdateToggleButton({ taskId, isCompleted, onSuccess }) {
  const [isCompletedState, setIsCompletedState] = useState(isCompleted);

  const handleUpdateToggle = async () => {
    try {
      const newIsCompleted = !isCompletedState;
      setIsCompletedState(newIsCompleted);
      const response = await updateTask(taskId, isCompletedState);
      if (response.status === 200) {
        await onSuccess();
      }
      return response;
    } catch (error) {
      throw new Error(error);
    }
  };
  return (
    <button className="button-update-toggle" onClick={handleUpdateToggle}>
      {isCompletedState ? "끝남" : "끝나지 않음"}
    </button>
  );
}
