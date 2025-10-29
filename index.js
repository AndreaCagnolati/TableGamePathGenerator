function generaOrdineBilanciato(){
    const tipi = [
        {tipo: "quiz", qty: 7},
        {tipo: "sfida", qty: 8},
        {tipo: "sfortuna", qty: 5},
        {tipo: "bonus", qty: 5},
        {tipo: "speciale", qty: 5}
    ];

    const totale = 30;
    const posizioniSfortuna = [1, 7, 13, 19, 25];
    const posizioniBonus = [6, 12, 18, 24, 29];
    const posizioniSpeciale = [30];


    const ordine = new Array(totale).fill(null);

    for (const pos of posizioniSfortuna) ordine[pos - 1] = "sfortuna";
    for (const pos of posizioniBonus) ordine[pos - 1] = "bonus";
    for (const pos of posizioniSpeciale) ordine[pos - 1] = "speciale";

    tipi.find(t => t.tipo === "sfortuna").qty -= posizioniSfortuna.length;
    tipi.find(t => t.tipo === "bonus").qty -= posizioniBonus.length;
    tipi.find(t => t.tipo === "speciale").qty -= posizioniSpeciale.length;

    let domandeRimanenti = [];
    for (const { tipo, qty } of tipi) {
        if (qty > 0) domandeRimanenti.push(...Array(qty).fill(tipo));
    }

    const libere = [];
    for (let i = 0; i < totale; i++) {
        if (ordine[i] === null) libere.push(i);
    }

    const MAX_CONSECUTIVI = 3; 

    const mischia = arr => {
        for(let i = arr.length -1; i > 0; i--){
            const j = Math.floor(Math.random() * (i+1));
            [arr[i], arr[j]] =[arr[j], arr[i]]; 
        }
        return arr;
    };

    const valido = seq => {
        let cont = 1;
        for (let i = 1; i < seq.length; i++) {
            if (seq[i] === seq[i - 1]) cont++;
            else cont = 1;
            if (cont > MAX_CONSECUTIVI) return false;
        }
        return true;
    };
    
    do{
        mischia(domandeRimanenti);
        libere.forEach((pos, idx) => {
            ordine[pos] = domandeRimanenti[idx];
        });
    }while(!valido(ordine));

    return ordine;
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('genera');
  const output = document.getElementById('ordine');

  btn.addEventListener('click', () => {
    const ordine = generaOrdineBilanciato();
    output.textContent = ordine.join(' ');
  });
});


