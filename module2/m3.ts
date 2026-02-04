{
    // generic type:
    type Generic<T> = Array<T>
    const rollNumbers: Generic<number> = [1,2,2,3]
    const mentors: Generic<string> = ["a","b",'c']



    const user:Generic<{name: string,age:number}> = [{
        name: "A",
        age: 100
    },
    {
        name: "B",
        age: 100
    }
]


   type Tuple<P,Q> = [P,Q]
   const tup1:Tuple<string,number>= ["A",10]

}