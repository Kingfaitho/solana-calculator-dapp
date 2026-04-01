import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Mycalculatordapp } from "../target/types/mycalculatordapp";
import { assert } from "chai";

describe("mycalculatordapp", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Mycalculatordapp as Program<Mycalculatordapp>;
  const calculator = anchor.web3.Keypair.generate();

  it("Creates a calculator", async () => {
    await program.methods
      .create("Welcome to my Calculator")
      .accounts({
        calculator: calculator.publicKey,
        user: provider.wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([calculator])
      .rpc();

    const account = await program.account.calculator.fetch(calculator.publicKey);
    assert.ok(account.greeting === "Welcome to my Calculator");
    console.log("Greeting:", account.greeting);
  });

  it("Adds two numbers", async () => {
    await program.methods
      .add(new anchor.BN(3), new anchor.BN(5))
      .accounts({ calculator: calculator.publicKey })
      .rpc();

    const account = await program.account.calculator.fetch(calculator.publicKey);
    assert.ok(account.result.toString() === "8");
    console.log("3 + 5 =", account.result.toString());
  });

  it("Subtracts two numbers", async () => {
    await program.methods
      .subtract(new anchor.BN(10), new anchor.BN(4))
      .accounts({ calculator: calculator.publicKey })
      .rpc();

    const account = await program.account.calculator.fetch(calculator.publicKey);
    assert.ok(account.result.toString() === "6");
    console.log("10 - 4 =", account.result.toString());
  });

  it("Multiplies two numbers", async () => {
    await program.methods
      .multiply(new anchor.BN(3), new anchor.BN(7))
      .accounts({ calculator: calculator.publicKey })
      .rpc();

    const account = await program.account.calculator.fetch(calculator.publicKey);
    assert.ok(account.result.toString() === "21");
    console.log("3 x 7 =", account.result.toString());
  });

  it("Divides two numbers", async () => {
    await program.methods
      .divide(new anchor.BN(10), new anchor.BN(3))
      .accounts({ calculator: calculator.publicKey })
      .rpc();

    const account = await program.account.calculator.fetch(calculator.publicKey);
    assert.ok(account.result.toString() === "3");
    assert.ok(account.reminder.toString() === "1");
    console.log("10 / 3 = ", account.result.toString(), "remainder", account.reminder.toString());
  });

  it("Prevents division by zero", async () => {
    try {
      await program.methods
        .divide(new anchor.BN(10), new anchor.BN(0))
        .accounts({ calculator: calculator.publicKey })
        .rpc();
      assert.fail("Should have thrown an error");
    } catch (err) {
      assert.ok(err.toString().includes("Cannot divide by zero"));
      console.log("Division by zero correctly rejected!");
    }
  });
});
