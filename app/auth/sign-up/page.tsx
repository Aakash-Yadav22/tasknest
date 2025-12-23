import { SignUpForm } from "@/components/auth/sign-up-form"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function SignUpPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">TaskNest</h1>
          <p className="mt-2 text-sm text-muted-foreground">Create an account to get started</p>
        </div>
        <SignUpForm />
      </div>
    </div>
  )
}
