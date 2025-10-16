import { Card } from "@/components/ui/card"
import { formatLocaleString } from "@/utils/getFormat"

export const BalanceCard = () => {
  return (
    <Card className="px-4 py-5 bg-slate-500 text-amber-50 rounded-xl">
      <div>
        <h2 className="text-gray-100">Total Balance</h2>
        <h1 className="text-2xl font-semibold text-neutral-100">Rp {formatLocaleString(5123456)}</h1>
      </div>

      <div className="flex flex-row justify-between">
        <div>
          <p className="text-gray-200">Income</p>
          <p className="text-neutral-100">Rp {formatLocaleString(5000000)}</p>
        </div>
        <div className="text-right">
          <p className="text-gray-200">Expenses</p>
          <p className="text-neutral-100">Rp {formatLocaleString(1200000)}</p>
        </div>
      </div>
    </Card>
  )
}