// Format date from yyyy-mm-dd to dd ชื่อเดือน ปีพ.ศ.
export function formatDate(dateStr: string): string {
  if (!dateStr) return '-';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;

  const months = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
  ];

  const day = parseInt(parts[2], 10);
  const month = parseInt(parts[1], 10) - 1;
  const yearBE = parseInt(parts[0], 10) + 543;

  return `${day} ${months[month]} ${yearBE}`;
}
