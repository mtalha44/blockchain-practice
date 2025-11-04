import dotenv from "dotenv";
dotenv.config();
import { ethers } from "ethers";
import fs from "fs";

async function DeployContract() {
  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  const abi = fs.readFileSync(
    "./build/contracts_Counter_sol_Counter.abi",
    "utf8"
  );
  const bin = fs.readFileSync(
    "./build/contracts_Counter_sol_Counter.bin",
    "utf8"
  );
  const contractFactory = new ethers.ContractFactory(abi, bin, wallet);
  console.log("Deploying, please wait...");
  const contract = await contractFactory.deploy();
  await contract.waitForDeployment();
  console.log("Contract deployed to address:", await contract.getAddress());

  // const transactionReceipt = contract.deploymentTransaction();
  // console.log("Transaction hash:", transactionReceipt.hash);
  // await contract.deploymentTransaction().wait();
  // console.log("Deployed at:", await contract.getAddress());
  // console.log("Gas used:", transactionReceipt.gasLimit.toString());
  // console.log("Deployed by:", transactionReceipt.from);

  // Raw transaction
  // const tx = {
  //   nonce: 4,
  //   to:null,
  //   value:0,
  //   data:"0x60806040525f5f553480156011575f5ffd5b506102948061001f5f395ff3fe608060405234801561000f575f5ffd5b506004361061004a575f3560e01c806306661abd1461004e5780632baeceb71461006c578063a87d942c14610076578063d09de08a14610094575b5f5ffd5b61005661009e565b604051610063919061013a565b60405180910390f35b6100746100a3565b005b61007e610100565b60405161008b919061013a565b60405180910390f35b61009c610108565b005b5f5481565b5f5f54116100e6576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016100dd906101ad565b60405180910390fd5b60015f5f8282546100f791906101f8565b92505081905550565b5f5f54905090565b60015f5f828254610119919061022b565b92505081905550565b5f819050919050565b61013481610122565b82525050565b5f60208201905061014d5f83018461012b565b92915050565b5f82825260208201905092915050565b7f436f756e7465722063616e6e6f7420676f2062656c6f77207a65726f000000005f82015250565b5f610197601c83610153565b91506101a282610163565b602082019050919050565b5f6020820190508181035f8301526101c48161018b565b9050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61020282610122565b915061020d83610122565b9250828203905081811115610225576102246101cb565b5b92915050565b5f61023582610122565b915061024083610122565b9250828201905080821115610258576102576101cb565b5b9291505056fea2646970667358221220a8e352760ed8336e52ba5a690f46c5bfe59698c72bfb400e40270e6880f6be1764736f6c634300081e0033",
  //   gasLimit:2000000,
  //   chainId:1337
  // }
  // const signedTx = await wallet.signTransaction(tx);
  // console.log(signedTx);

  //Interacting with contract:
  //I'm going to call the `increment` function of the deployed contract

  let count = await contract.getCount();
  console.log(`count ${count}`); //count -> 0

  count = await contract.increment(); // count + 1
  await count.wait(); // wait for the transaction to be mined
  count = await contract.getCount();
  console.log("After Increment", count.toString()); //count -> 1

  count = await contract.decrement(); // count - 1
  await count.wait(); // wait for the transaction to be mined
  count = await contract.getCount(); // count -> 1
  console.log(`count ${count}`); //count -> 0

  // => we can create function with parameters

  const txCount = await contract.userAdd(5);
  const txReceipt = await txCount.wait();
  console.log("Transaction confirmed in block:", txReceipt.blockNumber);

  const countNmb4 = await contract.getCount();
  console.log(`count ${countNmb4}`);
}

DeployContract().catch(console.error);
