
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

  export default List