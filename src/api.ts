import { type Car } from "./types";

const API = "http://localhost:3000/cars";

export const getCars = async ()=>{
    try {
        const response = await fetch(API);
        if(!response.ok)
            console.log('Handling request error');
        else {
            const data:Car[] = await response.json();
            //console.log(data);
            return data
        }
    } catch(e) {
        console.log('Handling rejected promise error')
    }
}

export const addCar = async (car: Partial<Car>) =>
  fetch(API, {
    method: "POST",
    body: JSON.stringify(car),
    headers: { "Content-Type": "application/json" }
  });

export const updateCar = async (id: number, car: Car) =>
  fetch(`${API}/${id}`, {
    method: "PUT",
    body: JSON.stringify(car),
    headers: { "Content-Type": "application/json" }
  });

export const deleteCar = async (id: number) =>
  fetch(`${API}/${id}`, { method: "DELETE" });