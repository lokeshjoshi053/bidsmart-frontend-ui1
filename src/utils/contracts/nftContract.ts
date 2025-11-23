import { getErc721ReadContract } from "@/blockchain/contracts";
import { ConnectedWallet, User } from "@privy-io/react-auth";
import { PENNY_AUCTIONC_CONTRACT_ADDRESS } from "@/config";

export const getTokenOwner = async (
  collectionAddress: string,
  tokenId: string,
  wallets: ConnectedWallet[]
): Promise<string> => {
  try {
    const provider = await wallets[0].getEthersProvider();

    const address = await getErc721ReadContract(
      provider,
      collectionAddress
    ).ownerOf(tokenId);

    return address;
  } catch (err) {
    return "";
  }
};

export const isTokenApproved = async (
  collectionAddress: string,
  wallets: ConnectedWallet[],
  user: User | null
): Promise<boolean> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await currentWallet[0].getEthersProvider();

      const value = await getErc721ReadContract(
        provider,
        collectionAddress
      ).isApprovedForAll(
        user?.wallet?.address,
        PENNY_AUCTIONC_CONTRACT_ADDRESS
      );

      return value;
    } else {
      return false;
    }
  } catch (err) {
    return false;
  }
};

export const getTokenUri = async (
  collectionAddress: string,
  tokenId: string,
  wallets: ConnectedWallet[],
  user: User | null
): Promise<string> => {
  try {
    const currentWallet = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (currentWallet.length) {
      const provider = await wallets[0].getEthersProvider();

      const response = await getErc721ReadContract(
        provider,
        collectionAddress
      ).tokenURI(tokenId);

      return response;
    }

    return "";
  } catch (err) {
    return "";
  }
};
