"use client"

import { AddTaskDialog } from "@/components/dashboard/add-task-dialog"
import { TaskFilters } from "@/components/dashboard/task-filters"
import { TaskList } from "@/components/dashboard/task-list"
import { UserNav } from "@/components/dashboard/user-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createClient } from "@/lib/supabase/client"
import type { Tables } from "@/lib/supabase/types"
import { Plus, Search } from "lucide-react"
import type { User } from "@supabase/supabase-js"
import { useEffect, useState } from "react"

type Task = Tables<"tasks">
type Profile = Tables<"profiles">

interface TaskDashboardProps {
  user: User
  profile: Profile | null
}

export function TaskDashboard({ user, profile }: TaskDashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedPriority, setSelectedPriority] = useState<string>("all")
  const [showCompleted, setShowCompleted] = useState(true)
  const [loading, setLoading] = useState(true)
  const [addTaskOpen, setAddTaskOpen] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    fetchTasks()

    const channel = supabase
      .channel("tasks-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tasks",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchTasks()
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user.id])

  useEffect(() => {
    filterTasks()
  }, [tasks, searchQuery, selectedCategory, selectedPriority, showCompleted])

  const fetchTasks = async () => {
    setLoading(true)
    const { data } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (data) {
      setTasks(data)
    }
    setLoading(false)
  }

  const filterTasks = () => {
    let filtered = [...tasks]

    if (!showCompleted) {
      filtered = filtered.filter((task) => !task.is_completed)
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((task) => task.category === selectedCategory)
    }

    if (selectedPriority !== "all") {
      filtered = filtered.filter((task) => task.priority === selectedPriority)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    setFilteredTasks(filtered)
  }

  const categories = Array.from(new Set(tasks.map((task) => task.category || "General")))

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-semibold">TaskNest</h1>
            <div className="relative hidden w-80 md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tasks..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={() => setAddTaskOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Task
            </Button>
            <UserNav user={user} profile={profile} />
          </div>
        </div>
      </header>

      <div className="container flex-1 py-8">
        <div className="mb-6 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search tasks..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <TaskFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedPriority={selectedPriority}
          onPriorityChange={setSelectedPriority}
          showCompleted={showCompleted}
          onShowCompletedChange={setShowCompleted}
        />

        <div className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-lg text-muted-foreground">No tasks found</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {tasks.length === 0 ? "Create your first task to get started" : "Try adjusting your filters"}
              </p>
            </div>
          ) : (
            <TaskList tasks={filteredTasks} onTaskUpdate={fetchTasks} />
          )}
        </div>
      </div>

      <AddTaskDialog
        open={addTaskOpen}
        onOpenChange={setAddTaskOpen}
        onTaskAdded={fetchTasks}
        categories={categories}
      />
    </div>
  )
}
