"use client";
import BasicTable from "@/components/ui/table/BasicTable";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { VENDOR_EARNINGS_COLUMNS } from "@/components/columns/earnings";
import { getEarningsByRole, ProfileRole } from "@/lib/api/services/profiles/general";
import InputField from "@/components/form/input/InputField";

function Page() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timeout);
  }, [search]);

  const { data: earnings = [], isLoading } = useQuery({
    queryKey: ["earnings", ProfileRole.VENDOR, debouncedSearch],
    queryFn: async () => (await getEarningsByRole(ProfileRole.VENDOR, debouncedSearch)).data,
  });

  return (
    <>
      <div className="mb-4 flex items-center justify-end gap-4">
        <div className="w-full max-w-xs">
          <InputField
            placeholder="Search"
            defaultValue={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <BasicTable
        columns={VENDOR_EARNINGS_COLUMNS}
        data={earnings}
        loading={isLoading}
        getRowId={(row) => row.profile_id}
      />
    </>
  );
}

export default Page;
