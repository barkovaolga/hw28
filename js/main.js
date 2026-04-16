let car = {
  manufacturer: "Toyota",
  model: "Camry",
  year: 2020,
  avgSpeed: 80, // км/год
  fuelTank: 60, // л
  fuelConsumption: 8, // л на 100 км
  drivers: [],

  // 1. Вивід інформації
  showInfo() {
    console.log(`Виробник: ${this.manufacturer}`);
    console.log(`Модель: ${this.model}`);
    console.log(`Рік: ${this.year}`);
    console.log(`Середня швидкість: ${this.avgSpeed} км/год`);
    console.log(`Бак: ${this.fuelTank} л`);
    console.log(`Витрата: ${this.fuelConsumption} л/100км`);
    console.log(`Водії: ${this.drivers.join(", ")}`);
  },

  // 2. Додати водія
  addDriver(name) {
    this.drivers.push(name);
  },

  // 3. Перевірка водія
  hasDriver(name) {
    return this.drivers.includes(name);
  },

  // 4. Розрахунок часу і палива
  calculateTrip(distance) {
    let time = distance / this.avgSpeed;

    // додаємо перерви (кожні 4 години +1 година)
    let breaks = Math.floor(time / 4);
    let totalTime = time + breaks;

    let fuelNeeded = (distance / 100) * this.fuelConsumption;

    return {
      time: totalTime,
      fuel: fuelNeeded,
    };
  },
};
car.addDriver("Олег");
car.addDriver("Анна");
car.showInfo();

console.log(car.hasDriver("Олег")); // true
console.log(car.hasDriver("Іван")); // false

let trip = car.calculateTrip(500);

console.log(`Час у дорозі: ${trip.time} год`);
console.log(`Палива потрібно: ${trip.fuel} л`);
