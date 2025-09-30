import React from 'react';
import './Planer.css';

const WhyKoshpal = () => {
  return React.createElement(
    'section',
    { className: 'smart-finance-section why-koshpal', id: 'why-koshpal' },
    [
      React.createElement(
        'h1',
        { className: 'main-heading', key: 'heading' },
        'Why Koshpal'
      ),
      React.createElement(
        'div',
        { className: 'info-cards', key: 'cards' },
        [
          React.createElement(
            'div',
            { className: 'box-card green', key: 'card1' },
            [
              React.createElement('h3', {}, 'Trusted by startups, SMEs, and enterprises'),
              React.createElement('p', {}, 'Scales with your team, from first hire to multiple departments.')
            ]
          ),
          React.createElement(
            'div',
            { className: 'box-card pink', key: 'card2' },
            [
              React.createElement('h3', {}, 'Simplifies complex finance for everyone'),
              React.createElement('p', {}, 'No accounting degree required—clear dashboards and automation.')
            ]
          ),
          React.createElement(
            'div',
            { className: 'box-card orange', key: 'card3' },
            [
              React.createElement('h3', {}, 'Built to scale'),
              React.createElement('p', {}, 'From solo owners to multi-department corporations, permissions keep control.')
            ]
          )
        ]
      )
    ]
  );
};

export default WhyKoshpal;



