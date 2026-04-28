import { useEffect, useState } from "react";
import { getCars, addCar, deleteCar, updateCar } from "../api";
import { type Car } from "../types";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Admin() {
  const [cars, setCars] = useState<Car[]>([]);
  const [name, setName] = useState<string>("");
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [editName, setEditName] = useState("");

  useEffect(() => { load(); }, []);
  const load = async () => {
    const carstemp = await getCars()
    setCars(carstemp==undefined?[]:carstemp);
  }

  const create = async () => {
    await addCar({ name, rented: false });
    setName("");
    load();
  };

  const remove = async (car: Car) => {
    if (car.rented) return alert("Nie można usunąć wynajętego auta");
    await deleteCar(car.id);
    load();
  };
   const edit = (car: Car) => {
    setEditingCar(car);
    setEditName(car.name);
  };
  const saveEdit = async () => {
    if (!editingCar) return;

    await updateCar(editingCar.id, {
      ...editingCar,
      name: editName
    });

    setEditingCar(null);
    setEditName("");
    load();
  };
console.log(cars)
  return (
    <div className="p-4">
      <h1>Admin</h1>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nowe auto" />
      <button onClick={create}>Dodaj</button>
      <h2>Wszystkie samochody</h2>
      {cars.map(car => {
        const overdue = car.endDate && new Date(car.endDate) < new Date();
        return(
          <div key={car.id} className="p-2 my-2 d-flex">
            <h4 className={`d-flex ${overdue?"text-danger":""} align-items-center m-0`}>{car.name}</h4>
            <button onClick={() => edit(car)} className="btn btn-primary m-2 ml-2 bg-red-500 text-white" disabled={car.rented}>Edytuj</button>
            <button onClick={() => remove(car)} className="btn btn-danger m-2 ml-2 bg-red-500 text-white"  disabled={car.rented}>Usuń</button>
          </div>
        )})}
        {editingCar && (
        <div className="border p-3 my-3">
          <h3>Edytuj auto</h3>
          <input
            value={editName}
            onChange={e => setEditName(e.target.value)}
            className="form-control"
          />
          <button onClick={saveEdit} className="btn btn-success mt-2">
            Zapisz
          </button>
          <button
            onClick={() => setEditingCar(null)}
            className="btn btn-secondary mt-2 ms-2"
          >
            Anuluj
          </button>
        </div>
      )}
      <h2>Wynajęte samochody</h2>
      {cars.filter(c=>c.rented).map((car:Car)=>{
        const overdue = car.endDate && new Date(car.endDate) < new Date();
        return(
        <div key={car.id} className={`border border-4 p-2 my-2 ${overdue?"text-danger":""}`}>
          <h4>{car.name}</h4>
          <p className="m-0">Dane wynajmującego: {car.renter ? `${car.renter.name}, ${car.renter.email}` : ""}</p>
          <p className="m-0">Czas wyporzyczenia: {car.startDate + " - " + car.endDate}</p>
        </div>
        )})}
    </div>
  );
}