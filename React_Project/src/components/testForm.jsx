import { useForm } from "react-hook-form";

const TestForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "testForm@gmail.com",
      password: "46798412",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  //   const onSubmit = async (data) => {
  //     try {
  //       await new Promise((resolve) => setTimeout(resolve, 1000));
  //       throw new Error();
  //     } catch (error) {
  //       setError("root", {
  //         message: "This email is already taken",
  //       });
  //     }
  //   };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid center border-2 p-5 m-10 gap-3">
          <div>
            <label>Email</label>
            <input
              className="border ml-6"
              placeholder="Enter your Email"
              name="email"
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /[a-z0-9][@][g][m][a][i][l][.][c][o][m]/,
                  message: "email must contain a-z, 0-9, @gmail.com",
                },
              })}
            />
            {errors.email && (
              <div className="text-red-600">{errors.email.message}</div>
            )}
          </div>

          <div>
            <label>Password</label>
            <input
              className="border ml-3"
              placeholder="Enter your password"
              name="email"
              {...register("password", {
                required: "password is required",
                minLength: {
                  value: 8,
                  message: "Password must be 8 chaaracter long.",
                },
                maxLength: {
                  value: 20,
                  message: " Password must be less than 20 character",
                },
              })}
            />
            {errors.password && (
              <div className="text-red-600">{errors.password.message}</div>
            )}
          </div>
          <button
            disabled={isSubmitting}
            className="bg-cyan-400 caret-blue-400"
          >
            {isSubmitting ? "Loading...." : "Submit"}
          </button>
          {errors.root && <div>{errors.root.message} </div>}
        </div>
      </form>
    </>
  );
};

export default TestForm;
