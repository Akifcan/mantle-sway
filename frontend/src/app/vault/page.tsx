"use client"
import { ethers } from "ethers"
import { useState } from "react"
import Vaultt from '@/contract/SwayToken/Vault.json'
import SwayToken from '@/contract/SwayToken/SwayToken.json'

export default function Vault() {

    const [signer, setSigner] = useState<ethers.JsonRpcSigner>()
    const [walletAddress, setWalletAddress] = useState("")
    const [vaultContract, setVaultContract] = useState<ethers.Contract>();
    const [swayCoinContract, setSwayCoinContract] = useState<ethers.Contract>();

    const connectWallet = async () => {
        try {
            if (!window.ethereum) {
                alert("Lütfen Metamask yükleyin!");
                return;
            }

            // Kullanıcıdan hesap erişimi iste
            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            setWalletAddress(accounts[0]);

            // Opsiyonel: provider ve signer oluşturmak
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            setSigner(signer);

            const vaultContract = new ethers.Contract("0x13a1f28367cCd26c6F3cAd09e50d296704f3d0f0", Vaultt.abi, signer);
            const coinContract = new ethers.Contract("0x4001A05BbBC7633a2332a0610e8Ee7e0ab01053d", SwayToken.abi, signer);
            setVaultContract(vaultContract);
            setSwayCoinContract(coinContract)

            console.log("Signer hazır:", signer);
        } catch (err) {
            console.error(err);
        }
    }

    const getVaultBalance = async () => {
        if (!window.ethereum) return alert("Metamask yüklü değil!");
        const balance = await vaultContract?.getContractBalance();
        console.log(ethers.formatUnits(balance, 18))
    };

    const handleDeposit = async (amount: number) => {

        if (!signer) return alert("Önce cüzdanı bağlayın!");

        const decimals = await swayCoinContract?.decimals();
        const value = ethers.parseUnits(`${amount}`, decimals)

        try {
            // 1️⃣ Önce approve
            const approveTx = await swayCoinContract?.approve("0x13a1f28367cCd26c6F3cAd09e50d296704f3d0f0", value);
            await approveTx.wait();

            // 2️⃣ Deposit
            const depositTx = await vaultContract?.depositToken(value);
            await depositTx.wait();

            console.log("Deposit başarılı!");
        } catch (err) {
            console.error(err);
            alert("Deposit sırasında bir hata oluştu!");
        }

    }

    return <div>
        <h1>Metamask Wallet Bağlantısı</h1>
        {walletAddress ? (
            <div>
                <p>Bağlı Cüzdan: {walletAddress}</p>
                <button onClick={getVaultBalance}>Get balance</button>
                <button onClick={() => handleDeposit(1)}>deposit</button>
            </div>
        ) : (
            <button onClick={connectWallet}>Cüzdanı Bağla</button>
        )}
    </div>
}