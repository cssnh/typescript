{
    // interface:
    type User1 = {
        name: string;
        age: number;
    }

    type UserRole1 = User1 & {role: string}

    interface User2{
        name: string;
        age: number;
    }

    interface UserRole2  extends User2 {role: string}

    interface Roll {
        [index: number]: number
    }


    interface Add{
        (a: number,b:number): number
    }


}