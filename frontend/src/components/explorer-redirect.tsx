import { MANTLE_TESTNET_CHAIN_ID } from "@/config/constants";
import useUserStore from "@/store/user";
import Image from "next/image";

export default function ExplorerRedirect({ type, value }: { type: 'tx' | 'address', value: string }) {

    const { chain } = useUserStore()


    if (chain === MANTLE_TESTNET_CHAIN_ID) {
        return <div className="flex flex-wrap gap-2 items-center">
            <a
                href={`https://sepolia.mantlescan.xyz/${type}/${value}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm underline"
            >
                View on Mantle Testnet
            </a>
        </div>
    }

    return <a
        href={`https://sepolia.etherscan.io/${type}/${value}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 hover:text-blue-300 text-sm underline"
    >
        View on Etherscan
    </a>

}