# Solana Calculator Dapp

Not the most exciting program ever written. But this is where Solana clicked for me.

I had been building in Rust for a while — CLI tools, algorithms, small utilities. Moving to on-chain programs meant learning a completely different mental model: accounts as state, instructions as functions, PDAs as deterministic addresses only the program controls. This calculator was how I proved I understood that model before moving to more complex programs.

Six tests. All passing. No hand-waving.

## Tests

```
✔ Creates a calculator
✔ Adds two numbers
✔ Subtracts two numbers
✔ Multiplies two numbers
✔ Divides two numbers
✔ Prevents division by zero

6 passing
```

## Stack
- Rust + Anchor 0.32.1
- Solana CLI 3.1.12
- TypeScript + Mocha

## Run it

```bash
git clone https://github.com/Kingfaitho/solana-calculator-dapp
cd solana-calculator-dapp
npm install
anchor test
```

Requires Rust, Solana CLI, and Anchor. Node v20+ recommended.

---

This is part of a series of Solana programs I built — moving from basic on-chain logic through to escrow, staking, and a full-stack crowdfunding dapp deployed on devnet. Each one taught me something the last one did not.
