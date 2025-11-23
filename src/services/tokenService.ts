import { MoreFromCollectionType, MoreFromCollectionReq } from "@/types/package";
import { MORE_FROM_COLLECTION } from "@/utils/queries";
import bidSmartApi from "@/utils/bidsmartApi";
import graphQueryApi from "@/utils/graphQueryApi";

export const getMoreFromCollection = async (
  req: MoreFromCollectionReq
): Promise<MoreFromCollectionType[]> => {
  const response = await graphQueryApi.post("", {
    query: MORE_FROM_COLLECTION(req),
  });

  return response?.data?.data?.nfts;
};

interface GetCollectionInfo {
  contractAddress: string;
  createdAt: string;
  id: string;
  logoURL: string;
  updatedAt: string;
}

interface GetCollectionInfoRes {
  data: {
    data: GetCollectionInfo;
  };
}

export const getCollectionInfo = async (
  contractAddress: string
): Promise<GetCollectionInfoRes> => {
  return bidSmartApi.get(
    `/collection/collection?contractAddress=${contractAddress}`
  );
};
