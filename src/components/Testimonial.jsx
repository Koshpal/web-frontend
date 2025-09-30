import React from 'react';
import './Statistics.css';

const Testimonial = () =>
  React.createElement(
    'section',
    { className: 'feature-section', id: 'testimonial' },
    React.createElement(
      'div',
      { className: 'row', style: { textAlign: 'center' } },
      React.createElement(
        'div',
        { className: 'text', style: { maxWidth: 800, margin: '0 auto' } },
        [
          React.createElement('h4', { className: 'subheading', key: 'h4' }, 'What our customers say'),
          React.createElement(
            'p',
            { key: 'p' },
            '"Koshpal transformed how we track team expenses and manage budgets. Real-time alerts saved us hours each week." – CEO, Startup X'
          ),
        ]
      )
    )
  );

export default Testimonial;




