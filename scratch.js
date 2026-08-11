const commitments = [
  {
    id: 1,
    investor: "Alvarez",
    fund: "Growth",
    amount: 250000,
    status: "funded",
  },
  { id: 2, investor: "Chen", fund: "Income", amount: 100000, status: "funded" },
  {
    id: 3,
    investor: "Alvarez",
    fund: "Income",
    amount: 75000,
    status: "pending",
  },
  {
    id: 4,
    investor: "Okafor",
    fund: "Growth",
    amount: 500000,
    status: "funded",
  },
  {
    id: 5,
    investor: "Chen",
    fund: "Growth",
    amount: 125000,
    status: "pending",
  },
  { id: 6, investor: "Whitmore", fund: "Income", amount: 0, status: "funded" },
  { id: 7, investor: "Okafor", fund: "Growth", amount: 50000, status: null },
];

const byStatus = commitments.reduce((acc, c) => {
  acc[c.status] = (acc[c.status] ?? 0) + 1;
  return acc;
}, {});
console.log(byStatus);

const [rows, setRows] = useState([
  { id: 1, name: "Fund I", qty: 2 },
  { id: 2, name: "Fund II", qty: 5 },
]);

function bump(id) {
  const next = rows;
  const row = next.find((r) => r.id === id);
  row.qty += 1;
  setRows(next);
}

function rename(id, newName) {
  const next = rows.map((r) => (r.id === id ? { ...r, name: newName } : r));
  setRows(next);
}
