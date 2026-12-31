document.getElementById('year').textContent = new Date().getFullYear();


document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.getAttribute('data-copy');
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'TERSALIN';
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
      button.textContent = 'TERSALIN';
    }
    window.setTimeout(() => { button.textContent = original; }, 1800);
  });
});
