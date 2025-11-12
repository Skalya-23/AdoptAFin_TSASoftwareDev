import Sidebar from "@/components/dashboard-navbar";
import ClientEggCollection from "@/components/pages/EggCollectionComponent";

export default function EggsPage() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ps-64 w-full">
        <ClientEggCollection />
      </div>
    </div>
  );
}
