{
//    utility types
    type Person = {     
        name: string;
        age: number;
        location: string;
        email?: string;
    }

    type Name = Pick<Person, 'name'>;

    type Contact = Omit<Person, 'location'>;

    type Req = Required<Person>;

    type PartialPerson = Partial<Person>;

    type ReadOnlyPerson = Readonly<Person>;


    type MyObj = Record<string,string>
    const obj1: MyObj ={
        a: "hello",
        b: "world",
        c: "dd"
    }


}