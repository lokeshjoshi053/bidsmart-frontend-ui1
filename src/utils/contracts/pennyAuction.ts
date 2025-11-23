import { getPennyAuctionReadContract } from "@/blockchain/contracts";
import { ConnectedWallet, User } from "@privy-io/react-auth";

export const getListerStatus = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<boolean> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getPennyAuctionReadContract(
        provider
      ).getListerStatus(user?.wallet?.address!);

      return response;
    }

    return false;
  } catch (err) {
    return false;
  }
};

export const getRestockingFeePercent = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getPennyAuctionReadContract(
        provider
      ).getRestockingFeePercent();

      return response.toString();
    }

    return "0";
  } catch (err) {
    return "0";
  }
};

export const getUserParticipationStatus = async (
  currentWallet: ConnectedWallet[]
): Promise<boolean> => {
  try {
    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getPennyAuctionReadContract(
        provider
      ).getUserParticipationStatus(currentWallet[0].address);

      return response;
    }

    return false;
  } catch (err) {
    return false;
  }
};
