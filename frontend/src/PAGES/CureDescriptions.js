// Key = cureName / symptom combination, Value = array of steps
const CureDescriptions = {
  "Fever+Body Pain": [
    "Take rest and drink plenty of fluids.",
    "Monitor your temperature twice a day.",
    "If symptoms persist more than 3 days, consult a doctor.",
    "Use home remedies like warm teas or soups for relief."
  ],
  "Cough+Fever": [
    "Stay hydrated and get plenty of rest.",
    "Take warm fluids like tea or soup.",
    "Monitor your symptoms; consult doctor if they worsen."
  ],
  "Stomach Pain+Diarrhea": [
    "Drink plenty of fluids to prevent dehydration.",
    "Eat light meals and avoid oily foods.",
    "Consult a doctor if pain or diarrhea persists."
  ],
  "Fatigue": [
    "Get enough rest and sleep.",
    "Maintain a balanced diet and hydrate well."
  ],
  "Shortness of Breath": [
    "Seek medical attention immediately.",
    "Do not ignore this symptom."
  ],
  "default": [
    "Rest, drink fluids, and observe your symptoms.",
    "Use home remedies if needed."
  ]
};

export default CureDescriptions;
