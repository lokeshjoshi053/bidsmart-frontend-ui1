"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { baseSepolia, base } from "viem/chains";
import { BASE_CHAIN_ID, PRIVY_APP_ID } from "@/config";
import { CHAIN_IDS } from "@/types/types";

const PrivyWrapper = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <PrivyProvider
      appId={PRIVY_APP_ID}
      config={{
        // Customize Privy's appearance in your app
        appearance: {
          theme: "light",
          accentColor: "#676FFF",
        },
        // Create embedded wallets for users who don't have a wallet
        embeddedWallets: {
          createOnLogin: "users-without-wallets",
        },
        defaultChain:
          CHAIN_IDS.baseSepolia === BASE_CHAIN_ID ? baseSepolia : base,
        supportedChains: [
          CHAIN_IDS.baseSepolia === BASE_CHAIN_ID ? baseSepolia : base,
        ],
        fundingMethodConfig: {
          moonpay: {
            paymentMethod: "credit_debit_card", // Purchase with credit or debit card
            uiConfig: { accentColor: "#696FFD", theme: "light" }, // Styling preferences for MoonPay's UIs
          },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
};

export default PrivyWrapper;
