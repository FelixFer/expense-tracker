
export type TTransaction = {
  id: number,
  type: 'income' | 'expense',
  amount: number,
  date: string,
  category: string,
  description?: string,
}

export type TTransactionGroup = {
  date: string,
  transactions: TTransaction[],
}

export const TRANSACTIONS_DATA: TTransactionGroup[] = [
  {
    date: '2025-10-15',
    transactions: [
      {
        id: 3,
        type: 'expense',
        amount: 20000,
        date: '2025-10-15T10:15:00+07:00',
        category: 'Supply',
      },
      {
        id: 4,
        type: 'expense',
        amount: 50000,
        date: '2025-10-15T10:15:00+07:00',
        category: 'Miscellaneous',
      }
    ]
  },
  {
    date: '2025-10-14',
    transactions: [
      {
        id: 2,
        type: 'expense',
        amount: 15000,
        date: '2025-10-14T10:15:00+07:00',
        category: 'Food',
      },
    ]
  },
  {
    date: '2025-10-12',
    transactions: [
      {
        id: 1,
        type: 'income',
        amount: 5000000,
        date: '2025-10-12T10:15:00+07:00',
        category: 'Salary',
        description: 'Monthly salary',
      },
    ]
  },
]