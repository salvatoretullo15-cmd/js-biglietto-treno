console.log("it works");

/*
Il programma dovrà chiedere all'utente il numero 
di chilometri che vuole percorrere e l'età del passeggero.

Sulla base di queste informazioni dovrà calcolare
il prezzo totale del viaggio, secondo queste regole:

il prezzo del biglietto è definito in base ai km (0.21 € al km),
va applicato uno sconto del 20% per i minorenni,
va applicato uno sconto del 40% per gli over 65.,
L'output del prezzo finale va messo fuori in forma umana 
(con massimo due decimali, per indicare centesimi sul prezzo). 
Questo richiederà un minimo di ricerca.,
*/

//100km, 10 anni => prezzo corretto:  €16.80,
//100km, 70 anni => prezzo corretto: €12.60

//tools: 1.const/let 2.prompt 3.if/else 4.relational operators

//1. data collection

//Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere

const km_number= Number(prompt("type the km"))

//Il programma dovrà chiedere all'utente l'età del passeggero

const passenger_age= Number(prompt("type the passenger age"))

//il prezzo del biglietto è definito in base ai km (0.21 € al km)

const price_km= 0.21;
console.log(km_number,passenger_age,price_km);

//creare variabile per sconto 20% 0.2 (0.8)
//creare variabile per sconto 40% 0.4 (0.6)

let discount;

//2. elaboration
//calcolare il prezzo totale del viaggio 

let ticket_price = price_km * km_number;
console.log(ticket_price);

//controllare se l'eta del passegero sia inferiore a 18 anni 

if (passenger_age <= 18) {
    //in caso applicare sconto del 20%
   
    let discount_amount=ticket_price * 0.2;
    console.log(ticket_price*0.2);//sconto
    ticket_price=ticket_price-discount_amount
   
    //controllare se l'eta del passegero sia superiore o uguale a 65 anni 
} else if (passenger_age >= 65) {
    //in caso applicare sconto del 40%
    
    console.log(ticket_price*0.4);
    let discount_amount=ticket_price * 0.4;
    console.log(ticket_price*0.4);//sconto
    ticket_price=ticket_price-discount_amount;

}

//altrimenti prezzo base


//3. output
//L'output del prezzo finale va messo fuori in forma umana 
//(con massimo due decimali, per indicare centesimi sul prezzo)

console.log(`the ticket cost:${ticket_price.toFixed(2)}`);
