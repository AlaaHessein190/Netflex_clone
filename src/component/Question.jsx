import React, { useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { FaRegWindowMinimize } from "react-icons/fa";
const Question = () => {
      const faqs = [
        {
            question: "What is Netflix",
            answer: " Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!"
        },
        {
            question: "How much does Netflix cost",
            answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from EGP 100 to EGP 240 a month. No extra costs, no contracts."
        },
        {
            question: "Where can I watch",
            answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles. You can also download your favorite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere."
        },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
  return (
    <div className="max-w-2xl mx-auto p-4 py-32" id="faq">
            <h2 className="text-2xl md:text-4xl  font-bold mb-10 text-center">Frequently Asked Questions</h2>
            {faqs.map((faq, index) => (
                <div key={index} className="border-b py-6 ">
                    <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full flex justify-between items-center text-right"
                    >
                        <span className="font-medium">{faq.question}</span>
                        {openIndex === index ? <FaRegWindowMinimize size={20} /> : <FaPlus size={20} />}
                    </button>
                    {openIndex === index && (
                        <p className="mt-2 text-gray-600">{faq.answer}</p>
                    )}
                </div>
            ))}
        </div>
    );
};


export default Question