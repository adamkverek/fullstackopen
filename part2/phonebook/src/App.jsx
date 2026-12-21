import { useState } from 'react'


  const List = ({ persons, searchName }) => {
    return (
      (searchName.length === 0) ? (
        <div>
          {persons
            .map(p => (
              <p key={p.name}>{p.name} {p.number}</p>
            ))}
        </div>
      ) : (
        <div>
          {persons
            .filter(p => p.name.trim().toLowerCase().includes(searchName.trim().toLowerCase()))
            .map(p => (
              <p key={p.name}>{p.name} {p.number}</p>
            ))}
        </div>
      )
    )
  }



const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '722311233' },
  ])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchName, setSearchName] = useState('')

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearch = (event) => {
    setSearchName(event.target.value)
  }

  const addName = (event) => {
    const filterPersons = persons.filter(p => p.name === newName)

    if (filterPersons.length > 0) {
      event.preventDefault()
      alert(`${newName} is already added to phonebook`)
    } else {
      event.preventDefault()
      setPersons(persons.concat({ name: newName, number: newNumber }))
      setNewName('')
      setNewNumber('')
    }
  }


  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleNameChange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={handleNumberChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>
      <div>
        Search: <input value={searchName} onChange={handleSearch} />
      </div>
      <List persons={persons} searchName={searchName} />
    </div>
  )
}

export default App