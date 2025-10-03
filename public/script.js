const params = new URLSearchParams(window.location.search);
const userId = params.get('user');

if (userId) {
  fetch(`/api/users/${userId}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById('userOutput').innerText = `User: ${data.userId} — ${data.title}`;
    })
    .catch(err => {
      document.getElementById('userOutput').innerText = 'Error fetching user';
    });
} else {
  document.getElementById('userOutput').innerText = 'No user provided';
}
