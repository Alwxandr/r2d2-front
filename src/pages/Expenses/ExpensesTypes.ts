export interface ExpensesType {
    id: string;
    name: string
}
export interface Expenses {
    id?: string
    date: Date | string
    name: string
    description?: string
    reqExp: string
    expType: string
    summ: number | string
    exp_date?: string
}