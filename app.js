function estrai(){
let quantita = parseInt(document.getElementById('quantita').value);
let da = parseInt(document.getElementById('da').value);
let a = parseInt(document.getElementById('a').value);

if (da >= a){
  alert('Il campo "Dal numero" deve essere inferiore al campo "Fino al numero". Controlli!');
  return;
}

if (quantita > (a - da + 1)) {
    alert('Il campo "Quantita" deve essere inferiore o uguale al intervallo informato nel campo "Dal numero" fino al campo "Fino al numero". Controlli!');
    return;
  }

let sorteggio = [];
let numero;

for (let i = 0; i < quantita; i++) {
  numero = ottieniNumeroCasuale(da, a);

  while (sorteggio.includes(numero)) {
    numero = ottieniNumeroCasuale(da, a);
  }

  sorteggio.push(numero);
}

let risultato = document.getElementById('risultato');
risultato.innerHTML = `<label class="testo__paragrafo">Numeri estratti: ${sorteggio}</label>`;
modificaPulsante();
}

function ottieniNumeroCasuale(min, mass) {
  return Math.floor(Math.random()* (mass - min + 1)) + min;
}

function modificaPulsante() {
  let pulsante = document.getElementById('btn-ricomincia');
  if (pulsante.classList.contains('container__pulsante-disabilitato')) {
   pulsante.classList.remove('container__pulsante-disabilitato');
   pulsante.classList.add('container__pulsante');
  } else {
    pulsante.classList.remove('container__pulsante');
    pulsante.classList.add('container__pulsante-disabilitato');
  }
}

function ricomincia() {
  document.getElementById('quantita').value = '';
  document.getElementById('da').value = '';
  document.getElementById('a').value = '';
  document.getElementById('risultato').innerHTML = '<label class="testo__paragrafo">Numeri estratti:  nessuno finora</label>';
  modificaPulsante();
}