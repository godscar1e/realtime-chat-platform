"use client";

import { Auth } from "./Auth";
import { useModal } from "@/app/context/ModalContext";

export default function AuthPageClient() {
  const { closeModal } = useModal();

  return (
    <div className="">
      <Auth closeModal={closeModal} />
    </div>
  );
}
