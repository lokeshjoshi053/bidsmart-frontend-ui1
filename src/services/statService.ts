import { GET_TOTAL_BIDS_DONE } from "@/utils/queries";
import { AnalyticsReq, AnalyticsResponse } from "@/types/types";
import graphQueryApi from "@/utils/graphQueryApi";

export const getTotalBidsDone = async (
  req: AnalyticsReq
): Promise<AnalyticsResponse[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_TOTAL_BIDS_DONE(req),
  });

  return response?.data?.data?.userGlobalAnalytics_collection;
};
