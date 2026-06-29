function Student({ name, course, year }) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
      <hr />
    </div>
  );
}

export default Student;