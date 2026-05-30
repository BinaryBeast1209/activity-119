const generateConceptButton = document.getElementById('generate-concept');
const outputPanel = document.getElementById('output-panel');

generateConceptButton.addEventListener('click', async () => {
  const concept = await generateSneakerConcept();
  const image = await generateImage(concept);
  outputPanel.innerHTML = `<p>${concept}</p><img src='${image}'/>`;
});

async function generateSneakerConcept() {
  // Call AI API to generate sneaker concept
  const response = await fetch('https://api.sole.ai/concept');
  const concept = await response.text();
  return concept;
}

async function generateImage(concept) {
  // Call AI API to generate photorealistic image
  const response = await fetch('https://api.sole.ai/image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ concept: concept })
  });
  const imageData = await response.blob();
  const image = URL.createObjectURL(imageData);
  return image;
}