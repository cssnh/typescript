{
    // access modifiers:
    class BankAccount {
        private accountNumber: string;
        protected balance: number;
        constructor(accountNumber: string, balance: number) {
            this.accountNumber = accountNumber;
            this.balance = balance;
        }
        deposit(amount: number): void {
            this.balance += amount;
        }
        withdraw(amount: number): void { 
            if (amount <= this.balance) {
                this.balance -= amount;
            } else {
                console.log("Insufficient balance");
            }       
    }


    
}

    class StudentAcc extends BankAccount {
        constructor(accountNumber: string, balance: number) {
            super(accountNumber, balance);
        }

        test(){
            this.withdraw(100);
            console.log(this.balance);
        }
    }


    const myAccount = new BankAccount("123456789", 1000);
}