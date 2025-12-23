"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface TaskFiltersProps {
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedPriority: string
  onPriorityChange: (priority: string) => void
  showCompleted: boolean
  onShowCompletedChange: (show: boolean) => void
}

export function TaskFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedPriority,
  onPriorityChange,
  showCompleted,
  onShowCompletedChange,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <Label htmlFor="category-filter" className="text-sm font-medium">
          Category:
        </Label>
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger id="category-filter" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label htmlFor="priority-filter" className="text-sm font-medium">
          Priority:
        </Label>
        <Select value={selectedPriority} onValueChange={onPriorityChange}>
          <SelectTrigger id="priority-filter" className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="Low">Low</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="High">High</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Switch id="show-completed" checked={showCompleted} onCheckedChange={onShowCompletedChange} />
        <Label htmlFor="show-completed" className="text-sm font-medium">
          Show Completed
        </Label>
      </div>

      {(selectedCategory !== "all" || selectedPriority !== "all" || !showCompleted) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            onCategoryChange("all")
            onPriorityChange("all")
            onShowCompletedChange(true)
          }}
        >
          Clear Filters
        </Button>
      )}
    </div>
  )
}
