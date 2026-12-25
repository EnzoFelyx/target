import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);

// O SQLite grava CURRENT_TIMESTAMP em UTC e sem indicar o fuso.
export function formatDateTime(databaseDate: string) {
    return dayjs.utc(databaseDate).local().format("DD/MM/YYYY [às] HH:mm");
}
