{
    // function generic:

    type GenericArray<T> = (items: T) => T[]


    const createArray = <T>(items: T): T[] => {
        return [items]
    }
    const result1 = createArray("k");
    const result2 = createArray<{ name: string, age: number }>({ name: "A", age: 100 })




    const createTuple = <X, Y>(x: X, y: Y): [X, Y] => {
        return [x, y]
    }

    const tup1 = createTuple<string, number>("A", 10);
    const tup2 = createTuple<boolean, { name: string }>(true, { name: "B" });



    const addCourseToStudent = <T>(student: T) => {
        return {
            ...student,
            course: "TypeScript"
        }
    }


    const student1 = addCourseToStudent({
        name: "A",
        age: 20,
        dev: "Frontend"
    })

    const student2 = addCourseToStudent({
        name: "B",
        age: 22,
        dev: "Backend"
    })

}