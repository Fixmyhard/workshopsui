import { createNetworkConfig } from "@mysten/dapp-kit";
import { getFullnodeUrl } from "@mysten/sui/client";

export const { networkConfig, useNetworkVariable } = createNetworkConfig({
    testnet: {
        url: getFullnodeUrl("testnet"),
        variables: {
            packageId: "0x52ed02741120834d6a5d927425888c648bb61e03ce68af30ce41a047bbddd554"
        },
    },
});
