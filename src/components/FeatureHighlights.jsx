import React from "react";
import "./Statistics.css";

const cards = [
  {
    title: "Real-Time Transaction Tracking",
    text: "See every payment and transfer as it happens.",
  },
  {
    title: "Smart Budget Allocation",
    text: "Set budgets, get instant alerts, prevent overspending.",
  },
  {
    title: "Custom Reports & Analytics",
    text: "Simplify accounting with clear, downloadable reports.",
  },
  {
    title: "Team Collaboration",
    text: "Assign roles, monitor approvals, and manage company spend.",
  },
];

const FeatureHighlights = () => {
  return React.createElement(
    "section",
    { className: "feature-section", id: "features" },
    React.createElement("div", { className: "bento-grid" }, [
      React.createElement("div", { key: 0, className: "bento-card bento-1" }, [
        React.createElement(
          "h3",
          { className: "bento-title", key: "h3-0" },
          cards[0].title
        ),
        React.createElement(
          "p",
          { className: "bento-text", key: "p-0" },
          cards[0].text
        ),
      ]),
      React.createElement("div", { key: 1, className: "bento-card bento-2" }, [
        React.createElement(
          "h3",
          { className: "bento-title", key: "h3-1" },
          cards[1].title
        ),
        React.createElement(
          "p",
          { className: "bento-text", key: "p-1" },
          cards[1].text
        ),
      ]),
      React.createElement("div", { key: 2, className: "bento-card bento-3" }, [
        React.createElement(
          "h3",
          { className: "bento-title", key: "h3-2" },
          cards[2].title
        ),
        React.createElement(
          "p",
          { className: "bento-text", key: "p-2" },
          cards[2].text
        ),
      ]),
      React.createElement("div", { key: 3, className: "bento-card bento-4" }, [
        React.createElement(
          "h3",
          { className: "bento-title", key: "h3-3" },
          cards[3].title
        ),
        React.createElement(
          "p",
          { className: "bento-text", key: "p-3" },
          cards[3].text
        ),
      ]),
    ])
  );
};

export default FeatureHighlights;
