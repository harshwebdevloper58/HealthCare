import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import CureDescriptions from './CureDescriptions';
import '../css/Cure.css';

export default function Cure() {
  const location = useLocation();

  // Ensure cureKeys is always an array
  const cureKeys = Array.isArray(location.state?.cureMessage)
    ? location.state.cureMessage
    : [location.state?.cureMessage || "default"];

  // Map each key to steps
  const steps = cureKeys.reduce((acc, key) => {
    const mappedSteps = CureDescriptions[key] || CureDescriptions["default"];
    return [...acc, ...mappedSteps];
  }, []);

  // Always add the final doctor step
  steps.push("If needed, go to a doctor for a proper checkup.");

  return (
    <div className="cure-wrapper">
      <div className="cure-box">
        <h2>Your Cure / Suggestion</h2>
        <ol className="cure-steps">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="step-number"></span> {step}
            </li>
          ))}
        </ol>
        <Link to="/" className="back-button">Back to Symptom Checker</Link>
      </div>
    </div>
  );
}
