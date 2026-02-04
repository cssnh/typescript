{
    //getter and setter
  
   
    class BankAccount {
        private accountNumber: string;
        protected balance: number;
        constructor(accountNumber: string, balance: number) {
            this.accountNumber = accountNumber;
            this.balance = balance;
        }
        get getBalance(): number {
            return this.balance;
        }
        set setBalance(amount: number) {
            if (amount >= 0) {
                this.balance = amount;
            } else {
                console.log("Balance cannot be negative");
            }
        }

}

  
    const myAccount = new BankAccount("123456789", 1000);
    myAccount.setBalance = 500;
    console.log(myAccount.getBalance);
}