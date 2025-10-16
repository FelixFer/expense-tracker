import { formatDate, formatLocaleString, formatTime } from "@/utils/getFormat"
import { TRANSACTIONS_DATA, TTransaction, TTransactionGroup } from "./data"
import { Card } from "@/components/ui/card"

export const Transactions = () => {
  return (
    <div className="flex gap-3 flex-col">
      {TRANSACTIONS_DATA.map((TRANS_DAT: TTransactionGroup, i: number) => {
        return (
          <div key={i}>
            <div>{formatDate(TRANS_DAT.date)}</div>
            <div className="flex gap-1.5 flex-col mt-1">
              {TRANS_DAT.transactions.map((t: TTransaction) => {
                return (
                  <Card key={t.id} className="flex flex-row items-center justify-between gap-1.5 bg-white rounded p-2">
                    <p>{t.category}</p>
                    <div className="text-right">
                      <p className={`${t.type === 'expense' ? 'text-red-400' : 'text-green-400'}`}>{t.type === 'expense' ? '-' : ''}Rp {formatLocaleString(t.amount)}</p>
                      <p>{formatTime(t.date)}</p>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}