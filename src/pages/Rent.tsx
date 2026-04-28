import { useEffect, useState } from "react";
import { getCars, updateCar } from "../api";
import { type Car } from "../types";
import { useNavigate } from "react-router-dom";

export default function Rent() {
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState({ name: "", email: "", carId: 0, endDate: "" });
  const navigate = useNavigate();

  useEffect(() => { load(); }, []);
  const load = async () => {
    const carstemp = await getCars()
    setCars(carstemp==undefined?[]:carstemp);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const car = cars.find(c => Number(c.id) === Number(form.carId));
    //console.log(car,cars,form.carId.toString())
    if (!car) return;
    
    const date = new Date()
    await updateCar(car.id, {
      ...car,
      rented: true,
      renter: { name: form.name, email: form.email },
      startDate: `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`,
      endDate: form.endDate
    });
    //console.log(cars)
    load();
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="w-50 m-auto bg-body-secondary p-3 my-3 rounded">
      <div className="form-group">
        <input className="form-control" placeholder="Imię" onChange={e => setForm({...form, name: e.target.value})} />
      </div>
      <div className="form-group my-2">
        <input className="form-control" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      </div>
      <div className="form-group">
        <select className="form-control" onChange={e => setForm({...form, carId: Number(e.target.value)})}>
          <option value={0}>Wybierz auto</option>
          {cars.filter(c => !c.rented).map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="form-group my-2">
        <input className="form-control" type="date" onChange={e => setForm({...form, endDate: e.target.value})} />
      </div>
      <button className="btn btn-primary">Wypożycz</button>
    </form>
  );
}