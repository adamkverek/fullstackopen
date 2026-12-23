
  const List = ({ persons, searchName, handleDelete }) => {

    
    
    return (
      (searchName.length === 0) ? (
        <div>
          {persons
            .map(p => (
              <p key={p.name}>{p.name} {p.number} <button onClick={() => handleDelete(p.id)}>DELETE</button></p>
            ))}
        </div>
      ) : (
        <div>
          {persons
            .filter(p => p.name.trim().toLowerCase().includes(searchName.trim().toLowerCase()))
            .map(p => (
              <p key={p.name}>{p.name} {p.number} <button onClick={() => handleDelete(p.id)}>DELETE</button></p>
            ))}
        </div>
      )
    )
  }

  export default List