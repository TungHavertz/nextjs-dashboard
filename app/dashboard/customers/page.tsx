"use client";
import { Button } from "@/app/ui/customers/button";
import Task, { TaskItem } from "@/app/ui/customers/task";
import React from "react";
import { useState, useRef } from "react";

export default function Page() {
  const [tasks, setTasks] = useState<TaskItem[]>([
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
  console.log("🚀 ~ Page ~ tasks:", tasks);

  const [editValue, setEditValue] = useState("");
  const [inputAddValue, setInputAddValue] = useState<string>("");
  const [listEdittingID, setListEdittingID] = useState<string[]>([]);

  {
    const createID = () => {
      return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    };

    const handleSave = () => {
      setTasks([
        ...tasks,
        {
          id: createID(),
          name: inputAddValue,
          data: {
            name: inputAddValue,
            code: "",
            description: "",
            status: false,
          },
        },
      ]);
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
          id: createID(),
        };
        setTasks([...tasks, duplicatedTask]);
        setEditValue(duplicatedTask.name);
      }
    };

    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-6">To do list</h1>

        <div className="flex justify-center mb-10">
          <input
            value={inputAddValue}
            onChange={handleChangeValue}
            placeholder="Enter a new task..."
            className="border border-gray-400 rounded-md px-4 py-2 w-64 md:w-80 focus:outline-none focus:border-blue-500"
          />
          <Button
            type="button"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md ml-2 transition-colors"
            onClick={handleSave}
          >
            Add
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-10 items-start justify-center">
          <div className="w-full md:w-auto min-w-[50%]">
            {tasks
              .filter((task) => task.data?.status === false)
              .map((task) => {
                return (
                  <div key={task.id} className="flex items-center mb-3">
                    <Task
                      tasks={tasks}
                      setTasks={setTasks}
                      task={task}
                      handleComplete={handleComplete}
                      handleDuplicate={handleDuplicate}
                    />
                  </div>
                );
              })}
          </div>

          <div className="w-full md:w-1/3">
            <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">
              List complete
            </h2>
            {tasks
              .filter((task) => task.data?.status === true)
              .map((task) => {
                return (
                  <div
                    key={task.id}
                    className="flex items-center mb-2 p-3 bg-gray-50 rounded-md border border-gray-100"
                  >
                    <div className="mr-2 text-gray-600 line-through">
                      {task.data?.name}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    );
  }
}
