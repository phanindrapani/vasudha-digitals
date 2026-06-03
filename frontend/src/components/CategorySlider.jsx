function CategorySlider() {

  const categories = [
    "Air Conditioners",
    "Mobiles",
    "Laptops",
    "TVs",
    "Audio",
    "Refrigerators",
  ];

  return (
    <div className="categories">

      {
        categories.map((item, index) => (
          <button key={index}>
            {item}
          </button>
        ))
      }

    </div>
  );
}

export default CategorySlider;