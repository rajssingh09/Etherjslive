const ethers=require('ethers');

async function fetchAccountBalance(){
    const provider= new ethers.JsonRpcProvider('https://ethereum-rpc.publicnode.com');
    const balance=await provider.getBalance('0x00000000219ab540356cBB839Cbe05303d7705Fa');
   // const ethbalance=ethers.formatEther(balance);
    console.log(balance);
}

fetchAccountBalance();
//51120000455433317711710313

// this is basically how to interact with blockchain;
