"use client";

import { usePrivy } from "@privy-io/react-auth";
import { SourceSans3 } from "@/fonts";
import { useQuery } from "@tanstack/react-query";
import { getReferredUsers } from "@/services/userService";
import { NotFound } from "@/components/notFound";
import { PageLoading } from "@/components/loaders/btnLoader";
import { SponsorTreeNode } from "../../_components/sponsorTreeNode";

const Page = () => {
  const { user } = usePrivy();

  const { data: referredUsers, isFetching } = useQuery({
    queryFn: async () =>
      await getReferredUsers({
        address: user?.wallet?.address?.toLowerCase()!,
      }),
    queryKey: ["referredUsers", user?.wallet?.address],
    enabled: Boolean(user?.wallet?.address),
    initialData: [],
  });

  return (
    <div className="px-12 pt-12 pb-[72px] bg-transparent max-[800px]:p-3">
      <h1
        className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center tracking-[8px] max-[1100px]:text-2xl max-[700px]:text-xl`}
      >
        SPONSOR TREE
      </h1>

      <div className="mt-5">
        {isFetching ? (
          <PageLoading />
        ) : referredUsers?.length ? (
          <div className="relative  pl-6">
            {referredUsers.map((v, k) => (
              <SponsorTreeNode
                key={`${v.id}-${k}`}
                address={v.id}
                level="(First Level)"
                referredUsers={v.referredUsers}
              />
            ))}
          </div>
        ) : (
          <NotFound />
        )}
      </div>
    </div>
  );
};

export default Page;
