import React from "react";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { SignUpPage } from "./SignUp";
import { NavbarWrapper } from "@/components/navbar-wrapper";

export default async function SignUp() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (data.user) {
    redirect("/dashboard");
  }

  return (
    <>
      <NavbarWrapper />
      <SignUpPage />
    </>
  );
}
