import { Keypair,Connection, SystemProgram ,Transaction} from "@solana/web3.js";
const conn = new Connection("http://127.0.0.1:8899");
async function main() {
    const kp = new Keypair();
    const dataAccount = new Keypair();


    const txn = await conn.requestAirdrop(kp.publicKey, 10000000000);
    await conn.confirmTransaction(txn);
    
    const balance = await conn.getBalance(kp.publicKey);
    
    const instruction = SystemProgram.createAccount({
        fromPubkey: kp.publicKey,
        newAccountPubkey: dataAccount.publicKey,
        lamports: 1000000000,
        space: 8,
        programId: SystemProgram.programId,
    });
    
    const tx = new Transaction();
    tx.add(instruction);
    tx.feePayer = kp.publicKey;
    tx.recentBlockhash = (await conn.getRecentBlockhash()).blockhash;
    tx.sign(kp);
    await conn.sendTransaction(tx, [kp,dataAccount]);
    console.log(dataAccount.publicKey.toBase58());

}

main();