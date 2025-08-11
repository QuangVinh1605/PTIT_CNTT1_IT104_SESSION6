"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loai cong viec: ${this.type}`);
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary() {
        return 10000000;
    }
}
class PartimeJob extends Job {
    constructor(workingHour) {
        super("Partime");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
const fulltime = new FulltimeJob();
const partime = new PartimeJob(100);
fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary()} VND`);
partime.printType();
console.log(`Luong: ${partime.calculateSalary()} VND`);
