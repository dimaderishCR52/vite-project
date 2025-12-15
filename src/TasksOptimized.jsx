import React, { useState, useMemo, useCallback } from "react";

const TasksOptimized = () => {
    const [tasks, setTasks] = useState([]); // список задач
    const [inputValue, setInputValue] = useState("");

    const addTask = useCallback(() => {
        const text = inputValue.trim();
        if (!text) return;

        const newTask = {
            id: Date.now(),
            title: text,
            completed: false,
        };

        setTasks((prev) => [...prev, newTask]);
        setInputValue("");
    }, [inputValue]);

    const toggleTask = useCallback((id) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    }, []);


    const { completedTasks, uncompletedTasks } = useMemo(() => {
        const completed = tasks.filter((t) => t.completed);
        const uncompleted = tasks.filter((t) => !t.completed);
        return { completedTasks: completed, uncompletedTasks: uncompleted };
    }, [tasks]);

    return (
        <div style={{ maxWidth: 800, margin: "20px auto", padding: 16 }}>
            <div
                style={{
                    display: "flex",
                    gap: 8,
                    justifyContent: "center",
                    marginBottom: 20,
                }}
            >
                <input
                    type="text"
                    placeholder="Введите задачу..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") addTask();
                    }}
                    style={{ padding: "8px 10px", minWidth: 300 }}
                />
                <button onClick={addTask} disabled={!inputValue.trim()}>
                    Добавить
                </button>
            </div>

            <div
                style={{
                    display: "flex",
                    gap: 40,
                    justifyContent: "center",
                    alignItems: "flex-start",
                }}
            >
                <div style={{ width: "45%" }}>
                    <h3>Незавершённые ({uncompletedTasks.length})</h3>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {uncompletedTasks.map((task) => (
                            <li
                                key={task.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    padding: 8,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />
                                <span style={{ flex: 1 }}>{task.title}</span>
                            </li>
                        ))}
                        {uncompletedTasks.length === 0 && (
                            <li style={{ color: "#666" }}>Нет незавершённых задач</li>
                        )}
                    </ul>
                </div>

                <div style={{ width: "45%" }}>
                    <h3>Завершённые ({completedTasks.length})</h3>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {completedTasks.map((task) => (
                            <li
                                key={task.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    padding: 8,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />
                                <span>
                                    {task.title}
                                </span>
                            </li>
                        ))}
                        {completedTasks.length === 0 && (
                            <li style={{ color: "#666" }}>Нет завершённых задач</li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TasksOptimized;
