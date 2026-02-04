{
    // ternary operator
    const age: number = 15;
    const isAdult = age > 18 ? "adult" : "Not Adult"
    console.log(isAdult)

    // nullish coalescing operator:  ->null and undefined
    const isAuthenticated = "";
    const res1 = isAuthenticated ?? 'Guest';
    const res2 = isAuthenticated? isAuthenticated : "Guest"
    console.log({res1}); 
    console.log({res2}); 


    type User = {
        name: string;
        address:{
            city: string;
            road: string;
            presentAdd: string;
            permanentAdd?: string
        }
    }


    const user: User = {
        name: "Shovan",
        address:{
            city: "Ta",
            road: "aa",
            presentAdd:"NN"
        }
    }
    const permanentAdd = user?.address?.permanentAdd ?? "No permanent";
    console.log(permanentAdd);
}