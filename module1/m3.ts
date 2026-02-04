{
    // Function in Ts:

    function Add(a:number,b:number):number{
         return a+b;
    }


    const AddArrow = (a:number,b:number): number => a+b


    const poorUser = {
        name: "Shovan",
        balance: 0,
        addBalance(balance: number):string{
            return `MY new Balance : ${this.balance+balance}`
        }
    }


    const arr: number[] = [1,4,10];
    const newArray = arr.map((ele:number):number=>ele*ele)
}