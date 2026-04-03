"use client";

import { FormEvent, useMemo, useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, text: "Vercel 배포 확인하기", done: false },
  { id: 2, text: "GitHub 푸시 확인하기", done: true }
];

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [value, setValue] = useState("");

  const summary = useMemo(() => {
    const doneCount = todos.filter((todo) => todo.done).length;
    return `${doneCount} / ${todos.length} 완료`;
  }, [todos]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = value.trim();
    if (!text) {
      return;
    }

    setTodos((current) => [
      { id: Date.now(), text, done: false },
      ...current
    ]);
    setValue("");
  };

  const toggleTodo = (id: number) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Deploy Smoke Test</p>
        <h1>Tiny Todo</h1>
        <p className="description">
          아주 작은 Next.js 앱으로 배포 파이프라인이 정상 동작하는지 확인합니다.
        </p>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            aria-label="할 일 입력"
            className="todo-input"
            onChange={(event) => setValue(event.target.value)}
            placeholder="새 할 일을 입력하세요"
            value={value}
          />
          <button className="todo-button" type="submit">
            추가
          </button>
        </form>

        <div className="summary">{summary}</div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li className="todo-item" key={todo.id}>
              <label>
                <input
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  type="checkbox"
                />
                <span className={todo.done ? "done" : ""}>{todo.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
