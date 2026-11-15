"use client";
import AddVendorTypeModal from "@/components/modals/configrations/AddVendorTypeModal";
import BasicTable from "@/components/ui/table/BasicTable";
import React from "react";
import { VENDOR_TYPE_COLUMNS } from "@/components/columns/configrations";
import { useConfigrations } from "@/context/configrationContext";

export default function Page() {
  const { vendorTypes, isLoading } = useConfigrations();

  return (
    <div>
      <div className="flex justify-end mb-4">
        <AddVendorTypeModal />
      </div>
      <BasicTable columns={VENDOR_TYPE_COLUMNS} data={vendorTypes} loading={isLoading} />
    </div>
  );
}
