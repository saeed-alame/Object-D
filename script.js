const user = {
  name: "Saeed",
  age: 17,
  city: "Beirut"
};

const { name, age, city } = user;

document.getElementById("name").textContent = `Name: ${name}`;
document.getElementById("age").textContent = `Age: ${age}`;
document.getElementById("city").textContent = `City: ${city}`;