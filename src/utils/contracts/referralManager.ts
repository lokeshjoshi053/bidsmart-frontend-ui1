import { getReferralManagerReadContract } from "@/blockchain/contracts";
import { ConnectedWallet, User } from "@privy-io/react-auth";

export const checkReferralCode = async (
  user: User | null,
  wallets: ConnectedWallet[],
  referralCode: string,
  referredByAddress: string
): Promise<boolean> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const response = await getReferralManagerReadContract(
        provider
      ).isValidSignature(referredByAddress, referralCode);

      return response;
    }

    return false;
  } catch (err) {
    return false;
  }
};
