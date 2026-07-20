"use client";
import React from "react";
import { useState, useRef } from "react";
export default function Page() {
  const [tasks, setTasks] = useState<
    {
      id: string;
      name: string;
      data?: {
        status: boolean;
        code: string;
        description: string;
        name: string;
      };
    }[]
  >([
    {
      id: "1fdsf",
      name: "Task 1",
      data: {
        name: "task 1",
        code: "task_1",
        description: "des task 1",
        status: false,
      },
    },
    {
      id: "2fds",
      name: "Task 2",
      data: {
        name: "task 2",
        code: "task_2",
        description: "des task 2",
        status: false,
      },
    },
    {
      id: "3fds",
      name: "Task 3",
      data: {
        name: "task 3",
        code: "task_3",
        description: "des task 3",
        status: false,
      },
    },
    {
      id: "4dsa",
      name: "Task 4",
      data: {
        name: "task 4",
        code: "task_4",
        description: "des task 4",
        status: true,
      },
    },
  ]);

  const [editingID, setEditingID] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>("");
  const [inputAddValue, setInputAddValue] = useState<string>("");

  {
    const createID = () => {
      return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    };

    const handleSave = () => {
      setTasks([...tasks, { id: createID(), name: inputAddValue }]);
    };

    const handleEdit = ({ id, task }: { id: string; task: string }) => {
      setEditingID(id);
      setEditValue(task);
      console.log("🚀 ~ handleEdit ~ task:", task);
    };

    const handleSaveEdit = (id: string) => {
      if (id === editingID) {
        console.log("🚀 ~ handleSaveEdit ~ editValue:", editValue);
        const newTask = tasks.map((task) =>
          task.id === id ? { ...task, name: editValue } : task,
        );
        setTasks(newTask);
      }
      setEditingID(null);
      setEditValue("");
    };

    const handleDelete = (id: string) => {
      const newTask = tasks.filter((task) => task.id !== id);
      setTasks(newTask);
    };

    const handleChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputAddValue(e.target.value);
    };

    const handleComplete = (id: string) => {
      const newTask = tasks.map((task) => {
        // return task.id === id ? { ...task, data: {...task.data, status: true} } : task;
        if (task.id === id) {
          return {
            id: task.id,
            name: task.name,
            data: task?.data
              ? {
                  name: task.data?.name,
                  code: task.data?.code,
                  description: task.data?.description,
                  status: true,
                }
              : undefined,
          };
        }
        return task;
      });

      return setTasks(newTask);
    };

    const handleDuplicate = (id: string) => {
      const taskToDuplicate = tasks.find((task) => task.id === id);
      if (taskToDuplicate) {
        const duplicatedTask = {
          ...taskToDuplicate,
          id: createID(), // Tạo ID mới cho task nhân bản
        };
        setTasks([...tasks, duplicatedTask]);
        setEditingID(duplicatedTask.id); // Chuyển sang chế độ chỉnh sửa cho task nhân bản
      }
    };

    return (
      <div className="flex flex-row gap-4">
        <div>
          <h1>To do list</h1>
          <></>
          <div className="flex">
            <input
              value={inputAddValue}
              onChange={handleChangeValue}
              placeholder="Enter a new task..."
            />
            <button
              type="button"
              className="bg-blue-500 text-white px-4 py-2 rounded ml-1"
              onClick={handleSave}
            >
              Save
            </button>
          </div>
          {tasks
            .filter((task) => task.data?.status === false)
            .map((task) => {
              return (
                <div key={task.id} className="flex items-center mb-2">
                  {editingID === task.id ? (
                    <div className="flex">
                      <input
                        value={editValue} // Liên kết với state
                        onChange={(e) => setEditValue(e.target.value)} // Cập nhật state khi gõ
                        className="border border-gray-300 rounded px-2 py-1"
                        placeholder="Edit task..."
                      />
                      <button
                        className="bg-green-500 text-white px-4 py-2 rounded ml-1"
                        onClick={() => handleSaveEdit(task.id)}
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="mr-2">{task.name}</div>
                      <div className="mr-2">{task.data?.name}</div>
                      <button
                        className="bg-yellow-500 text-white px-4 py-2 rounded ml-1"
                        onClick={() =>
                          handleEdit({ id: task.id, task: task.name })
                        } // Truyền thêm task hiện tại vào
                      >
                        Edit
                      </button>
                    </>
                  )}

                  <button
                    className="bg-red-500 text-white px-4 py-2 rounded ml-1"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="bg-green-500 text-white px-4 py-2 rounded ml-1"
                    onClick={() => handleComplete(task.id)}
                  >
                    Complete
                  </button>
                  <button
                    className="bg-purple-500 text-white px-4 py-2 rounded ml-1"
                    onClick={() => handleDuplicate(task.id)}
                  >
                    Duplicate
                  </button>
                </div>
              );
            })}
        </div>
        <div>
          <h1>List complete</h1>
          {tasks
            .filter((task) => task.data?.status === true)
            .map((task) => {
              return (
                <div key={task.id} className="flex items-center mb-2">
                  <div className="mr-2">{task.name}</div>
                </div>
              );
            })}
        </div>
      </div>
    );
  }
}
