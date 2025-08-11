"use strict";
class Vehicle {
    constructor() {
        this.speed = 0;
    }
    speedUp(value) {
        this.speed += value;
        console.log(`Tăng tốc ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(value) {
        this.speed -= value;
        if (this.speed < 0)
            this.speed = 0;
        console.log(`Giảm tốc ${value} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Xe đã dừng. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(50);
myVehicle.slowDown(20);
myVehicle.stop();
