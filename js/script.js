const h1 = document.querySelector('h1');
h1.addEventListener('click', () => {
    h1.style.color = 'red';
});
const ourbtn = document.querySelector('#ourbtn');
ourbtn.addEventListener('click', () => {
    alert('Button clicked');
    ourbtn.style.color = 'blue';
    ourbtn.style.backgroundColor = 'red';
    ourbtn.style.border = '1px solid black';
    ourbtn.style.padding = '10px';
    ourbtn.style.borderRadius = '5px';
    ourbtn.style.cursor = 'pointer';
    ourbtn.style.transition = 'all 0.3s ease';
});