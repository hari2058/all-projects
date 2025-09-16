 
 interface ICard {
    firstName: String;
    lastName: String;
    age: number;
    description :string;
 }
 
 
 const Card = ({firstName, lastName, age, description}: ICard ) => {
    
    return(
<>

<h1 className="p-5 font-extrabold text-4xl">My name is {firstName} {lastName}</h1>
<p className="p-5 font-extrabold text-4xl">My age is {age}</p>
<p className="p-5 font-extrabold text-4xl"> this is the description area.{description}</p>
</>
    )
};
 export default Card;


 {/* <Card 
    firstName={"Hari"}
    lastName={"Bhandari"}
    age={22} 
    description='lorem20'
    />
     <h1 className='bg-emerald-800 p-5 text-white'>This is the seventh file</h1> */}