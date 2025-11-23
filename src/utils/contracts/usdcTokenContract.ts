import { getUsdcReadContract } from "@/blockchain/contracts";
import { ConnectedWallet, User } from "@privy-io/react-auth";

export const getUsdcBalance = async (
  user: User | null,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const balance = await getUsdcReadContract(provider).balanceOf(
        currentWallet[0].address
      );

      return balance.toString();
    }

    return "0";
  } catch (err) {
    return "0";
  }
};
