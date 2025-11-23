import type { Packages } from "@/types/package";
import {
  GET_ALL_BUILDER_PACKAGES,
  GET_ALL_PARTICIPANT_PACKAGES,
  GET_BUILDER_ONBOARDING_PACKAGES,
  GET_PARTICIPANT_ONBOARDING_PACKAGES,
} from "@/utils/queries";
import graphQueryApi from "@/utils/graphQueryApi";

export const getParticipantOnboardingPackages = async (): Promise<
  Packages[]
> => {
  const response = await graphQueryApi.post("", {
    query: GET_PARTICIPANT_ONBOARDING_PACKAGES,
  });

  return response?.data?.data?.packages;
};

export const getBuilderOnboardingPackages = async (): Promise<Packages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_BUILDER_ONBOARDING_PACKAGES,
  });

  return response?.data?.data?.packages;
};

export const getAllParticipantPackages = async (): Promise<Packages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_ALL_PARTICIPANT_PACKAGES,
  });

  return response?.data?.data?.packages;
};

export const getAllBuilderPackages = async (): Promise<Packages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_ALL_BUILDER_PACKAGES,
  });

  return response?.data?.data?.packages;
};
