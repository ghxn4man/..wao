const response = document.getElementById('response');
document.getElementById('yesBtn').addEventListener('click', () => {
  response.textContent = 'That made my day! ♡ Let’s plan something nice.';
});
document.getElementById('maybeBtn').addEventListener('click', () => {
  response.textContent = 'Of course — take your time. No pressure at all. ♡';
});
