import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';
import './Statistics.css';


const Statistics = () => {
  const [scrollDir, setScrollDir] = useState('down');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDir(currentScrollY > lastScrollY.current ? 'down' : 'up');
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rows = [
    {
      key: 'block1',
      heading: 'Real-Time Transaction Tracking',
      subheading: 'See every payment and transfer as it happens',
      paragraph:
        'Monitor company-wide inflows and outflows instantly with live updates and smart anomaly alerts.',
      linkText: 'Request a demo →',
      imageSrc: 'Statistics1.png',
      imageAlt: 'Live transactions',
      reverse: false,
    },
    {
      key: 'block2',
      heading: 'Smart Budget Allocation',
      subheading: 'Set budgets, get instant alerts, prevent overspending',
      paragraph:
        'Create budgets per team or project and receive proactive notifications as limits are approached.',
      linkText: 'Explore features →',
      imageSrc: 'Statistics2.png',
      imageAlt: 'Budgeting',
      reverse: true,
    },
    {
      key: 'block3',
      heading: 'Custom Reports & Analytics',
      subheading: 'Clear, downloadable reports for accounting',
      paragraph:
        'Generate daily, weekly, or monthly reports with visual charts and export options for your finance stack.',
      linkText: 'See it in action →',
      imageSrc: 'Statistics3.png',
      imageAlt: 'Reports and analytics',
      reverse: false,
    },
  ];

  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);

  const inView1 = useInView(ref1, { once: false });
  const inView2 = useInView(ref2, { once: false });
  const inView3 = useInView(ref3, { once: false });

  const refs = [ref1, ref2, ref3];
  const inViews = [inView1, inView2, inView3];

  return (
    <section className="feature-section" id= 'statistics' >
      {rows.map((row, index) => {
        const inView = inViews[index];
        const key = row.key;

        // ✅ Define animation direction block-by-block
        let animationX = 0;
        if (key === 'block1' || key === 'block3') {
          animationX = scrollDir === 'down' ? 100 : -100;
        } else if (key === 'block2') {
          animationX = scrollDir === 'down' ? -100 : 100;
        }

        // ✅ Delay: Block 1 (more), Block 3 (less)
        let delay = 0.5;
        if (key === 'block1') delay = 0.7;
        if (key === 'block3') delay = 0.2;

        return (
          <Motion.div
            ref={refs[index]}
            key={key}
            className={
              row.reverse
                ? 'row second reverse'
                : key === 'block2'
                ? 'row second'
                : 'row'
            }
            initial={{ opacity: 0, x: animationX }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: animationX }}
            transition={{ duration: 1, delay }}
          >
            <div className="text">
              <h4 className="subheading">{row.subheading}</h4>
              <h2 className="heading">{row.heading}</h2>
              <p>{row.paragraph}</p>
              <a href="#" className="link">{row.linkText}</a>
            </div>
            <div className="image">
              <img src={row.imageSrc} alt={row.imageAlt} />
            </div>
          </Motion.div>
        );
      })}
    </section>
  );
};

export default Statistics;
