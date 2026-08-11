"use client";
import { useState } from "react";

type unitForm = {
  unit: string;
  beds: number;
  rent: number;
  date: string;
};

const SubmitFormPage = () => {
  const [unitForm, setUnitForm] = useState<unitForm>({
    unit: "",
    beds: 0,
    rent: 0,
    date: "",
  });
  const [error, setUnitError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setUnitForm((prevForm) => ({
      ...prevForm,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  return (
    <>
      <div className="max-w-md mx-auto bg-slate-50 rounded-lg border border-slate-200 p-8 m-8">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Unit Number"
            className="text-red-300 border-black border"
            name="unit"
            value={unitForm.unit}
            onChange={(e) => setUnitForm({ ...unitForm, unit: e.target.value })}
          />
          {error && <div className="text-red-400">{error}</div>}
          <input
            type="number"
            placeholder="Rent"
            value={unitForm.rent}
            onChange={(e) =>
              setUnitForm({ ...unitForm, rent: Number(e.target.value) })
            }
          />
          <select
            id="beds-select"
            value={unitForm.beds}
            className="text-red-400"
            type="number"
            onChange={(e) =>
              setUnitForm({ ...unitForm, beds: Number(e.target.value) })
            }
          >
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
          <input
            type="date"
            value={unitForm.date}
            onChange={(e) => setUnitForm({ ...unitForm, date: e.target.value })}
          />
          <button type="submit" className="bg-red-50 ">
            Submit
          </button>
        </form>
      </div>

      <div>Form Data:</div>
      <div>{unitForm.unit}</div>
      <div>{unitForm.beds}</div>
      <div>{unitForm.rent}</div>
      <div>{unitForm.date}</div>
    </>
  );
};

export default SubmitFormPage;
