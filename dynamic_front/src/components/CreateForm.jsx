import { useState } from "react";
import dbService from "../services/db_service"

function CreateForm({ url, attributes, items, setItems }) {
  function handleSubmit(e) {
    e.preventDefault();
    let formData = new FormData(e.currentTarget)
    let reqBody = {}
    attributes.forEach(attribute => reqBody[attribute] = formData.get(attribute))
    dbService.create(url, reqBody)
      .then(result => {
        setItems(items.concat(result.data))
      })
  }

  return (
    <form onSubmit={handleSubmit}>
      {attributes.map((attr, idx) => (
        <div key={attr}>
        <label htmlFor={attr}>{attr}</label>
        <input name={attr}></input>
        </div>))}
      <button type="submit">Submit</button>
    </form>
  )
}

export default CreateForm;