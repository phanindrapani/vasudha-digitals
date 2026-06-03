const ProductCard = ({ product }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-xl">

      <img
        src={product.image}
        alt=""
        className="h-60 w-full object-contain"
      />

      <h2 className="text-xl font-semibold mt-4">
        {product.name}
      </h2>

      <p className="text-2xl font-bold mt-2">
        ₹ {product.price}
      </p>

      <p className="text-green-600 font-bold">
        {product.discount}% OFF
      </p>

      <button className="bg-red-600 text-white w-full py-3 rounded mt-5">
        Add To Cart
      </button>

    </div>
  )
}

export default ProductCard