import { IAuthFormProps } from "@/app/types/auth.types";
import { Field } from "../ui/Field";

export default function AuthForm({
  isLoginForm,
  register,
  onSubmit,
  errors,
}: IAuthFormProps) {
  return (
    <form
      className="w-full mx-auto"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          email: e.currentTarget.email.value,
          password: e.currentTarget.password.value,
          ...(isLoginForm
            ? {}
            : {
                name: e.currentTarget.name.value,
              }),
        });
      }}
    >
      <div className="mt-10 flex flex-col justify-center">
        {isLoginForm ? (
          <>
            <Field
              id="email"
              label="Email*"
              placeholder="Enter Email"
              type="email"
              className={`mb-2.5 ${errors.email ? "border-red-500" : "border-gray-300"}`}
              state={errors.email ? "error" : "success"}
              errors={errors}
              {...register("email", {
                required: "Email is required!",
              })}
            />
            <Field
              id="password"
              label="Password*"
              placeholder="Enter password"
              type="password"
              className={`mb-2.5 ${errors.password ? "border-red-500" : "border-gray-300"}`}
              state={errors.password ? "error" : "success"}
              errors={errors}
              {...register("password", {
                required: "Password is required!",
              })}
            />
          </>
        ) : (
          <>
            <Field
              id="name"
              label="Name*"
              placeholder="Enter name"
              type="text"
              className={`mb-2.5 ${errors.name ? "border-red-500" : "border-gray-300"}`}
              state={errors.name ? "error" : "success"}
              errors={errors}
              {...register("name", {
                required: "Na me is required!",
              })}
            />
            <Field
              id="email"
              label="Email*"
              placeholder="Enter Email"
              type="email"
              className={`mb-2.5 ${errors.email ? "border-red-500" : "border-gray-300"}`}
              state={errors.email ? "error" : "success"}
              errors={errors}
              {...register("email", {
                required: "Email is required!",
              })}
            />
            <Field
              id="password"
              label="Password*"
              placeholder="Enter password"
              type="password"
              className={`mb-2.5 ${errors.password ? "border-red-500" : "border-gray-300"}`}
              state={errors.password ? "error" : "success"}
              errors={errors}
              {...register("password", {
                required: "Password is required!",
              })}
            />
          </>
        )}
        <button
          type="submit"
          className="max-w-[250px] w-full h-[42px] mt-5 mx-auto bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
        >
          {isLoginForm ? "Login" : "Register"}
        </button>
      </div>
    </form>
  );
}
