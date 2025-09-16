import { Formik, Form, Field } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

const validationSchema = z.object({
  name: z.string().min(5, "Name is required").max(50, "Name is too long"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "You must be at least 18 years old"),
});

const initialValues = {
  name: "",
  email: "",
  age: "",
};

const SimpleForm = () => {
  const handleSubmit = (values, { setSubmitting }) => {
    console.log("Form Values:", values);
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={toFormikValidationSchema(validationSchema)}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, errors }) => (
        <Form>
          <div className="grid grid-rows-2">
            <label>Name</label>
            <Field
              type="text"
              name="name"
              className="border border-red-500 rounded-md"
            />
            {errors.name}
          </div>

          <div className="grid grid-rows-2">
            <label>Email</label>
            <Field
              type="email"
              name="email"
              placeholder="Enter your email"
              className="border border-red-500 rounded-md"
            />
            {errors.email}
          </div>

          <div className="grid grid-rows-2">
            <label>Age</label>
            <Field
              type="number"
              name="age"
              className="border border-red-500 rounded-md"
            />
            {errors.age}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="border border-green-500 rounded-md mt-4 p-2"
          >
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default SimpleForm;
