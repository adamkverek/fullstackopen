const App = () => {
  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        { name: 'Fundamentals of React', exercises: 10, id: 1 },
        { name: 'Using props to pass data', exercises: 7, id: 2 },
        { name: 'State of a component', exercises: 14, id: 3 },
        { name: 'Redux', exercises: 11, id: 4 }
      ]
    },
    {
      name: 'Node.js',
      id: 2,
      parts: [
        { name: 'Routing', exercises: 3, id: 1 },
        { name: 'Middlewares', exercises: 7, id: 2 }
      ]
    }
  ]

  return <Courses courses={courses} />
}


const Courses = ({ courses }) => {
  return (
    <div>
      {courses.map(c => <Course key={c.id} course={c} />)}
    </div>
  )
}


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

export default App