import { ethers } from "ethers";
import fs from "fs";

async function DeployContract() {
  // ✅ v6 syntax
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545/");

  // ⚠️  paste your real Ganache private key here (starts with 0x + 64 hex chars)
  const wallet = new ethers.Wallet(
    "0x6d8cecf907e992e8b1be99c36835b890357069a55e9330c2d3450092211b2a6e",
    provider
  );

  const abi = fs.readFileSync("./build/contracts_Counter_sol_Counter.abi", "utf8");
  const bin = fs.readFileSync("./build/contracts_Counter_sol_Counter.bin", "utf8");

  const contractFactory = new ethers.ContractFactory(abi, bin, wallet);
  console.log("Deploying, please wait...");
  const contract = await contractFactory.deploy();
  console.log("Deployed at:", await contract.getAddress());
}

DeployContract().catch(console.error);
