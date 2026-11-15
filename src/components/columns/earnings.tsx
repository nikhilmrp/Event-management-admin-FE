import { ProfileEarnings } from "@/lib/api/services/profiles/general";
import { formatCurrency } from "@/lib/utils/format";
import { ColumnDef } from "../ui/table/BasicTable";

const COMMON_EARNINGS_COLUMNS: ColumnDef<ProfileEarnings>[] = [
  {
    key: "name",
    header: "Name",
    cell: (row) => <div>{row.name || "—"}</div>,
  },
  {
    key: "email",
    header: "Email",
    cell: (row) => <div>{row.email || "—"}</div>,
  },
  {
    key: "phone",
    header: "Phone",
    cell: (row) => <div>{row.phone || "—"}</div>,
  },
  {
    key: "completed_events",
    header: "Completed Events",
    cell: (row) => <div>{row.completed_events ?? 0}</div>,
  },
  {
    key: "total_earnings",
    header: "Total Earnings",
    cell: (row) => <div>{formatCurrency(row.total_earnings)}</div>,
  },
];

export const AGENT_EARNINGS_COLUMNS: ColumnDef<ProfileEarnings>[] = COMMON_EARNINGS_COLUMNS;

export const VENDOR_EARNINGS_COLUMNS: ColumnDef<ProfileEarnings>[] = [
  {
    key: "business_name",
    header: "Business Name",
    cell: (row) => <div>{row.business_name || "—"}</div>,
  },
  ...COMMON_EARNINGS_COLUMNS,
];
