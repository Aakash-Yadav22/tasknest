"use client"

import { TaskItem } from "@/components/dashboard/task-item"
import type { Tables } from "@/lib/supabase/types"

interface TaskListProps {
  tasks: Tables<"tasks">[]
  onTaskUpdate: () => void
}

export function TaskList({ tasks, onTaskUpdate }: TaskListProps) {
  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskUpdate={onTaskUpdate} />
      ))}
    </div>
  )
}
