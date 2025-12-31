import { useSelector, useDispatch } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, marksAsDone } from "../features/todo/todoSlice";

export default function Todo() {

  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  return (
    <>
      <AddForm />
      <h2>Todos List App</h2>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}
              style={{
                textDecoration: todo.isDone ? "line-through" : "none",
                opacity: todo.isDone ? 0.6 : 1
              }}
          >
            <input
              type="checkbox"
              checked={todo.isDone}
              onChange={() => dispatch(marksAsDone(todo.id))}
            />

            {todo.task}

            <button onClick={() => dispatch(deleteTodo(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
