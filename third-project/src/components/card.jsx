const Card = ({ image, title, description, price }) => {
  return (
    <div className="w-100 rounded-b-xl   shadow-2xl p-5 bg-transparent ">
      <div className="bg-transparent">
        <img className=" " src={image} alt="Mens T-Shirt" />
      </div>

      <h1 className="text-2xl font-bold text-rose-700 hover:font-extrabold">
        {title}
      </h1>
      <p className="mt-5 mb-5">{description}</p>
      <div className="grid grid-cols-3 gap-2">
        <p className="text-blue-900 hover:font-bold">{price}</p>
        <button className=" bg-black hover:font-bold text-white p-1 rounded-2xl hover:text-blue-200 cursor-pointer">
          Buy
        </button>
        <button className=" bg-black hover:font-bold text-white p-1 rounded-2xl hover:text-blue-200 cursor-pointer">
          Add to Cart
        </button>
      </div>
    </div>
  );
};
export default Card;
