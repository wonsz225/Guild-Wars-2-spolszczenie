'use strict';
if (location.protocol === 'file:') {
  for (const a of document.querySelectorAll('#pobierz,.pakiet')) {
    a.href = '../GW2-PL-2.1.zip';
  }
}
const kopiuj = document.querySelector('#kopiuj');
kopiuj.hidden = false;
kopiuj.addEventListener('click', async () => {
  const tekst = document.querySelector('#miejsce');
  const status = document.querySelector('#status');
  try {
    await navigator.clipboard.writeText(tekst.textContent);
    status.textContent = 'Skopiowano ścieżkę.';
  } catch {
    const zakres = document.createRange();
    zakres.selectNodeContents(tekst);
    const zaznaczenie = window.getSelection();
    zaznaczenie.removeAllRanges();
    zaznaczenie.addRange(zakres);
    status.textContent = 'Ścieżka zaznaczona. Naciśnij Ctrl+C.';
  }
});
