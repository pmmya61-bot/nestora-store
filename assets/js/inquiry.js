const form = document.querySelector('form');
const picker = form.elements.product;
const feedback = document.querySelector('#feedback');
const requested = new URLSearchParams(location.search).get('product');
for (const p of products) {
  picker.add(new Option(p.model + ' · ' + p.name, p.id, false, p.id === requested));
}
picker.add(new Option('Desk Comfort Set · HM-300 + MW-24', 'desk-set', false, requested === 'desk-set'));
form.oninput = () => { feedback.hidden = true; form.elements.requirements.setCustomValidity(''); };
form.onsubmit = event => {
  event.preventDefault();
  const message = form.elements.requirements;
  if (!message.value.trim()) {
    message.setCustomValidity('Please describe your requirements.');
    message.reportValidity();
    return;
  }
  feedback.textContent = 'Thank you for your inquiry. This is a portfolio demo. No information has been sent or stored.';
  feedback.hidden = false;
  feedback.scrollIntoView({block:'nearest'});
};
