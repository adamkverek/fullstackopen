import { useState } from 'react'
import { useEffect } from 'react'
import List from './components/List'
import Search from './components/Search'
import PersonsForm from './components/PersonsForm'
import personServices from './services/persons'

const App = () => {

  useEffect(() => {
       personServices
          .getAll()
          .then(response => {
            setPersons(response)                  
          })
      }, [])

  const [persons, setPersons] = useState([])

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

    const filterPersons = persons.filter((p) => p.name === newName)

    if (filterPersons.length > 0) {
      event.preventDefault()
      alert(`${newName} is already added to phonebook`)
    } else {
      event.preventDefault()
      personServices
        .addNamePost({ name: newName, number: newNumber })
        .then(response => setPersons(persons.concat(response)))   
    }

    setNewName('')
    setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <Search searchName={searchName} handleSearch={handleSearch} />

      <h3>Add a new</h3>

      <PersonsForm addName={addName} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />

      <h3>Numbers</h3>

      <List persons={persons} searchName={searchName} />
    </div>
  )
}

export default App