import { ViewMyFish } from "./my-fish";
import Sidebar from "@/components/dashboard-navbar";
import { getCurrentUserEmail, getUserAdoptedFish } from "@/DB-Access/userData";
// import { createClient } from "@/utils/supabase/client";
// import { importFish } from "../actions";

export default async function AdoptPage() {
    const userEmail = await getCurrentUserEmail();
    if (!userEmail) {
        return Response.redirect("/login");
    }

    const usersAdoptedFish = await getUserAdoptedFish(userEmail);


  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
        <ViewMyFish 
          fishList={usersAdoptedFish}
          userEmail={userEmail}
        />
      </div>
    </div>
  );
}
