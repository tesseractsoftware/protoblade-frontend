// TEMP (holding page): FAQ shown on the landing page until the MVP launches.
// To revert: delete this file, src/data/holdingFaqs.jsx and
// src/styles/HoldingFAQ.css, remove the <HoldingFAQ /> usage in
// src/LandingPage.jsx and the TEMP FAQ schema in src/entry-server.jsx.
import "../styles/HoldingFAQ.css";

import { FiPlus } from "react-icons/fi";
import { faqs } from "../data/holdingFaqs";

export default function HoldingFAQ() {
  return (
    <section className="landing-info_section holding-faq">
      <div className="landing-info_heading">
        <span className="landing-info_label">FAQ</span>
        <h2 className="landing-info_title">Frequently Asked Questions</h2>
      </div>
      <div className="holding-faq_list">
        {faqs.map(({ question, answer }, index) => (
          <details
            key={question}
            className="holding-faq_item"
            open={index === 0}
          >
            <summary className="holding-faq_question">
              <h3 className="holding-faq_question_text">{question}</h3>
              <FiPlus className="holding-faq_icon" aria-hidden="true" />
            </summary>
            <div className="holding-faq_answer">{answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
