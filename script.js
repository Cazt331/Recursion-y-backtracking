const gifts = ["Muñeca", "Carro de juguete", "Rompecabezas", "Lego", "Pelota", "Dinosaurio de plástico", "Juego de mesa", "Peluche", "Avión de juguete", "Muñeco de acción"];


function findGift(gifts, giftName, index = 0) {
  // 1. Caso base: Si llegamos al final de la lista sin encontrarlo
  if (index === gifts.length) {
    return `${giftName} no está en la lista.`;
  }

  // 2. Caso base: Si encontramos el regalo en la posición actual

  if (gifts[index].toLowerCase() === giftName.toLowerCase()) {
    return `${gifts[index]} está en la posición ${index}.`;
  }

  //3. Llamada recursiva: Pasamos al siguiente índice
  return findGift(gifts, giftName, index + 1);
}

function handleSearch() {
  const input = document.getElementById("gift-input");
  const resultDiv = document.getElementById("result-message");
  const giftToFind = input.value.trim();

  if (giftToFind === "") {
    resultDiv.innerText = "Por favor, escribe un nombre de regalo.";
    resultDiv.style.color = "#e67e22";
    return;
  }
  const message = findGift(gifts, giftToFind);
  resultDiv.innerText = message;
  // Cambiar color según el resultado
  resultDiv.style.color = message.includes("no está") ? "#e74c3c" : "#27ae60";

  input.value = "";
}
