import {
  CreateReferralCodeBody,
  GetAuctionsParticipatedRes,
  GetNftsInProfileRes,
  GetRedeemableBonusesRequest,
  GetReferralBonusRes,
  GetReferredUserReq,
  GetRefferalBonusReq,
  GetUserRegisteredReq,
  GetUserRegisteredRes,
  NftsInAuction,
  Notifications,
  OwnedNfts,
  PresignedUrlRequest,
  RedeemableBonuses,
  ReferredUser,
  UsernamePatchRequest,
  UserPatchRequest,
  UserProfile,
} from "@/types/types";
import {
  GET_AUCTIONS_PARTICIPATED,
  GET_NFTS_IN_AUCTIONS,
  GET_NFTS_IN_PROFILE,
  GET_OWNED_NFTS,
  GET_REDEEMABLE_BONUSES,
  GET_REFERRAL_BONUSES,
  GET_REFERRED_USERS,
  GET_USER_REGISTERED,
} from "@/utils/queries";
import bidSmartApi from "@/utils/bidsmartApi";
import graphQueryApi from "@/utils/graphQueryApi";

export const getOwnedNfts = async (address: string): Promise<OwnedNfts[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_OWNED_NFTS({ owner: address }),
  });

  return response?.data?.data?.nfts;
};

export const getUserProfile = async (): Promise<UserProfile> => {
  const response = await bidSmartApi.get(`/user/profile`);

  return response?.data?.data;
};

export const saveUserProfile = async (body: UserPatchRequest) => {
  return bidSmartApi.patch(`/user/profile`, body);
};

export const getPresignedUrl = async (body: PresignedUrlRequest) => {
  return bidSmartApi.post(`/s3/presigned-url`, body);
};

export const createReferralCode = async (body: CreateReferralCodeBody) => {
  return bidSmartApi.post(`/user/refer`, body);
};

export const getRedeemableBonuses = async (
  req: GetRedeemableBonusesRequest
): Promise<RedeemableBonuses[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_REDEEMABLE_BONUSES(req),
  });

  return response?.data?.data?.redeemableBonuses;
};

export const getReferredUsers = async (
  req: GetReferredUserReq
): Promise<ReferredUser[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_REFERRED_USERS(req),
  });

  return response?.data?.data?.referrers;
};

interface GetUserByReferralCodeRes {
  data: {
    data: {
      profileImage?: string;
      walletAddress?: string;
      name?: string;
      referralCode: string;
    };
  };
}

export const getUserByUsername = async (
  username: string,
  controller: AbortController
): Promise<GetUserByReferralCodeRes> => {
  return bidSmartApi.get(
    `/user/profile-by-username?username=${encodeURIComponent(username)}`,
    {
      signal: controller?.signal,
    }
  );
};

interface ProfileByAddress {
  data: {
    data: {
      profileImage: string;
      walletAddress: string;
      username: string;
    };
  };
}

export const getProfileByAddress = async (
  address: string
): Promise<ProfileByAddress> => {
  return bidSmartApi.get(`/user/profile-by-address?walletAddress=${address}`);
};

export const getReferralBonus = async (
  req: GetRefferalBonusReq
): Promise<GetReferralBonusRes[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_REFERRAL_BONUSES(req),
  });

  return response?.data?.data?.referralBonuses;
};

export const getUserRegistered = async (
  req: GetUserRegisteredReq
): Promise<GetUserRegisteredRes[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_USER_REGISTERED(req),
  });

  return response?.data?.data?.userRegistereds;
};

export const checkUserName = async (username: string): Promise<any> => {
  return bidSmartApi.get(`/user/checkUsername?username=${username}`);
};

export const saveUserName = async (body: UsernamePatchRequest) => {
  return bidSmartApi.patch(`/user/profile`, body);
};

export const getNftsInAuctions = async (
  auctionCreator: string
): Promise<NftsInAuction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_NFTS_IN_AUCTIONS({ auctionCreator }),
  });

  return response?.data?.data?.auctions;
};

export const getAuctionsParticipated = async (
  id: string
): Promise<GetAuctionsParticipatedRes[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_AUCTIONS_PARTICIPATED({ id }),
  });

  return response?.data?.data?.userParticipatedAuctions;
};

export const getNftsInProfile = async (
  address: string
): Promise<GetNftsInProfileRes> => {
  const response = await graphQueryApi.post("", {
    query: GET_NFTS_IN_PROFILE({ address }),
  });

  return response?.data?.data;
};

export const getNotifications = async (): Promise<Notifications[]> => {
  const response = await bidSmartApi.get(
    "/notification?limit=10&offset=1&sortOrder=DESC"
  );

  return response?.data?.data?.data;
};
