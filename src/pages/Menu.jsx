import { useState } from "react";

import { foods } from "../data/foodData";

import FoodCard from "../components/FoodCard";

import SearchBar from "../components/SearchBar";

import CategoryBar from "../components/CategoryBar";

function Menu() {

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const filteredFoods =
    foods.filter((food) => {

      const searchMatch =
        food.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const categoryMatch =
        category === "All"
          ? true
          : food.category ===
            category;

      return (
        searchMatch &&
        categoryMatch
      );
    });

  return (
    <div className="container">

      <h1>Food Menu</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryBar
        setCategory={
          setCategory
        }
      />

      <div className="grid">

        {filteredFoods.map(
          (food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          )
        )}

      </div>

    </div>
  );
}

export default Menu;