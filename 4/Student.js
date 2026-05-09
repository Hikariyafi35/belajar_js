const students = [
  { name: 'Abdi', score: 80 },
  { name: 'Budi', score: 90 },
  { name: 'Caca', score: 85 }
];

// const studentNames = [];

// for (let i = 0; i < students.length; i++) {
//   studentNames.push(students[i].name);
// }

const studentNames = students.map((students) => `${students.name}`);
console.log(studentNames); // Output yang diharapkan: ["Abdi", "Budi", "Caca"]