import React from 'react';
import './Notify.css';

const Notify = () => {
  return React.createElement(
    'div',
    { className: 'notify-wrapper' },
    React.createElement(
      'section',
      { className: 'notify-box' },
      [
        // Left Side Content
        React.createElement(
          'div',
          { className: 'notify-left', key: 'left' },
          [
            React.createElement('img', {
              src: 'notify1.png',
              alt: 'Illustration',
              className: 'illustration'
            }),
            React.createElement(
              'h1',
              {},
              'Intelligent Budgeting',
            ),
            React.createElement(
              'p',
              {},
              'Set custom budgets for teams or projects and get instant notifications when limits are approached or exceeded. ',
              'Insights like ',
              '“Your marketing team is on track to save 15% this quarter.”'
            ),
            React.createElement(
              'a',
              { href: '#getintouch' }, 
              
              React.createElement(
              'button',
              {},
              'Request a Demo'
            )
          )
          ]
        ),

        // Right Side Phone Mockup
        React.createElement(
          'div',
          { className: 'notify-right', key: 'right' },
          React.createElement('img', {
            src: 'notify2.png',
            alt: 'Phone Mockups',
            className: 'phones'
          })
        )
      ]
    )
  );
};

export default Notify;
