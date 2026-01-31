import { deleteTask } from "../../utils/taskApi";
export default function DeleteButton({ taskId, onSuccess }) {
  const handleDelete = async () => {
    try {
      const response = await deleteTask(taskId);
      if (response.status === 200) {
        // alert("할일이 삭제되었습니다.");
        await onSuccess();
      }
      return response;
    } catch (error) {
      throw new Error(error);
    }
  };
  return (
    <button className="button-delete" onClick={handleDelete}>
      삭제
    </button>
  );
}
