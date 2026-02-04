{
    // contraints:
    const addCourseToStudent = <T extends { id: number }>(student: T) => {
        return {
            ...student,
            course: "TypeScript"
        }
    }


    const student1 = addCourseToStudent({
        name: "A",
        id: 1,
        age: 20,
        dev: "Frontend"
    })

    const student2 = addCourseToStudent({
        name: "B",
        id: 2,
        age: 22,
        dev: "Backend"
    })

    const student3 = addCourseToStudent({
        name: "C",
        id: 23,
        dev: "Fullstack",
        emni: true
    })






}