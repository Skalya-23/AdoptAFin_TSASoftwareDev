import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Checkout from "./CheckoutComponent";

export default async function CheckoutPage() {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
    redirect("/sign-in");
    }

  return (
    <>
        <Checkout />
    </>
  );
}