import Sidebar from "@/components/dashboard-navbar";
import { getCurrentUserEmail } from "@/DB-Access/userData";
import { getUserWalletBalance } from "@/DB-Access/walletData";
import { AddMoneyComponent } from "./AddMoneyComponent";

export default async function AddMoneyPage() {
  const userEmail = await getCurrentUserEmail();
  if (!userEmail) {
    return Response.redirect("/login");
  }

  const { games_balance, paid_balance, total_balance } =
    await getUserWalletBalance(userEmail);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
        <AddMoneyComponent
          userEmail={userEmail}
          gamesBalance={games_balance}
          paidBalance={paid_balance}
          currentBalance={total_balance}
        />
      </div>
    </div>
  );
}
