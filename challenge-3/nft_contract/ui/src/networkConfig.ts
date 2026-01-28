import { createNetworkConfig } from "@mysten/dapp-kit";
import { getFullnodeUrl } from "@mysten/sui/client";

export const { networkConfig, useNetworkVariable } = createNetworkConfig({
  testnet: {
    url: getFullnodeUrl("testnet"),
    variables: {
      packageId: "0xf9b061aa69ab35f3ea8f9dff5c47713fc7d5f5b35a1bc6859e03f619c4296e45"
    },
  },
});