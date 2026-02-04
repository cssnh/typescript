{
    // destructuring:
    const user = {
        id: 1,
        name:{
            firstName: "Shovan",
            midName: "Hriday",
            lastName: "Saha"
        },
        contactNo: "01938784",
        address:"Dhaka"
    }

    const {name:{midName: middleName}} = user;


    const myFriends : string[] = ["A","B","C","D"];
    const [,,c,] = myFriends;
    const[,b,...rest] = myFriends;

}