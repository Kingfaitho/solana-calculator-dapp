use anchor_lang::prelude::*;

declare_id!("EcuzfiB6397deniEEj18zRkYL1hUtEyWAQsJRAdSgQid");

#[program]
pub mod mycalculatordapp {
    use super::*;

    pub fn create(ctx: Context<Create>, init_message: String) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.greeting = init_message;
        Ok(())
    }

    pub fn add(ctx: Context<Addition>, a: i64, b: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = a + b;
        Ok(())
    }

    pub fn subtract(ctx: Context<Subtraction>, a: i64, b: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = a - b;
        Ok(())
    }

    pub fn multiply(ctx: Context<Multiplication>, a: i64, b: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = a * b;
        Ok(())
    }

    pub fn divide(ctx: Context<Division>, a: i64, b: i64) -> Result<()> {
        require!(b != 0, CalculatorError::DivisionByZero);
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = a / b;
        calculator.reminder = a % b;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Create<'info> {
    #[account(init, payer = user, space = 264)]
    pub calculator: Account<'info, Calculator>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Addition<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>,
}

#[derive(Accounts)]
pub struct Subtraction<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>,
}

#[derive(Accounts)]
pub struct Multiplication<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>,
}

#[derive(Accounts)]
pub struct Division<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>,
}

#[account]
pub struct Calculator {
    pub greeting: String,
    pub result: i64,
    pub reminder: i64,
}

#[error_code]
pub enum CalculatorError {
    #[msg("Cannot divide by zero")]
    DivisionByZero,
}
