import { auth } from "@/auth";
import { routes } from "@/shared/routes";
import { redirect } from "next/navigation";
import React from "react";

export default async function LoggedOutLayout ({
  children
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!!session?.user?.id) {
    redirect(routes.profile)
  }

  return children
}