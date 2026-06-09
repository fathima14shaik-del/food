function CategoryBar({
  setCategory,
}) {
  return (
    <div className="categories">

      <button
        onClick={() =>
          setCategory("All")
        }
      >
        All
      </button>

      <button
        onClick={() =>
          setCategory("Biryani")
        }
      >
        Biryani
      </button>

      <button
        onClick={() =>
          setCategory("Pizza")
        }
      >
        Pizza
      </button>

      <button
        onClick={() =>
          setCategory("Burger")
        }
      >
        Burger
      </button>

    </div>
  );
}

export default CategoryBar;