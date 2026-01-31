export default function Input({ taskValue, setTaskValue }) {
  const handleChange = (e) => {
    setTaskValue(e.target.value);
  };
  return (
    <input
      type="text"
      placeholder="할일을 입력하세요"
      className="input-box"
      value={taskValue}
      onChange={handleChange}
    />
  );
}
