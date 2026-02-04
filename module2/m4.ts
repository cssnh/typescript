{
    // interface:
    interface Developer<T,Q=null>{
        name: string;
        com: string;
        smart: T;
        Go?: Q
    }


    const d1: Developer<{A: string,Y: string}> = {
        name: "k",
        com: "Y",
        smart:{
            A: "k",
            Y: "a"
        }
    }
    const d2: Developer<{A: string,Y: string},{A: string}> = {
        name: "k",
        com: "Y",
        smart:{
            A: "k",
            Y: "a"
        },
        Go:{
            A: "a"
        }
}

}