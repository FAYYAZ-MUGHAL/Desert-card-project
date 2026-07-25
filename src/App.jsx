import Card from "./components/Card";

const App = () => {
  const dessertCards = [
  {
    id: 1,
    image: "data:image/jpeg;base64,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",
    name: "Classic Strawberry Cheesecake",
    description:
      "A rich and creamy cheesecake with a buttery biscuit crust. Finished with fresh strawberries for a luxurious taste.",
    time: "45 mins",
    servings: "6 Servings",
    difficulty: "Medium",
    ingredient1: "Cream Cheese",
    ingredient2: "Strawberries",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    name: "Chocolate Lava Cake",
    description:
      "Soft chocolate sponge with a warm molten center. Perfect for chocolate lovers seeking an indulgent dessert.",
    time: "25 mins",
    servings: "2 Servings",
    difficulty: "Medium",
    ingredient1: "Dark Chocolate",
    ingredient2: "Butter",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777",
    name: "Blueberry Pancake Stack",
    description:
      "Fluffy pancakes layered with fresh blueberries. Served with a drizzle of maple syrup for a delightful breakfast dessert.",
    time: "30 mins",
    servings: "4 Servings",
    difficulty: "Easy",
    ingredient1: "Blueberries",
    ingredient2: "Maple Syrup",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
    name: "Italian Tiramisu",
    description:
      "Classic Italian dessert with coffee-soaked layers. Finished with smooth mascarpone cream and cocoa dusting.",
    time: "35 mins",
    servings: "6 Servings",
    difficulty: "High",
    ingredient1: "Mascarpone",
    ingredient2: "Coffee",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1464306076886-da185f6a9d05",
    name: "French Macarons",
    description:
      "Crispy shells with a soft chewy center. Filled with silky vanilla cream for an elegant finish.",
    time: "60 mins",
    servings: "12 Pieces",
    difficulty: "High",
    ingredient1: "Almond Flour",
    ingredient2: "Vanilla Cream",
  },
  {
    id: 6,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_b3jXFF4u3Dcf3jp6zTz6mq5jpLtL-jmRY3h0oHZznA&s=10",
    name: "Belgian Waffles",
    description:
      "Golden crispy waffles with a fluffy interior. Served with whipped cream for a café-style experience.",
    time: "20 mins",
    servings: "4 Servings",
    difficulty: "Low",
    ingredient1: "Whipped Cream",
    ingredient2: "Honey",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
    name: "Mango Mousse",
    description:
      "Light and airy mousse bursting with tropical mango flavor. A refreshing dessert with a smooth creamy texture.",
    time: "20 mins",
    servings: "4 Servings",
    difficulty: "Low",
     ingredient1: "Mango",
    ingredient2: "Fresh Cream",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1511910849309-0dffb8785146",
    name: "Red Velvet Cupcakes",
    description:
      "Moist red velvet cupcakes topped with silky frosting. Perfect for celebrations and special occasions.",
    time: "40 mins",
    servings: "8 Servings",
    difficulty: "Medium",
    ingredient1: "Cream Cheese",
    ingredient2: "Cocoa",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    name: "Vanilla Ice Cream Sundae",
    description:
      "Creamy vanilla ice cream layered with rich chocolate sauce. Finished with crunchy nuts for extra texture.",
    time: "10 mins",
    servings: "2 Servings",
    difficulty: "Low",
    ingredient1: "Vanilla Ice Cream",
    ingredient2: "Chocolate Syrup",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    name: "Cherry Chocolate Brownie",
    description:
      "Fudgy chocolate brownies topped with sweet cherries. Every bite delivers a rich and satisfying flavor.",
    time: "35 mins",
    servings: "9 Pieces",
    difficulty: "Medium",
    ingredient1: "Dark Chocolate",
    ingredient2: "Cherries",
  },
];
   console.log(dessertCards)
  return (
    
      <div className="parent">
          {dessertCards.map(function(elem){
            return <Card 
            Name={elem.name} 
            Description = {elem.description}
            Image = {elem.image} 
            Time = {elem.time}
            Servings = {elem.servings}
            Difficulty = {elem.difficulty}
            Ingredients1 = {elem.ingredient1}
            Ingredients2 = {elem.ingredient2}
            />;
          })}
      </div>
  )
} 

export default App
