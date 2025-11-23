"use client";

import { getReferredUsers } from "@/services/userService";
import { useQuery } from "@tanstack/react-query";
import { SponsoredUser } from "./sponsoredUser";

interface SponsorItemProps {
  address: string;
}

export const SponsorItem = ({ address }: SponsorItemProps) => {
  const { data: referredUsers } = useQuery({
    queryFn: async () =>
      await getReferredUsers({ address: address.toLowerCase() }),
    queryKey: ["referredUsers", address],
    enabled: Boolean(address),
    initialData: [],
  });

  if (!Array.isArray(referredUsers) || referredUsers.length === 0) return null;

  return (
    <div className="ml-6 border-l border-gray-400 pl-4 mt-2">
      {referredUsers.map((v, k) =>
        v.referredUsers.map((child) => (
          <div
            className="relative flex items-center gap-2 mt-3 before:content-[''] before:absolute before:left-[-16px] before:top-[16px] before:w-6 before:border-t before:border-gray-400"
            key={`${child.id}-${k}`}
          >
            <SponsoredUser address={child.id} level="(Third Level)" />
          </div>
        ))
      )}
    </div>
  );
};
