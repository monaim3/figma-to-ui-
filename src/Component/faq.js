"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer: "Our charges depend on location and service type. Contact us for details.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer: "We aim to send an engineer the same day whenever possible.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer: "Turn off the water supply and call us immediately.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-[1600px] mx-auto p-[70px] ">
      <h2 className="text-2xl lg:text-5xl font-bold text-center py-[70px]">Frequently asked questions</h2>

      <div className="grid md:grid-cols-1 gap-6 lg:w-3xl lg:mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b pb-4 cursor-pointer transition-all"
            onClick={() => toggleFaq(index)}
          >
            <div className="flex justify-between items-center ">
              <h3 className="lg:text-2xl font-semibold leading-none">{faq.question}</h3>
              <span className="text-xl">
               <FaChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                />
              </span>
            </div>
            {openIndex === index && (
              <p className="mt-2 text-gray-600 text-md">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
