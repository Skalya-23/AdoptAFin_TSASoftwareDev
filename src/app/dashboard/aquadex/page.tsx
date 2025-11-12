import { Aquadex } from "@/components/pages/Aquadex";
import Sidebar from "@/components/dashboard-navbar";
import { getCurrentUserEmail, getUserAdoptedFish } from "@/DB-Access/userData";
import { fishData } from "@/lib/fishData";
import { importAllFish } from "@/app/dashboard/actions";

async function AquadexPage() {
  let userEmail: string | undefined;
  let usersAdoptedFish: any[] = [];
  let allFishData = fishData;

  try {
    userEmail = await getCurrentUserEmail();

    if (!userEmail) {
      return Response.redirect("/sign-in");
    }

    const fishResponse = await importAllFish();
    if (fishResponse.data) {
      allFishData = fishResponse.data;
    }
    
    if (userEmail) {
      usersAdoptedFish = await getUserAdoptedFish(userEmail);
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
        <Aquadex 
          allFishData={allFishData}
          userAdoptedFish={usersAdoptedFish}
        />
      </div>
    </div>
  );
}

export default AquadexPage