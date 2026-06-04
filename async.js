const studentDatabase = [
    {
        id: "034587",
        firstName: "Sicelo",
        lastName: "Sambo",
        email: "sambo@gmail.com",
        course: "ADPR20",
        age: 12
    },
    {
        id: "034588",
        firstName: "Vutlhari",
        lastName: "Maswanganyi",
        email: "vutlhari@gmail.com",
        course: "CS112",
        age:  22
    },
    {
        id: "034589",
        firstName: "Tumi",
        lastName: "Motsepa",
        email: "tumi@gmail.com",
        course: "IT56",
        age: 24
    },
    {
        id: "034590",
        firstName: "Mpho",
        lastName: "Masola",
        email: ",mpho@gmail.com",
        course: "IT56",
        age: 22
    },
    {
        id: "034591",
        firstName: "Ntsako",
        lastName: "Maswanganyi",
        email: "ntsako@gmail.com",
        course: "DBMS101",
        age: 18
    }
];

function synchronousExecution(){


    console.log("Step 1 -The function is starting");
    console.log("Step 2 -The process is in action");
    console.log("Step 3- The function reached the final stage");
}

function getStudents(){

        setTimeout(()=>{
           console.log(studentDatabase)
    },3000);

}
