import List from './List.jsx'
import CreateForm from './CreateForm.jsx'
import { useEffect, useState } from 'react'
import dbService from "../services/db_service"

function Category({ title, url, attributes }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    dbService.getAll(url)
      .then(result => setItems(result.data))
  }, [])

  return (
    <div className="column">
      <h2>{title + "s"}</h2>
      <List attributes={attributes} items={items}/>
      <h2>Add A {title}</h2>
      <CreateForm url={url} attributes={attributes} items={items} setItems={setItems}/>
    </div>
  )
}

export default Category