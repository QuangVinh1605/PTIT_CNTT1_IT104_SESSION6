abstract class Job {
    type: string;

    constructor(type: string) {
        this.type = type;
    }

    printType(): void {
        console.log(`Loai cong viec: ${this.type}`);
    }

    abstract calculateSalary(): number;
}

class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }

    calculateSalary(): number {
        return 10000000;
    }
}

class PartimeJob extends Job {
    workingHour: number;

    constructor(workingHour: number) {
        super("Partime");
        this.workingHour = workingHour;
    }

    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

const fulltime = new FulltimeJob();
const partime = new PartimeJob(100);

fulltime.printType();
console.log(`Luong: ${fulltime.calculateSalary()} VND`);

partime.printType();
console.log(`Luong: ${partime.calculateSalary()} VND`);
