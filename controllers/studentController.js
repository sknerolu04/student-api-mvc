let students = [
  { id: 1, name: "Rahul", age: 20 },
  { id: 2, name: "Ananya", age: 21 }
];

exports.getStudents = (req, res) => {
  res.json(students);
};

exports.addStudent = (req, res) => {
  const { name, age } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age
  };

  students.push(newStudent);

  res.status(201).json(newStudent);
};

exports.deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(student => student.id !== id);

  res.json({ message: "Student deleted" });
};