export function getDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Месяцы начинаются с 0, поэтому добавляем 1
  const day = String(date.getDate()).padStart(2, "0");

  const dateString = `${year}-${month}-${day}`; // Формат ГГГГ-ММ-ДД
  return dateString;
}

export function getTimeString(date: Date) {
  // --- Получаем компоненты времени и форматируем их (как в предыдущем примере) ---
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  const timeString = `${hours}:${minutes}:${seconds}`; // Формат ЧЧ:ММ:СС
  return timeString;
}
