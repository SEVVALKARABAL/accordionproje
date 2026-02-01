import Accordion from "./components/Accordion";
import faqData from "./data/faqData";

export default function Page() {
  return (
    <main className="container">
      <h1>Sık Sorulan Sorular</h1>

      {faqData.map((item, index) => (
        <Accordion key={index} question={item.question} answer={item.answer} />
      ))}
    </main>
  );
}
