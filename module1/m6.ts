{
    // type alias:
    type TStudent = {
        name: string;
        address: string;
        email?: string;
    }

    const student1:TStudent = {
       name: "Shovan",
       address: "Tangail",
       email: "Shovan@hotmail.com"
    }


    type TUserName =  string;
    const userName: TUserName = "cssnh";


    type TAdd = (a:number,b:number) => number;
    const add:TAdd = (a,b) => a+b;
}