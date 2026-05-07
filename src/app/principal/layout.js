import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import DashboardLayout from "@/components/layout/DashboardLayout";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export default async function PrincipalLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login");

  try {
    const { payload } = await jwtVerify(token, secret);
    if (payload.role !== "principal") redirect("/teacher/dashboard");
  } catch {
    redirect("/login");
  }

  return <DashboardLayout role="principal">{children}</DashboardLayout>;
}
