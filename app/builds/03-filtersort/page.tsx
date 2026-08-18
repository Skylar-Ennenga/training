"use client";
import { useState } from "react";

type Unit = {
  id: string;
  unitNumber: string;
  address: string;
  beds: number;
  rent: number;
  status: "occupied" | "vacant" | "notice";
  sqft: number;
};

const UNITS: Unit[] = [
  {
    id: "u1",
    unitNumber: "101",
    address: "412 Dayton St",
    beds: 1,
    rent: 1650,
    status: "occupied",
    sqft: 750,
  },
  {
    id: "u2",
    unitNumber: "102",
    address: "412 Dayton St",
    beds: 2,
    rent: 2100,
    status: "vacant",
    sqft: 900,
  },
  {
    id: "u3",
    unitNumber: "204",
    address: "412 Dayton St",
    beds: 2,
    rent: 2050,
    status: "occupied",
    sqft: 950,
  },
  {
    id: "u4",
    unitNumber: "A",
    address: "88 Sunset Ave",
    beds: 3,
    rent: 2800,
    status: "notice",
    sqft: 1200,
  },
  {
    id: "u5",
    unitNumber: "B",
    address: "88 Sunset Ave",
    beds: 3,
    rent: 2750,
    status: "occupied",
    sqft: 1100,
  },
  {
    id: "u6",
    unitNumber: "310",
    address: "77 Maple Ct",
    beds: 1,
    rent: 1495,
    status: "vacant",
    sqft: 800,
  },
  {
    id: "u7",
    unitNumber: "311",
    address: "77 Maple Ct",
    beds: 1,
    rent: 1525,
    status: "occupied",
    sqft: 850,
  },
  {
    id: "u8",
    unitNumber: "12",
    address: "9 Alder Ln",
    beds: 4,
    rent: 3400,
    status: "occupied",
    sqft: 1500,
  },
];

const FilterSortPage = () => {
  const [search, setSearch] = useState("");
  const [col, setCol] = useState<"beds" | "rent" | "sqft">("rent");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const filtered = UNITS.filter(
    (u) =>
      !search ||
      u.unitNumber.includes(search) ||
      u.address.toLowerCase().includes(search.toLowerCase()),
  );

  const sorted = [...filtered].sort((a, b) => {
    const cmp = a[col] - b[col];
    return sortDir === "asc" ? cmp : -cmp;
  });

  return (
    <>
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Units"
        />
        <button onClick={() => setSortDir(sortDir === "asc" ? "desc" : "asc")}>
          Direction: {sortDir === "asc" ? "Ascending" : "Descending"} {col}
        </button>
      </div>
      {sorted.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Unit #</th>
              <th>Address</th>
              <th onClick={() => setCol("beds")}>Beds</th>
              <th onClick={() => setCol("rent")}>Rent</th>
              <th>Status</th>
              <th onClick={() => setCol("sqft")}>Sq Ft</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((unit) => (
              <tr key={unit.id} className="text-center">
                <td>{unit.unitNumber}</td>
                <td>{unit.address}</td>
                <td>{unit.beds}</td>
                <td>{unit.rent}</td>
                <td>{unit.status}</td>
                <td>{unit.sqft}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No Data to Show</p>
      )}
    </>
  );
};

export default FilterSortPage;
