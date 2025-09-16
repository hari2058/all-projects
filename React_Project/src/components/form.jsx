import { useForm } from "react-hook-form";

const FormPage = () => {
  const form = useForm({
    defaultValues: {},
    mode: "all",
  });

  return (
    <>
      <div>
        <div>
          <label> Email</label>
          <input className="border" name="email" {...form.register("email")} />
        </div>
        <div>
          <label> password</label>

          <input
            className="border"
            name="password"
            {...form.register("password")}
          />
        </div>
        <div>
          <button className="border">Submit</button>
        </div>
      </div>
    </>
  );
};

export default FormPage;
