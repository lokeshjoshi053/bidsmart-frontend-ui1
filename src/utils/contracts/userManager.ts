import { getUserManagerReadContract } from "@/blockchain/contracts";
import { ConnectedWallet, User } from "@privy-io/react-auth";

export const getCurrentDay = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getUserManagerReadContract(
        provider
      ).getCurrentDay();

      return response.toString();
    }

    return "";
  } catch (err) {
    return "";
  }
};

export const getReferralRecieverPackage = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getUserManagerReadContract(
        provider
      ).getReferralRecieverPackageAndReferralRewards(user?.wallet?.address);

      return response[0]?.toString();
    }

    return "-1";
  } catch (err) {
    console.log("Err", err);

    return "-1";
  }
};

export const getDeploymentTime = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getUserManagerReadContract(
        provider
      ).getContractDetails();

      return response[0]?.toString();
    }

    return "";
  } catch (err) {
    return "";
  }
};

export const getMonthlyFee = async (
  user: User | null,
  wallets: ConnectedWallet[],
  packageId: string
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getUserManagerReadContract(
        provider
      ).getMonthlyFees(packageId);

      return response[0]?.toString();
    }

    return "0";
  } catch (err) {
    return "0";
  }
};
