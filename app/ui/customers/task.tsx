import React from "react";
import { Button } from "./button";
import { useState, useEffect } from "react";

export interface TaskItem {
  id: string;
  name: string;
  data?: {
    status: boolean;
    code: string;
    description: string;
    name: string;
  };
}

interface TaskProps {
  tasks: TaskItem[];
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>;
  task: TaskItem;
  handleComplete: (id: string) => void;
  handleDuplicate: (id: string) => void;
}

export default function Task({
  tasks,
  setTasks,
  task,
  handleDuplicate,
}: TaskProps) {
  const [isEddit, setIsEddit] = useState(false);
  const [editValue, setEditValue] = useState("");
  const handleSaveEdit = () => {
    const newTask = tasks.map((taskItem) => {
      if (taskItem.id === task.id) {
        return {
          id: taskItem.id,
          name: editValue,
          data: {
            name: editValue,
            code: taskItem.data?.code || "",
            description: taskItem.data?.description || "",
            status: taskItem.data?.status || false,
          },
        };
      }
      return taskItem;
    });
    console.log("🚀 ~ handleSaveEdit ~ newTask:", newTask);
    setTasks(newTask);
    setIsEddit(false);
  };

  const handleDelete = (id: string) => {
    const newTask = tasks.filter((task) => task.id !== id);
    setTasks(newTask);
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

  const handleCancel = () => {
    setIsEddit(false);
  };

  //   useEffect(() => {
  //     if (isEddit) {
  //       setEditValue(task.name);
  //     }
  //   }, [isEddit]);

  if (isEddit) {
    return (
      <div className="flex w-full">
        <input
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          className="border border-gray-400 rounded-md px-3 py-2 flex-1"
          placeholder="Edit task..."
        />
        <Button
          className="ml-2 bg-green-500 hover:bg-green-600"
          onClick={handleSaveEdit}
        >
          Save
        </Button>
        <Button
          className="ml-2 bg-green-500 hover:bg-green-600"
          onClick={handleCancel}
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 border p-2 rounded">
      <div className="mr-2">{task.name}</div>
      <div className="mr-2">{task.data?.name}</div>
      <Button
        className="bg-yellow-500 text-white px-4 py-2 rounded ml-1"
        onClick={() => {
          setIsEddit(true);
          setEditValue(task.name);
        }}
      >
        Edit
      </Button>
      <Button
        className="bg-red-500 text-white px-4 py-2 rounded ml-1"
        onClick={() => handleDelete(task.id)}
      >
        Delete
      </Button>

      <Button
        className="bg-green-500 text-white px-4 py-2 rounded ml-1"
        onClick={() => handleComplete(task.id)}
      >
        Complete
      </Button>
      <Button
        className="bg-purple-500 text-white px-4 py-2 rounded ml-1"
        onClick={() => handleDuplicate(task.id)}
      >
        Duplicate
      </Button>
    </div>
  );
}
