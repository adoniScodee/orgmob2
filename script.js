// Simple interactions for the ORG MOBİLYA demo site
document.getElementById('year').textContent = new Date().getFullYear();

function submitForm(e){
  e.preventDefault();
  const form = e.currentTarget;
  const name = form.name.value || 'Ziyaretçi';
  alert(name + ', mesajınız alındı — en kısa sürede dönüş yapacağız (demo).');
  form.reset();
}