"use client";

import { useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { getNftsInProfile } from "@/services/userService";
import { PROFILE_TABS } from "@/types/types";
import { ProfileTabs } from "./_components/profileTabs";
import { NftInAuction } from "./_components/nftInAuctions";
import { OwnedToken } from "./_components/ownedToken";
import { ParticipatedAuctions } from "./_components/participatedAuctions";

const Page = () => {
  const { user } = usePrivy();

  const { data: profileNfts, isFetching } = useQuery({
    queryFn: async () => await getNftsInProfile(user?.wallet?.address!),
    queryKey: ["profileNfts", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address),
    initialData: {
      userParticipatedAuctions: [],
      auctions: [],
      nfts: [],
    },
  });

  const [activeTab, setActiveTab] = useState<PROFILE_TABS>(PROFILE_TABS.OWNED);

  const handleTabSwitch = (val: PROFILE_TABS) => {
    setActiveTab(val);
  };

  const PROFILE_TAB_CONTENT = {
    [PROFILE_TABS.OWNED]: (
      <OwnedToken ownedNfts={profileNfts?.nfts} isFetching={isFetching} />
    ),
    [PROFILE_TABS.AUCTIONS]: (
      <NftInAuction
        nftInAuctions={profileNfts?.auctions}
        isFetchingAuctions={isFetching}
      />
    ),
    [PROFILE_TABS.PARTICIPATED]: (
      <ParticipatedAuctions
        userParticipatedAuctions={profileNfts?.userParticipatedAuctions}
        isFetchingParticipatedAuctions={isFetching}
      />
    ),
  };

  const renderProfileTabContent = () => {
    return PROFILE_TAB_CONTENT[activeTab];
  };

  return (
    <div className="w-full">
      <ProfileTabs activeTab={activeTab} handleTabSwitch={handleTabSwitch} />
      <div className="py-[124px]">{renderProfileTabContent()}</div>
    </div>
  );
};

export default Page;
