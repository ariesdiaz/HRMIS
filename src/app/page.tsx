
import { redirect } from "next/navigation";

export default function Home() {
  // Normally we would check authentication here
  // For the purpose of this prototype, we redirect to the dashboard
  redirect("/dashboard");
}
