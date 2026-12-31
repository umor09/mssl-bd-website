export default function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
    </ol>
  )
}
