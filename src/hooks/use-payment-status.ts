"use client";

import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

interface PaymentStatusData {
  status: string;
  license_key?: string;
}

export function usePaymentStatus(orderId: string) {
  return useQuery({
    queryKey: ["payment-status", orderId],
    queryFn: async (): Promise<PaymentStatusData> => {
      const { data, error } = await supabase
        .from("orders")
        .select("status")
        .eq("id", orderId)
        .single();

      if (error) throw error;

      // If paid, also fetch license key
      if (data.status === "paid") {
        const { data: license } = await supabase
          .from("licenses")
          .select("license_key")
          .eq("order_id", orderId)
          .single();

        return {
          status: data.status,
          license_key: license?.license_key,
        };
      }

      return { status: data.status };
    },
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === "paid" || status === "cancelled" || status === "refunded") {
        return false;
      }
      return 5000;
    },
  });
}
