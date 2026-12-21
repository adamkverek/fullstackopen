import { useState } from 'react'

const App = () => {

  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ])

  const [newName, setNewName] = useState('')

  const handleNameChange = (event) => {
  
  setNewName(event.target.value)
}

  const addName = (event) => {

    const filterPersons = persons.filter(p => p.name === newName)

    if(filterPersons.length > 0) {
      event.preventDefault()
      alert(`${newName} is already added to phonebook`)
    } else {

  event.preventDefault()
  setPersons(persons.concat({ name: newName }))
  setNewName('')

  }
}


  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleNameChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(p => <p key={p.name}>{p.name}</p>)}
    </div>
  )
}

export default App