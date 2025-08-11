
interface ChangeSpeed {
    speedUp(value: number): void;
    slowDown(value: number): void;
    stop(): void;                 
}

class Vehicle implements ChangeSpeed {
    private speed: number;

    constructor() {
        this.speed = 0;
    }

    speedUp(value: number): void {
        this.speed += value;
        console.log(`Tăng tốc ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    slowDown(value: number): void {
        this.speed -= value;
        if (this.speed < 0) this.speed = 0;
        console.log(`Giảm tốc ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    stop(): void {
        this.speed = 0;
        console.log(`Xe đã dừng. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

const myVehicle = new Vehicle();

myVehicle.speedUp(50);
myVehicle.slowDown(20);
myVehicle.stop();
