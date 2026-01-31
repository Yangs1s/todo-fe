import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import TodoBoard from "./components/TodoBoard";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import { useState, useEffect } from "react";
import TodoItem from "./components/TodoItem";
import { getTasks } from "./utils/taskApi";
import AddButton from "./components/features/AddButton";
import Input from "./components/Input";

function App() {
  const [taskValue, setTaskValue] = useState();
  const [tasks, setTasks] = useState([]);

  const getData = async () => {
    const response = await getTasks();
    setTasks(response.data.tasks || []);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <Container>
      <Row className="add-item-row">
        <Col xs={12} sm={10}>
          <Input taskValue={taskValue} setTaskValue={setTaskValue} />
        </Col>
        <Col xs={12} sm={2}>
          <AddButton
            taskValue={taskValue}
            onAddSuccess={getData}
            setTaskValue={setTaskValue}
          />
        </Col>
      </Row>
      {tasks.length > 0 &&
        tasks.map((task) => (
          <TodoItem key={task._id} task={task} onSuccess={getData} />
        ))}
      <TodoBoard />
    </Container>
  );
}

export default App;
