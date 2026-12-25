import { useSQLiteContext } from "expo-sqlite";

export type TargetCreateProps = {
    name: string
    amount: number
}

export type TargetUpdateProps = TargetCreateProps & {
    id: number
}


export type TargetResponseProps = {
    id: number
    name: string
    amount: number
    current: number
    percentage: number
    created_at: Date
    updated_at: Date
}

export function useTargetDatabase() {

    const database = useSQLiteContext();

    async function createTarget(data: TargetCreateProps) {
        const statement = await database.prepareAsync("INSERT INTO targets (name, amount) VALUES ($name, $amount)");

        await statement.executeAsync({
            $name: data.name,
            $amount: data.amount,
        });
    }

    function listBySavedValue() {
        return database.getAllAsync<TargetResponseProps>(`
            SELECT
                targets.id,
                targets.name,
                targets.amount,
                COALESCE (SUM(transactions.amount), 0) AS current,
                COALESCE ((SUM(transactions.amount) / targets.amount) * 100, 0) AS percentage,
                targets.created_at,
                targets.updated_at
            FROM targets
            LEFT JOIN transactions ON targets.id = transactions.target_id
            GROUP BY targets.id, targets.name, targets.amount
            ORDER BY current DESC
            `)
    }

    function showTarget(id: number) {
        return database.getFirstAsync<TargetResponseProps>(`
            SELECT
                targets.id,
                targets.name,
                targets.amount,
                COALESCE (SUM(transactions.amount), 0) AS current,
                COALESCE ((SUM(transactions.amount) / targets.amount) * 100, 0) AS percentage,
                targets.created_at,
                targets.updated_at
            FROM targets
            LEFT JOIN transactions ON targets.id = transactions.target_id
            WHERE targets.id = ${id}
        `)
    }

    async function updateTarget(data: TargetUpdateProps) {
        const statement = await database.prepareAsync(`
            UPDATE targets
            SET name = $name, amount = $amount, updated_at = CURRENT_TIMESTAMP
            WHERE id = $id
        `)

        await statement.executeAsync({
            $id: data.id,
            $name: data.name,
            $amount: data.amount,
        })
    }

    async function removeTarget(id: number) {
        await database.runAsync("DELETE FROM targets WHERE id = ?", id)
    }

    return {
        showTarget,
        createTarget,
        listBySavedValue,
        updateTarget,
        removeTarget,
    }


}
