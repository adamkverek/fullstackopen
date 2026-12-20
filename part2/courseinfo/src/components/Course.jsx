const Course = ({ course }) => {
  return (
    <div>
      <Header name={course.name} />
      {course.parts.map(p => <Part key={p.id} part={p} />)}
      <p>Total of {course.parts.reduce((sum, p) => sum + p.exercises, 0)} exercises</p>
    </div>
  )
}

const Header = ({ name }) => {
  return <h1>{name}</h1>
}


const Part = ({ part }) => {
  return <p>{part.name} {part.exercises}</p>
}

export default Course