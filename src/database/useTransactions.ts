import { useSQLiteContext } from "expo-sqlite";

export type TransactionCreateProps = {
    target_id: number
    amount: number
    observation?: string
}

export type TransactionResponseProps = {
    id: number
    target_id: number
    amount: number
    observation: string
    created_at: string
    updated_at: string
}

export type SummaryProps = {
    input: number
    output: number
}

export function useTransactions() {

    const database = useSQLiteContext()

    async function createTransaction(data: TransactionCreateProps) {
        const statement = await database.prepareAsync(`
            INSERT INTO transactions
            (target_id, amount, observation)
            VALUES
            ($target_id, $amount, $observation)
            `)
        await statement.executeAsync({
            $target_id: data.target_id,
            $amount: data.amount,
            $observation: data.observation ?? null
        })
    }

    function listByTargetId(id: number) {
        return database.getAllAsync<TransactionResponseProps>(`
            SELECT id, target_id, amount, observation, created_at, updated_at
            FROM transactions
            WHERE target_id = ${id}
            ORDER BY created_at DESC
            `)
    }

    async function removeTargetId(id: number) {
        await database.runAsync("DELETE FROM transactions WHERE id = ?", id)
    }

    function summary(){
        return database.getFirstAsync<SummaryProps>(`
            SELECT 
            COALESCE(SUM(CASE WHEN amount > 0 THEN transactions.amount ELSE 0 END), 0) AS input,
            COALESCE(SUM(CASE WHEN amount < 0 THEN transactions.amount ELSE 0 END), 0) AS output
            FROM transactions
            `)
    }

    return {
        createTransaction,
        listByTargetId,
        removeTargetId,
        summary
    }
}