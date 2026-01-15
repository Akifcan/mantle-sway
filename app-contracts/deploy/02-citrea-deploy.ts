import { ethers } from "ethers";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

async function main() {
  console.log("🚀 Deploying BuyItem contract to Citrea...");

  // RPC provider ve private key'i environment'tan al
  const rpcUrl = "https://rpc.testnet.citrea.xyz";

  const privateKey = "b52fc297a1483d84eb153da1ea381fa74898c120d078ad124d549525a5169264";

  // Provider ve wallet oluştur
  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new ethers.Wallet(privateKey, provider);

  console.log("Deploying from address:", wallet.address);

  // Contract bytecode ve ABI'yi oku
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const contractPath = join(__dirname, "../artifacts/contracts/BuyItem.sol/BuyItem.json");
  const contractJson = JSON.parse(readFileSync(contractPath, "utf8"));

  // Contract factory oluştur
  const contractFactory = new ethers.ContractFactory(
    contractJson.abi,
    contractJson.bytecode,
    wallet
  );

  // Deploy parameters
  const maxParticipantCount = 10;
  const price = ethers.parseEther("0.05"); // 0.05 ETH
  const title = "Sway Campaign - iPhone 15 Pro";
  const description = "Bulk purchase campaign for iPhone 15 Pro with Web3 technology";

  console.log("📋 Deployment Parameters:");
  console.log(`   Max Participants: ${maxParticipantCount}`);
  console.log(`   Price: ${ethers.formatEther(price)} ETH`);
  console.log(`   Title: ${title}`);
  console.log(`   Description: ${description}`);

  // Contract'ı deploy et
  const buyItem = await contractFactory.deploy(
    maxParticipantCount,
    price,
    title,
    description,
    { value: price } // Send the initial price as constructor payment
  );

  await buyItem.waitForDeployment();

  const contractAddress = await buyItem.getAddress();
  console.log("✅ Contract deployed successfully!");
  console.log(`📍 Contract Address: ${contractAddress}`);
  console.log(`🔗 Citrea Explorer: https://explorer.citrea.tech/address/${contractAddress}`);

  // Verify contract info
  const contractInfo = await buyItem.getParticipantInfo();
  console.log("\n📊 Contract Information:");
  console.log(`   Current Participants: ${contractInfo.currentParticipants}`);
  console.log(`   Max Participants: ${contractInfo.maxParticipants}`);
  console.log(`   Price: ${contractInfo.priceETH}`);
  console.log(`   Title: ${contractInfo.contractTitle}`);
  console.log(`   Description: ${contractInfo.contractDescription}`);
  console.log(`   End Date: ${new Date(Number(contractInfo.contractEndDate) * 1000).toLocaleString()}`);
  console.log(`   Is Finalized: ${contractInfo.contractIsFinalized}`);

  // Save deployment info
  const deploymentInfo = {
    network: "citrea",
    contractAddress: contractAddress,
    deploymentTime: new Date().toISOString(),
    constructorArgs: {
      maxParticipantCount,
      price: ethers.formatEther(price),
      title,
      description
    },
    contractInfo: {
      currentParticipants: contractInfo.currentParticipants.toString(),
      maxParticipants: contractInfo.maxParticipants.toString(),
      priceETH: contractInfo.priceETH,
      title: contractInfo.contractTitle,
      description: contractInfo.contractDescription,
      endDate: contractInfo.contractEndDate.toString(),
      isFinalized: contractInfo.contractIsFinalized
    }
  };

  console.log("\n💾 Deployment info saved to deployment-info.json");
  console.log("🎉 Citrea deployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
