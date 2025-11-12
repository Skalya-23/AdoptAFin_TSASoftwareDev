
import React from "react";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { SignInPage } from "./SignIn";
import { NavbarWrapper } from "@/components/navbar-wrapper";

export default async function AuthPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (data.user) {
    redirect("/dashboard");
  }

  return (
    <>
      <NavbarWrapper />
      <SignInPage />
    </>
  );
}
