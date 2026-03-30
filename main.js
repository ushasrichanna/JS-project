// Mock PHP Experts Database
const phpExperts = [
  {id: 1, name: 'usha', skills: 'PHP', experience: 5, location: 'mumbai', email: 'usha@gmail.com'},
  {id: 2, name: 'adithya', skills: 'PHP', experience: 3, location: 'banglore', email: 'adi@gmail.com'},
  {id: 3, name: 'swetha', skills: 'PHP', experience: 7, location: 'hyderabad', email: 'swetha@gmail.com'}
];

// Display experts in container
function displayExperts(containerId, experts) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  experts.forEach(expert => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${expert.name}</h3>
      <p>Skills: ${expert.skills}</p>
      <p>Experience: ${expert.experience} years</p>
      <p>Location: ${expert.location}</p>
    `;
    container.appendChild(card);
  });
}

// Search Function
function searchExperts(inputId, containerId) {
  const keyword = document.getElementById(inputId).value.toLowerCase().trim();
  const container = document.getElementById(containerId);
  if (!container) return;

  const expNumber = parseInt(keyword);

  // Filter experts
  let matchedExperts = phpExperts.filter(expert => {
    const nameMatch = expert.name.toLowerCase().includes(keyword);
    const skillsMatch = expert.skills.toLowerCase().includes(keyword);
    const locationMatch = expert.location.toLowerCase().includes(keyword);
    const expMatch = !isNaN(expNumber) ? expert.experience >= expNumber : false;

    // Include if any match is true
    return nameMatch || skillsMatch || locationMatch || expMatch;
  });

  // Prioritize results
  matchedExperts.sort((a, b) => {
    let aScore = 0, bScore = 0;

    if(a.name.toLowerCase().includes(keyword)) aScore += 3;
    if(a.skills.toLowerCase().includes(keyword)) aScore += 2;
    if(a.location.toLowerCase().includes(keyword)) aScore += 1;
    if(!isNaN(expNumber) && a.experience >= expNumber) aScore += 4;

    if(b.name.toLowerCase().includes(keyword)) bScore += 3;
    if(b.skills.toLowerCase().includes(keyword)) bScore += 2;
    if(b.location.toLowerCase().includes(keyword)) bScore += 1;
    if(!isNaN(expNumber) && b.experience >= expNumber) bScore += 4;

    return bScore - aScore; // Higher score first
  });

  // Display results
  container.innerHTML = '';
  if(matchedExperts.length === 0){
    container.innerHTML = '<p style="text-align:center; color:#555;">No developers found!</p>';
    return;
  }

  matchedExperts.forEach(expert => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${expert.name}</h3>
      <p>Skills: ${expert.skills}</p>
      <p>Experience: ${expert.experience} years</p>
      <p>Location: ${expert.location}</p>
    `;
    container.appendChild(card);
  });
}


// Initialize Home Page
document.addEventListener('DOMContentLoaded', () => {
  displayExperts('expertsContainer', phpExperts);
});
