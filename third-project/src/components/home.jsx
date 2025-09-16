

const Home = () => {
  return(
    <>
    </>
  )
};
 
export default Home;



// import { useEffect, useState } from "react";

// const Home = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Program start ...");
//   }, [count]);

//   const increment = () => {
//     const result = count + 1;
//     setCount(result);
//   };
//   const decrement = () => {
//     const result = count - 1;
//     setCount(result);
//   };

//   return (
//     <div className="m-6">
//       <button onClick={increment}>+</button>
//       <p>{count}</p>
//       <p>{count}</p>
//       <p>{count}</p>
//       <button onClick={decrement}>-</button>
//     </div>
//   );
// };
// export default Home;

// const Home = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Program starts")
//   })
//   const increment = () => {
//     const result = count + 1;

//     setCount(result);
//   };
//   const decrement = () => {
//     setCount(count - 1);
//   };

//   const reset = () => {
//     const result = 0;
//     setCount(result);
//   };

//   return (
//     <>
//       <div className=" m-10 gap-20">
//         <button
//           className=" font-extrabold mr-10 cursor-pointer border-4 w-10 bg-amber-300 hover:bg-amber-700"
//           onClick={increment}
//         >
//           +
//         </button>
//         <button className="font-extrabold mr-10">{count}</button>
//         <button
//           className="font-extrabold cursor-pointer border-4 w-10 bg-amber-300 hover:bg-amber-700 mr-10"
//           onClick={decrement}
//         >
//           -
//         </button>
//         <button
//           className="font-extrabold cursor-pointer border-4  bg-amber-300 hover:bg-amber-700"
//           onClick={reset}
//         >
//           Reset
//         </button>
//       </div>
