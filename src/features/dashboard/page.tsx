import { BalanceCard } from "@/components/sections/BalanceCard";
import { Transactions } from "@/components/sections/Transactions";
import { getGreeting } from "@/utils/getFormat";

export const Dashboard = () => {
  return (
    <div>
      <div className="bg-gray-700 p-4 mb-12 rounded-b-md">
        <div className="main-font text-slate-200 py-3 -mb-12">
          {getGreeting()}, John
        </div>
        <div className="relative top-16">
          <BalanceCard />
        </div>
      </div>
      <div className="p-4">
        <Transactions />
      </div>
    </div>
  )
}

export default Dashboard;