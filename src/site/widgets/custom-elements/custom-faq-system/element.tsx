import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import reactToWebComponent from 'react-to-webcomponent';

const FAQWidget = () => {
  const [activeCategory, setActiveCategory] = useState('General');
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = ['General', 'Délai', 'Tariff', 'Command', 'Security'];

  const faqs = [
    { cat: 'General', q: 'What is the traduction certificate?', a: 'It is an official document certifying the accuracy of your translated files.' },
    { cat: 'Tariff', q: 'How is the price calculated?', a: 'Pricing is based on word count, language pair, and document complexity.' },
    { cat: 'Security', q: 'Is my data safe?', a: 'We use industry-standard encryption for all document transfers.' }
  ];

  const filteredFaqs = faqs.filter(f => 
    (f.cat === activeCategory) && 
    f.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-8 bg-white flex flex-col md:flex-row gap-10 font-sans border border-gray-100 shadow-sm">
      {/* Tailwind CDN for instant styling in the Wix Editor */}
      <script src="https://cdn.tailwindcss.com"></script>

      {/* LEFT COLUMN */}
      <div className="w-full md:w-1/3">
        <input 
          type="text" 
          placeholder="Search a question..." 
          className="w-full p-3 border border-gray-200 rounded-lg mb-8 outline-none focus:border-blue-500"
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <h3 className="text-blue-900 font-bold uppercase text-[10px] tracking-widest mb-4">Categories</h3>
        <div className="flex flex-col space-y-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {setActiveCategory(cat); setOpenIndex(null);}}
              className={`text-left px-4 py-3 rounded-md transition-all text-sm ${activeCategory === cat ? 'bg-[#003366] text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="w-full md:w-2/3 border-t border-gray-100">
        {filteredFaqs.length > 0 ? filteredFaqs.map((faq, i) => (
          <div key={i} className="border-b border-gray-100">
            <button 
              className="w-full py-6 flex justify-between items-center text-left text-[#333] font-medium hover:text-blue-700 transition-colors"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="pr-4">{faq.q}</span>
              <span className={`transition-transform duration-300 text-xs ${openIndex === i ? 'rotate-180' : ''}`}>▼</span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
              <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </div>
        )) : (
          <div className="py-20 text-center text-gray-400">No questions found in this category.</div>
        )}
      </div>
    </div>
  );
};

// CRITICAL: This is the part that was missing!
// It tells the browser: "Whenever you see <custom-faq-system>, render this React component."
const CustomElement = reactToWebComponent(FAQWidget, React, ReactDOM as any);
customElements.define('custom-faq-system', CustomElement);

export default CustomElement;