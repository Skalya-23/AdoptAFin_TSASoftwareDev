import { Aquarium } from "@/components/Aquarium";
import Sidebar from "@/components/dashboard-navbar";
import { getCurrentUserEmail, getUserAdoptedFish } from "@/DB-Access/userData";

export default async function Page() {
    const userEmail = await getCurrentUserEmail();
    if (!userEmail) {
        return Response.redirect("/login");
    }

    const usersAdoptedFish = await getUserAdoptedFish(userEmail);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
          <div className="min-h-screen bg-slate-900 text-white">
            <Aquarium fish={usersAdoptedFish} />
          </div>
      </div>
    </div>
  );
};

