// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables

const name = "Suhani Arora";
const city = "Toronto";
let visits = 0;
visits += 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places

const places = ["Library", "Cafe", "Park", "Museum", "Bookshop"];
show(`Count: ${places.length}`);
show(`Last: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects

const menuSample = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Croissant", category: "Snacks", price: 3 },
  { title: "Soup", category: "Meals", price: 7 },
  { title: "Tea", category: "Drinks", price: 2 }
];
for (const item of menuSample) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)

function totalPrice(list) {
  let sum = 0;
  for (const item of list) {
    sum += item.price;
  }
  return sum;
}
show(`Total: $${totalPrice(menuSample)}`);

