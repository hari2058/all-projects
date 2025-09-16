import { Formik, Form, Field } from "formik";
import { z } from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";

const validationSchema = z.object({
  name: z.string().min(5, "Name is required").max(50, "Name is too long"),
  password: z.string().min(8,"Password is too short"),
  
});

const initialValues = {
  username: "",
  password: "",
 
};

function LoginForms() {
    const handleSubmit = (values, { setSubmitting }) => {
        console.log("Form Values:", values);
        setSubmitting(false);
      };
    return(
        <>
<Formik
      initialValues={initialValues}
      validationSchema={toFormikValidationSchema(validationSchema)}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, errors }) => (
        <Form>
          <div className="grid grid-rows-2">
            <label>Username</label>
            <Field
              type="text"
              name="username"
              className="border border-red-500 rounded-md"
              placeholder="Enter your username. "
            />
            {errors.name}
          </div>

          <div className="grid grid-rows-2">
            <label>Password</label>
            <Field
              type="password"
              name="password"
              placeholder="Enter your password"
              className="border border-red-500 rounded-md"
            />
            {errors.password}
          </div>

          

          <button
            type="submit"
            disabled={isSubmitting}
            className="border border-green-500 rounded-md mt-4 p-2"
          >
           Login
          </button>
        </Form>
      )}
    </Formik>
        </>
    )
};

export default LoginForms;
