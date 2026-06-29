import Student from "../components/Student";

function PropsExample() {
  return (
    <div>
      <h1>Student List</h1>

      <Student
        name="Bhavana"
        course="B.Tech"
        year="4th"
      />

      <Student
        name="Ravi"
        course="B.Sc"
        year="3rd"
      />

      <Student
        name="Priya"
        course="B.Com"
        year="2nd"
      />
    </div>
  );
}

export default PropsExample;