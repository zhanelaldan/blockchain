const contractAddress = "PASTE_YOUR_ADDRESS_HERE";

const abi = [
  {
    "inputs":[{"internalType":"string","name":"_note","type":"string"}],
    "name":"setNote",
    "outputs":[],
    "stateMutability":"nonpayable",
    "type":"function"
  },
  {
    "inputs":[],
    "name":"getNote",
    "outputs":[{"internalType":"string","name":"","type":"string"}],
    "stateMutability":"view",
    "type":"function"
  }
];

const provider = new ethers.providers.Web3Provider(window.ethereum, 97);

let signer;
let contract;

provider.send("eth_requestAccounts", []).then(() => {
  provider.listAccounts().then((accounts) => {
    signer = provider.getSigner(accounts[0]);
    contract = new ethers.Contract(contractAddress, abi, signer);
  });
});

async function setNote() {
  const note = document.getElementById("note").value;
  const tx = await contract.setNote(note);
  await tx.wait();
}

async function getNote() {
  const note = await contract.getNote();
  document.getElementById("result").innerText = note;
}
