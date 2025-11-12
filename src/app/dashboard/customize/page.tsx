import Sidebar from "@/components/dashboard-navbar";
import { getCurrentUserEmail, getUserAdoptedFish } from "@/DB-Access/userData";
import { getUserWalletBalance } from "@/DB-Access/walletData";
import { getUserCustomizationStore } from "@/DB-Access/customizationData";
import CustomizePage from "./Customization";

export default async function Page() {
  const userEmail = await getCurrentUserEmail();
  if (!userEmail) {
    return Response.redirect("/login");
  }

  const usersAdoptedFish = await getUserAdoptedFish(userEmail);
  const userBalance = await getUserWalletBalance(userEmail);
  const userCustomizationStore = await getUserCustomizationStore(userEmail);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
        <CustomizePage
          fish={usersAdoptedFish}
          userBalance={userBalance}
          userEmail={userEmail}
          customizationStore={userCustomizationStore}
        />
      </div>
    </div>
  );
}
