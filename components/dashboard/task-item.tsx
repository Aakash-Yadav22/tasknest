"use client"

import { EditTaskDialog } from "@/components/dashboard/edit-task-dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { createClient } from "@/lib/supabase/client"
import type { Tables } from "@/lib/supabase/types"
import { format } from "date-fns"
import { Calendar, MoreVertical, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface TaskItemProps {
  task: Tables<"tasks">
  onTaskUpdate: () => void
}

export function TaskItem({ task, onTaskUpdate }: TaskItemProps) {
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleToggleComplete = async () => {
    setLoading(true)
    await supabase.from("tasks").update({ is_completed: !task.is_completed }).eq("id", task.id)
    setLoading(false)
    onTaskUpdate()
  }

  const handleDelete = async () => {
    setLoading(true)
    await supabase.from("tasks").delete().eq("id", task.id)
    setLoading(false)
    onTaskUpdate()
    setDeleteOpen(false)
  }

  const priorityColors = {
    Low: "text-blue-600 dark:text-blue-400",
    Medium: "text-yellow-600 dark:text-yellow-400",
    High: "text-red-600 dark:text-red-400",
  }

  return (
    <>
      <Card className="p-4 transition-colors hover:bg-muted/50">
        <div className="flex items-start gap-4">
          <Checkbox
            checked={task.is_completed}
            onCheckedChange={handleToggleComplete}
            disabled={loading}
            className="mt-1"
          />
          <div className="flex-1 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <h3
                className={`text-balance font-medium ${
                  task.is_completed ? "text-muted-foreground line-through" : "text-foreground"
                }`}
              >
                {task.title}
              </h3>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setEditOpen(true)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDeleteOpen(true)} className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {task.description && <p className="text-pretty text-sm text-muted-foreground">{task.description}</p>}
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-md bg-muted px-2 py-1">{task.category}</span>
              <span className={`font-medium ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
                {task.priority}
              </span>
              {task.due_date && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {format(new Date(task.due_date), "MMM d, yyyy")}
                </span>
              )}
            </div>
          </div>
        </div>
      </Card>

      <EditTaskDialog task={task} open={editOpen} onOpenChange={setEditOpen} onTaskUpdated={onTaskUpdate} />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this task? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={loading}>
              {loading ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
