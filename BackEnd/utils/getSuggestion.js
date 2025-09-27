const suggestions = require('../data/symptomsData.json');

function getSuggestion(symptoms) {
  if (!symptoms || symptoms.length === 0) {
    return suggestions['default'];
  }

  // Sort symptoms for combination match
  const key = symptoms.sort().join('+');
  if (suggestions[key]) {
    return suggestions[key];
  }

  // Check single symptom match
  for (let symptom of symptoms) {
    if (suggestions[symptom]) {
      return suggestions[symptom];
    }
  }

  // Default suggestion
  return suggestions['default'];
}

module.exports = getSuggestion;
