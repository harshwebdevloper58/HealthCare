import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/SymptomForm.css';

export default function SymptomForm() {
  const [formData, setFormData] = useState({
    diseaseName: '',
    symptoms: [],
    duration: '',
    severity: '',
  });

  const symptomsList = [
    'Fever', 'Cough', 'Headache', 'Stomach Pain', 'Fatigue', 'Vomiting',
    'Diarrhea', 'Shortness of Breath', 'Body Pain'
  ];

  const navigate = useNavigate();

  const handleCheckbox = (symptom) => {
    setFormData(prev => {
      const newSymptoms = prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom];
      return { ...prev, symptoms: newSymptoms };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:10000/symptho', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      // Navigate to /cure and send backend response via state
      navigate('/cure', { state: { cureMessage: data.message } });

    } catch (error) {
      console.error('Error sending data:', error);
      navigate('/cure', { state: { cureMessage: 'Failed to get cure from server.' } });
    }
  };

  return (
    <div className="form-wrapper">
      <form className="symptom-form" onSubmit={handleSubmit}>
        <h2>Symptom Checker</h2>

        <label>
          Disease Name (optional)
          <input
            type="text"
            value={formData.diseaseName}
            onChange={e => setFormData({ ...formData, diseaseName: e.target.value })}
            placeholder="Enter disease name"
          />
        </label>

        <fieldset>
          <legend>Symptoms</legend>
          <div className="symptom-grid">
            {symptomsList.map(symptom => (
              <label key={symptom}>
                <input
                  type="checkbox"
                  checked={formData.symptoms.includes(symptom)}
                  onChange={() => handleCheckbox(symptom)}
                />
                {symptom}
              </label>
            ))}
          </div>
        </fieldset>

        <label>
          Duration (days)
          <input
            type="number"
            min="0"
            value={formData.duration}
            onChange={e => setFormData({ ...formData, duration: e.target.value })}
          />
        </label>

        <label>
          Severity
          <select
            value={formData.severity}
            onChange={e => setFormData({ ...formData, severity: e.target.value })}
          >
            <option value="">Select severity</option>
            <option value="mild">Mild</option>
            <option value="moderate">Moderate</option>
            <option value="severe">Severe</option>
          </select>
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
