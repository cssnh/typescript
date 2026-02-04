{
    // Union types:
    type TFront = "Dev" | "GoodDev";
    type TFull  = "Full" | "GoodFull";
    type TDev =  TFront | TFull;
    
    type TUser = {
        name: string;
        email : string;
        gender: 'male' | 'female'
    }


    type TA = {
        skills: string[];
        designation1: "Front"
    }

    type TB = {
        skills: string[];
        designation2: "Full"
    }

    type TC = TA & TB;
    const user:TC ={
        skills:["A","b"],
        designation1:"Front",
        designation2: "Full"
    } 

}