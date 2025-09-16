// const Address = ({ city, country }) => {
//   if (country === "nepal." && city === "butwal") {
//     return (
//       <div>
//         <p>
//           My city is {city} and my country is {country}
//         </p>
//       </div>
//     );
//   }
//   return(
//     <div>
//         <p>Conndition not satisfird but my city is {city} and my country is {country}.</p>
//     </div>
//   )
// };
// export default Address;

const Age = () => {
  const age = 40;
  return (
    <div className="">
      {age >= 18 && age <= 45 ? (
        <h1>You can vote. </h1>
      ) : (
        <h1>You cannot vote.</h1>
      )}
    </div>
  );
};
export default Age;
