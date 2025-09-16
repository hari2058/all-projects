import { useForm } from "react-hook-form";

const PracticeForm = () => {
  const { handleSubmit, register,
formState:{
    isSubmitting, errors
} } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <div className="flex row-3">
            <div>
              <label>First Name</label>
              <input
                className="border"
                placeholder="Enter Your First Name"
                name="firstname"
              />
            </div>
            <div>
              <label>Middle Name</label>
              <input
                className="border"
                name="middlename"
                placeholder="Enter Your Middle Name"
              />
            </div>
            <div>
              <label>Last Name</label>
              <input
                className="border"
                placeholder="Enter Your Last Name"
                name="lastname"
              />
            </div>
          </div>

          <button className="border-b-amber-500" disabled={isSubmitting}>
            {isSubmitting ? "Loading..." : "Submit"}
          </button>
        </div>
      </form>
    </>
  );
};

export default PracticeForm;
