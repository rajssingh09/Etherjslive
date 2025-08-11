const ethers=require("ethers");
const { JsonRpcApiProvider } = require("ethers");

async function fetchAccountBalance(){
    const provider= new ether.JsonRpcApiProvider("https://ethereum.publicnode.com");
    const balance= provider.getBalance("0x00000000219ab540356cBB839Cbe05303d7705Fa");
}

fetchAccountBalance();