import React from "react";
import { Col, Row } from "react-bootstrap";
import DeleteButton from "./features/DeleteButton";
import UpdateToggleButton from "./features/UpdateToggleButton";
const TodoItem = ({ task, onSuccess }) => {
  return (
    <Row>
      <Col xs={12}>
        <div className={`todo-item`}>
          <div className="todo-content">{task.task}</div>

          <div>
            <DeleteButton taskId={task._id} onSuccess={onSuccess} />
            <UpdateToggleButton
              taskId={task._id}
              isCompleted={task.isCompleted}
              onSuccess={onSuccess}
            />
          </div>
        </div>
      </Col>
    </Row>
  );
};

export default TodoItem;
