import { useEffect, useState } from "react";
import { getCars, updateCar } from "../api";
import { type Car } from "../types";

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => { load(); }, []);

  const load = async () => {
    const carstemp = await getCars()
    setCars(carstemp==undefined?[]:carstemp);
  }

  const finishRent = async (car: Car) => {
    await updateCar(car.id, {id: car.id, name: car.name, rented: false});
    load();
  };

  return (
    <div className="p-4">
      <h1 className="text-xl">Dostępne samochody</h1>
      <ul>
        {cars.filter(c => !c.rented).map(car => (
          <li key={car.id} className="p-2 my-2">
            {car.name}
          </li>
        ))}
      </ul>

      <h2 className="text-xl mt-6">Wynajęte</h2>
      <ul>
        {cars.filter(c => c.rented).map(car => {
          const overdue = car.endDate && new Date(car.endDate) < new Date();
          return (
            <li key={car.id} className={`my-2 ${overdue ? "text-danger" : ""}`}>
              {car.name} - {car.renter?.name}
              <button onClick={() => finishRent(car)} className="btn btn-light m-2 bg-green-500 px-2">Zakończ</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}