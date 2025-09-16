import { useEffect, useState } from "react";

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const productResponse = await fetch("https://fakestoreapi.com/products");

      if (productResponse.ok) {
        const res = await productResponse.json();
        setData(res);
      }
    };
    fetchData();
  }, []);
  const handleAddProduct = async () => {
    const res = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      body: JSON.stringify({
        title: "test product",
        price: 13.5,
        description: "lorem ipsum set",
        image: "https://i.pravatar.cc",
        category: "electronic",
      }),
    });

    if (res.ok) {
      alert("successfully added new product");
    }
  };
  console.log(" data....,", data);
  return (
    <>
      <h1 className="bg-lime-400 w-100">Data Fetching</h1>
      <button
        onClick={handleAddProduct}
        className="bg-fuchsia-500 text-white p-3 m-5 rounded-2xl"
      >
        {" "}
        Add New Items
      </button>

      <div className="grid grid-cols-3 gap-5 p-2">
        {data.map((item) => (
          <div
            className="  border rounded-2xl p-2 hover:bg-fuchsia-600 hover:text-white"
            key={item.id}
          >
            {" "}
            <div className="grid grid-cols-2">
              <img src={item.image} alt="" className="w-40 rounded-2xl " />
              <h1 className="text-2xl font-bold grid justify-center items-center ">
                {" "}
                {item.title}
              </h1>
            </div>
            <h2 className="mt-2">price: ${item.price}</h2>
            <p className="mt-2 font-stretch-90%"> {item.description}</p>
            <p className="text-red-900 hover:text-blue-50 p-2">
              Rating: {item.rating.rate}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
export default Home;
