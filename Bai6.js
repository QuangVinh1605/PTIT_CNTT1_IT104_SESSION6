"use strict";
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    addStudent(student) {
        this.students.push(student);
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("khong co hoc sinh nao trong lop");
        }
        else {
            console.log("danh sach hoc sinh:");
            this.students.forEach(s => {
                console.log(`ID: ${s.getId()} - Name: ${s.getName()}`);
            });
        }
    }
    filterStudent(id) {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(id) {
        const index = allStudents.findIndex(s => s.getId() === id);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        }
        else {
            console.log(`khong tim thay hoc sinh ID: ${id}`);
        }
    }
}
allStudents.push(new Student(1, "Vinh"));
allStudents.push(new Student(2, "Thanh"));
allStudents.push(new Student(3, "Hung"));
allStudents.push(new Student(4, "Viet"));
allStudents.push(new Student(5, "Hung"));
allStudents.push(new Student(6, "CCat "));
const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("lop A");
classA.showStudents();
console.log("lop B");
classB.showStudents();
console.log("con lai");
console.log(allStudents);
