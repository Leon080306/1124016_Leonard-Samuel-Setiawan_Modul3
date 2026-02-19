import { useState } from "react";
import './ToDo.css';

export function ToDo() {
    const [todos, setTodos] = useState<string[]>([]);
    const [value, setValue] = useState('');

    const addTodo = () => {
        if (value === "") return;
        setTodos([...todos, value]);
        setValue("");
    }

    const deleteTask = (deleteTaskIndex: number) => {
        setTodos(todos.filter(function (_, i) {
                if(i !== deleteTaskIndex) {
                    return true;
                }
            })
        );
    }

    return <div>
        <h1>Todo Page</h1>
~
        <input type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>

        <ul>{todos.map((todo, index) => <li key={index}>{todo}
            <button onClick={() => deleteTask(index)}>Delete</button>
        </li>)}</ul>
        <br />
    </div>
}