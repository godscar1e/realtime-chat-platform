"use client";
import { SubmitHandler, useForm } from "react-hook-form";
import { IAuthForm } from "../types/auth.types";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import AuthForm from "../components/Auth/AuthForm";
import { authService } from "../services/auth/auth.service";
import TabSwitcher from "../components/Auth/TabSwitcher";

export const Auth = ({ closeModal }: { closeModal: () => void }) => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [formKey, setFormKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm<IAuthForm>({
    mode: "onChange",
    defaultValues: {
      email: "",
      name: "",
      password: "",
    },
  });

  const { mutate } = useMutation({
    mutationKey: ["auth"],
    mutationFn: (data: IAuthForm) =>
      authService.main(isLoginForm ? "login" : "register", data),
    onSuccess() {
      closeModal();
      toast.success("Successfully logged in!");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    },
    onError(error: any) {
      console.log("Full error:", error.response?.data); // Логируем полный ответ
      toast.error(
        `Authentication failed: ${error.response?.data?.message || error.message}`,
      );
    },
  });

  const onSubmit: SubmitHandler<IAuthForm> = (data) => {
    const formData = isLoginForm
      ? { email: data.email, password: data.password }
      : {
          ...data,
          name: data.name || undefined,
        };
    console.log("Sending data:", formData);
    mutate(formData);
  };

  const setTab = (tab: "login" | "register") => {
    if (isLoginForm === (tab === "login")) return;
    setIsLoginForm(tab === "login");
    setFormKey((prevKey) => prevKey + 1);
  };

  useEffect(() => {
    reset({
      email: "",
      password: "",
      name: isLoginForm ? "" : "",
    });
    clearErrors();
  }, [isLoginForm, reset, clearErrors]);

  return (
    <div
      className="flex flex-col gap-5 max-w-[560px] h-auto m-auto bg-backgroundDark/20 rounded-[25px] border border-white/10 backdrop-blur-xl 
		 p-[30px]"
    >
      <div className="w-full mx-auto">
        <TabSwitcher isLoginForm={isLoginForm} setTab={setTab} />
        <AuthForm
          isLoginForm={isLoginForm}
          onSubmit={onSubmit}
          register={register}
          errors={errors}
        />
      </div>
    </div>
  );
};
