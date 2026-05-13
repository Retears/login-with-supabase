
import { redirect } from "next/navigation";
import PanelControl from "@/components/dashboard_component/PanelControl"

export default function Home() {
  redirect("/auth/login/")

}
