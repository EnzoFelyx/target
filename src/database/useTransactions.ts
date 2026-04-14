import { useSQLiteContext } from "expo-sqlite";

export type TransactionCreateProps = {
    target_id: number
    amount: number
    observation?: string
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
        statement.executeAsync({
            $target_id: data.target_id,
            $amount: data.amount,
            $observation: data.observation ?? null
        })
    }

    return {
        createTransaction
    }
}