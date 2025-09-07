// Animate skill bars on page load
window.addEventListener('load', () => {
  const skills = document.querySelectorAll('.skill-bar-fill');
  skills.forEach(skill => {
    const targetWidth = skill.style.width;
    skill.style.width = '0';
    setTimeout(() => {
      skill.style.width = targetWidth;
    }, 200);
  });
});