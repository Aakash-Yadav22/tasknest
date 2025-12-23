import { TaskDashboard } from "@/components/dashboard/task-dashboard"
import { createClient } from "@/lib/supabase/server"
// import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()


  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user?.id)
    .single()

  return <TaskDashboard user={user} profile={profile} />
}
