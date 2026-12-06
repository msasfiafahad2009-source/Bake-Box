import { useState } from "react";

const faqs = [
  { id: 1, question: "When do you bake?", answer: "Every Friday night, for Saturday pickup." },
  { id: 2, question: "Do you deliver?", answer: "Yes, across Karachi for Rs 100 (free over Rs 3000)." },
  { id: 3, question: "Can I order a cake?", answer: "Yes. Please order two days early." },
  { id: 4, question: "Is everything halal?", answer: "Yes, 100% halal ingredients." },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "card open" : "card"}>
      <button onClick={() => setOpen(!open)}>
        {open ? "- " : "+ "} {question}
      </button>
      {open && <p>{answer}</p>}
    </div>
  );
}

function FAQ() {
  return (
    <div>
      {faqs.map((item) => (
        <FAQItem key={item.id} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}

export default FAQ;