'use client';

import { useState } from 'react';

const Tabs = ({ children, tabs }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex gap-4" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                ${activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}
                whitespace-nowrap border-b-2 py-3 px-4 text-base font-medium
              `}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-8">
        {children.map((child) =>
          activeTab === child.props.id ? <div key={child.props.id}>{child}</div> : null
        )}
      </div>
    </div>
  );
};

export default Tabs;
