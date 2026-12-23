import axios from 'axios'
const baseUrl = '/persons'


const addNamePost = newObject => {

    const request = axios.post(baseUrl, newObject)

    return request.then(response => response.data)
      
    }


const getAll = () => {

const request = axios.get(baseUrl)

return request.then(response => response.data)

    
}

const getSingle = (id) => {

const request = axios.get(`${baseUrl}/${id}`)

return request.then(response => response.data)

    
}

const deleteName = id => {

const request = axios.delete(`${baseUrl}/${id}`)

return request.then(response => response.data)

    
}

const replaceName = (id, newObject) => {

    const request = axios.put(`${baseUrl}/${id}`, newObject)

    return request.then(response => response.data)


}



    export default { addNamePost, getAll, deleteName, getSingle, replaceName }