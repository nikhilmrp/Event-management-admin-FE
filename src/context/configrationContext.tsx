"use client";
import { getVendorAllTypes, VendorType } from "@/lib/api/services/configrations/vendortype";
import { useQuery } from "@tanstack/react-query";

export const VENDOR_TYPES_QUERY_KEY = ["vendor-types"] as const;

/**
 * Cached configuration data, fetched on demand via react-query.
 * Only fetches when a component using this hook mounts (i.e. not on public pages).
 * Every consumer of VENDOR_TYPES_QUERY_KEY must store raw VendorType[] to keep the cache consistent.
 */
export const useConfigrations = () => {
  const { data: vendorTypes = [], isLoading } = useQuery<VendorType[]>({
    queryKey: VENDOR_TYPES_QUERY_KEY,
    queryFn: async () => (await getVendorAllTypes()).data,
    staleTime: 5 * 60 * 1000,
  });

  return { vendorTypes, isLoading };
};
