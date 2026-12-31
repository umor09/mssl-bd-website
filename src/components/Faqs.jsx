export default function Faqs({ items }) {
  return (
    <dl className="faqs">
      {items.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}
    </dl>
  )
}
