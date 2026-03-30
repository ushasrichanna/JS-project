document.getElementById('requirementForm').addEventListener('submit', function(e){
  e.preventDefault();

  let requirements = JSON.parse(localStorage.getItem('requirements')) || [];

  const newReq = {
    title: document.getElementById('reqTitle').value,
    description: document.getElementById('reqDesc').value,
    skills: document.getElementById('reqSkills').value,
    experience: parseInt(document.getElementById('reqExp').value)
  };

  requirements.push(newReq);
  localStorage.setItem('requirements', JSON.stringify(requirements));

  alert('Requirement posted successfully!');
  this.reset();
});
