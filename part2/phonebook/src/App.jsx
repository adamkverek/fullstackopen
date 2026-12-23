import { useState, useEffect } from 'react'
import List from './components/List'
import Search from './components/Search'
import PersonsForm from './components/PersonsForm'
import personServices from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchName, setSearchName] = useState('')

  useEffect(() => {
    personServices
      .getAll()
      .then(response => {
        setPersons(response)
      })
  }, [])

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearch = (event) => {
    setSearchName(event.target.value)
  }

  const addName = async (event) => {
    event.preventDefault()

    const filterPersons = persons.find(p => p.name === newName)

    if (filterPersons && filterPersons.number !== newNumber) {
      const confirmRewrite = await confirm(
        `${newName} is already added to the phonebook. Replace the old number with a new one?`
      )

      if (confirmRewrite) {
        personServices
          .replaceName(filterPersons.id, { name: newName, number: newNumber, id: filterPersons.id })
          .then(response => {
            setPersons(persons.map(p => (p.id === response.id ? response : p)))
          })
      }
    } else if (filterPersons && filterPersons.number === newNumber) {
      alert(`${newName} is already added to the phonebook with this number.`)
    } else {
      personServices
        .addNamePost({ name: newName, number: newNumber })
        .then(response => {
          setPersons(persons.concat(response))
        })
    }

    setNewName('')
    setNewNumber('')
  }

  const handleDelete = (id) => {
    if (confirm('Do you really want to delete this person?')) {
      personServices
        .deleteName(id)
        .then(() => {
          setPersons(persons.filter(p => p.id !== id))
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <Search searchName={searchName} handleSearch={handleSearch} />

      <h3>Add a new</h3>

      <PersonsForm
        addName={addName}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>

      <List persons={persons} searchName={searchName} handleDelete={handleDelete} />
    </div>
  )
}

export default App