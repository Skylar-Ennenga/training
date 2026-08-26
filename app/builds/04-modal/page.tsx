"use client";
import { useState } from "react";

type Properties = [id: string, name: string, address: string, units: number];
const properties = [
  {
    id: "p-1041",
    name: "Cedar Court",
    address: "1041 Cedar Ave, Edmonds, WA 98020",
    units: 24,
  },
  {
    id: "p-2287",
    name: "Harborview Flats",
    address: "2287 Sunset Way, Edmonds, WA 98020",
    units: 8,
  },
  {
    id: "p-0356",
    name: "Alder Ridge",
    address: "356 196th St SW, Lynnwood, WA 98036",
    units: 42,
  },
  {
    id: "p-1198",
    name: "Maple Line",
    address: "1198 Olympic View Dr, Edmonds, WA 98020",
    units: 16,
  },
  {
    id: "p-4402",
    name: "Pine & 5th",
    address: "4402 5th Ave S, Seattle, WA 98108",
    units: 61,
  },
  {
    id: "p-0873",
    name: "Stillwater Row",
    address: "873 Beverly Park Rd, Lynnwood, WA 98087",
    units: 12,
  },
];

const ModalPage = () => {
  const [deleteModal, setDeleteModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);

  function HandleClick(id: string) {
    setDeleteModal(true);
    DeleteModal(id);
  }

  return (
    <>
      <table>
        <thead>
          <th>Id</th>
          <th>Name</th>
          <th>Address</th>
          <th>Units</th>
          <th>Options</th>
        </thead>
        <tbody>
          {properties.map((unit) => (
            <tr key={unit.id}>
              <td>{unit.id}</td>
              <td>{unit.name}</td>
              <td>{unit.address}</td>
              <td>
                <button>View</button>{" "}
                <button onClick={() => HandleClick(unit.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
const DeleteModal = (id: string) => {
  return (
    <>
      <p>Are you Sure you want to delete UNit {id}</p>
      <button></button>
    </>
  );
};
