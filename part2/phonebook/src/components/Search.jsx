
const Search = ({searchName, handleSearch}) => {

   
    return(

        <div>
        Search: <input value={searchName} onChange={handleSearch} />
      </div>
    )
}

export default Search