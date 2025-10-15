import { useEffect, useState } from "react";


function ListItem({ item, attributes }) {
  return (
    <li>
      {attributes.map((attribute, i) => `${attribute}: ${item[attribute]}`).join(" | ")}
    </li>
  )
}

function List({ attributes, items }) {
  return (
    <ul>
      {items.map((item, idx) => <ListItem key={idx} item={item} attributes={attributes} />)}
    </ul>
  )
}

export default List;