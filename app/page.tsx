import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function DashboardRedirect() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  // Smart Redirection based on Role
  if (session.user.role === "admin") {
    redirect("/dashboard/executive")
  } else {
    // Default for 'user' and any other roles
    redirect("/dashboard/my-work")
  }
}
