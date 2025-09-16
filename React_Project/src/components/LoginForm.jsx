import { useForm } from "react-hook-form";
import {  z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


// Zod Schema

const schema = z
.object({
  email: z
    .string({ required_error: "Email is required" })
    .email("Enter a valid email"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "password must be at least 8 characters"),
  confirmPassword: z.string({ required_error: "Please confirm password." }),
  
})
.refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "passwords do not matched",
});
function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onSubmit"
  });

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="border grid center p-2 gap-3 ">
          <div>
            {/* Email form */}
            <label>Email</label>
            <input
              type="email"
              placeholder="Emter your email"
              className="border"
              {...register("email")}
            />
            {errors.email && <div>{errors.email.message} </div>}
          </div>
          <div>
            <label>Password</label>
            <input
              type="text"
              placeholder="Emter your password"
              className="border"
              {...register("password")}
            />
            {errors.password && <div>{errors.password.message} </div>}
          </div>
          <div>
            <label>Confirm Password</label>
            <input
              type="text"
              placeholder="Confirm Password"
              className="border"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <div> {errors.confirmPassword.message}</div>
            )}
          </div>

          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
}

export default LoginForm;
