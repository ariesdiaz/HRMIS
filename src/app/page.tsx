
import { redirect } from "next/navigation";

export default function Home() {
  // Application entry point redirects to the central dashboard
  redirect("/dashboard");
}
