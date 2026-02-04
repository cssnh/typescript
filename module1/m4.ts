{
    // spread :
    const bros1 : string[] = ["A","B","C"];
    const bros2 : string[] = ["D","E","F"];
    bros1.push(...bros2);


    const mentors1 = {
        type: "A",
        Dev: "B",
        Next: "C"
    }
    const mentors2 = {
        JS: "A",
        EXPRESS: "B",
        Sql: "C"
    }

    const mentors ={
        ...mentors1,
        ...mentors2
    }


    // Rest
    const greetFriends = (...friends:string[]) =>{
        friends.forEach((frd:string): string=>`cls${frd}`)
    }

}