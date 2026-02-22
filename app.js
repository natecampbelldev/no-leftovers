// grabbing all needed elements for DOM manipulation
const day = document.getElementById("day");
const title = document.querySelector("#title>h2");
const hero = document.querySelector("#title img");
const links = document.querySelectorAll("a");
const stats = document.querySelectorAll(".stat");
const ingList = document.querySelector("ul");
const instList = document.querySelector("ol");
const button = document.getElementById("addComment");
const dialog = document.querySelector("dialog");
const negative = document.getElementById("negative");
const form = document.querySelector("form");
const comments = document.getElementById("comments");

// recipes
const cookbook = [
  {
    title: "Nonna's Marinara",
    times: {
      prep: 5,
      cook: 120,
    },
    ingredients: [
      "2 cans of diced tomatoes",
      "2 Ts olive oil",
      "1 medium onion",
      "3 green peppers",
      "4 ribs celery",
      "2 large carrots",
      "10-12 cloves garlic",
      "12-15 leaves basil",
      "2 Ts tomato paste",
      "2 Ts sugar",
      "1 1/2 Ts salt",
      "black pepper to taste",
    ],
    instructions: [
      "Pour oil into large stock pot, and warm to medium heat.",
      "Chop onion, peppers, celery, carrots, and garlic. Add to large stock pot and cook until onions are translucent (about 5-8 minutes), stirring regularly.",
      "Add tomato paste and cook for 5 minutes.",
      "Open tomatoes and pour into pot. Cook for 20 minutes.",
      "Add basil, salt, sugar, and pepper. Cook for 30 minutes.",
      "Blend with emulsifier until smooth. Cook for 60 minutes.",
      "Serve.",
    ],
    hero: "./assets/marinara-1.webp",
    comments: [
      {
        email: "test@dev.com",
        note: "Just like Nonna used to make. It's perfect!",
      },
    ],
  },
  {
    title: "Cajun Style Jambalaya",
    times: {
      prep: 25,
      cook: 30,
    },
    ingredients: [
      "1 Ts olive oil",
      "2 cups dry rice",
      "1 lb shrimp",
      "1 lb chicken",
      "1/2 lb sausage",
      "1 medium onion",
      "2 bell peppers",
      "5-8 cloves garlic",
      "1 Ts salt",
      "2 ts black pepper",
      "cayenne pepper to taste",
      "cilantro chopped (for topping)",
    ],
    instructions: [
      "Place rice in stock pot and cover with water",
      "Boil for about 20 minutes when rice is cooked, and water is gone. Remove from heat.",
      "Chop onion, garlic, and peppers. Add to large sautee pan with oil and salt and pepper. Cook over medium heat until opions are translucent (about 5 minutes)",
      "Chop chicken and sausage into bite size pieces and sautee until chicken is cooked through (about 10 minutes)",
      "Add contents of sautee pan and cayenne into stock pot and cook over medium heat for 15 minutes to combine all flavors",
      "Serve with sprinkle of cilantro on top.",
    ],
    hero: "./assets/jambalaya-2.webp",
    comments: [
      {
        email: "test@dev.com",
        note: "Love this recipe! Reminds me of Mardi Gras!",
      },
    ],
  },
  {
    title: "Barbeque Meatballs",
    times: {
      prep: 15,
      cook: 60,
    },
    ingredients: [
      "2 lb ground beef",
      "1 1/2 cups bread crumbs",
      "2 eggs",
      "1/2 cup milk",
      "1/4 cup onion (about 1/2 medium)",
      "1 1/2 ts salt",
      "1(18 oz) bottle barbeque sauce",
    ],
    instructions: [
      "Preheat oven to 375 degrees",
      "Finely chop onion",
      "Combine all ingredients into a large bowl",
      "Shape into balls, about 1 inch in diameter. Arrage in 13x9 inch baking pan",
      "Place pan in oven for 25-30 minutes.",
      "Pour barbeque over meatballs and bake for an additional 35 minutes.",
      "Serve",
    ],
    hero: "./assets/meatballs-3.webp",
    comments: [
      {
        email: "test@dev.com",
        note: "Good meatballs, we like to substitute the bbq with Nonna's Marinara.",
      },
    ],
  },
];

// events
// back & next handler
// querySelectorAll has an array, so a forEach is used to add the event to both individually
links.forEach((a) => a.addEventListener("click", changeDisplay));

// dialog handlers
button.addEventListener("click", () => {
  dialog.showModal();
});
negative.addEventListener("click", () => {
  dialog.close();
});

// form submission handler
form.addEventListener("submit", (e) => {
  // no reroute
  e.preventDefault();
  // using FormData object
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  // ensuring the new comment goes to the right object
  switch (title.textContent) {
    case "Barbeque Meatballs":
      cookbook[2].comments.push(data);
      display(2);
      break;
    case "Nonna's Marinara":
      cookbook[0].comments.push(data);
      display(0);
      break;
    default:
      cookbook[1].comments.push(data);
      display(1);
      break;
  }
  // it didn't close automagically...
  dialog.close();
});

// main function for displaying
// takes a number to use as the index of the cookbook array to handle DOM manipulation
function display(n) {
  // title and picture
  title.textContent = cookbook[n].title;
  hero.src = cookbook[n].hero;
  hero.alt = cookbook[n].title;
  // stat box
  // querySelectorAll has an aray
  stats[0].textContent = cookbook[n].times.prep;
  stats[1].textContent = cookbook[n].times.cook;
  stats[2].textContent = cookbook[n].times.prep + cookbook[n].times.cook;
  // ingredients list
  // clear the old info
  ingList.replaceChildren([]);
  // make new items with their content
  cookbook[n].ingredients.map((ing) => {
    const li = document.createElement("li");
    li.textContent = ing;
    ingList.append(li);
  });
  // instructions list
  // clear the old info
  instList.replaceChildren([]);
  // make new items with their content
  cookbook[n].instructions.map((ins) => {
    const li = document.createElement("li");
    li.textContent = ins;
    instList.append(li);
  });
  // comments section
  // clear the old info
  comments.replaceChildren([])
  // make new items with their content
  cookbook[n].comments.map((com) => {
    const div = document.createElement("div");
    const email = document.createElement("h4");
    const note = document.createElement("p");
    email.textContent = com.email;
    note.textContent = com.note;
    // nesting elements
    div.append(email, note);
    comments.append(div);
  });
}
// handler for the next & back buttons
function changeDisplay(e) {
  // to ensure we go to the right page without incurring any errors
  // switch to reduce the number of if statements
  switch (title.textContent) {
    case "Barbeque Meatballs":
      if (e.target.textContent === "⟪") {
        display(1);
        day.textContent = "Today's";
      } else {
        display(2);
        day.textContent = "Tomorrow's";
      }
      break;
    case "Nonna's Marinara":
      if (e.target.textContent === "⟪") {
        display(0);
        day.textContent = "Yesterday's";
      } else {
        display(1);
        day.textContent = "Today's";
      }
      break;
    default:
      if (e.target.textContent === "⟪") {
        display(0);
        day.textContent = "Yesterday's";
      } else {
        display(2);
        day.textContent = "Tomorrow's";
      }
      break;
  }
}
// call to initiate display
display(1);