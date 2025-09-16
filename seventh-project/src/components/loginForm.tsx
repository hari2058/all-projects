import { Field, Form, Formik } from "formik";
import z from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";


const validationSchema = z.object({
    name: z.string().min(5, "Name is required").max(50, "Name is too long"),
    
  });
  
  const initialValues = {
    name: "",
   
  };

const LoginForm = () => {
    const handleSubmit = (values, {setSubmitting}) => {
        console.log("Form Values:",values);
        setSubmitting(false);
    }
    return(
        <>
       <Formik
       initialValues={initialValues}
       validationSchema={toFormikValidationSchema(validationSchema)}
       onSubmit={handleSubmit}
       >
       {
        ({ isSubmitting, errors}) =>(
            <Form>
                <div>
                         <label>Username</label>
                <Field 
                type="text"
                name="username"
                placeholder="Enter your user name" 
                className="border rounded-2xl ml-3 p-1"/>
                {errors.name}
                    </div>
            </Form>
        )
       }
        </Formik>
      
        </>
    )
};
 export default LoginForm;