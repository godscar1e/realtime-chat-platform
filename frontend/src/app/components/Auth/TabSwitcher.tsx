import { useEffect, useRef, useState } from "react";

interface TabSwitcherProps {
  isLoginForm: boolean;
  setTab: (tab: "login" | "register") => void;
}

export default function TabSwitcher({ isLoginForm, setTab }: TabSwitcherProps) {
  const [activeStyles, setActiveStyles] = useState({ left: 0, width: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const activeLink =
        containerRef.current.querySelector<HTMLAnchorElement>(
          `[data-active="true"]`,
        );
      if (activeLink) {
        setActiveStyles({
          left: activeLink.offsetLeft,
          width: activeLink.offsetWidth,
        });
      }
    }
  }, [isLoginForm]);

  return (
    <div
      ref={containerRef}
      className="flex relative max-w-[760px] h-[42px] rounded-[10px] border border-white/10"
    >
      <button
        className={`w-full max-w-[380px] pb-[3px] text-center text-2xl font-medium cursor-pointer`}
        onClick={() => setTab("register")}
        data-active={!isLoginForm}
      >
        Register
      </button>
      <div
        className="absolute top-[50%] bottom-auto translate-y-[-50%] rounded-[10px] transition-all duration-300 ease-in-out bg-white/5 border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.15)] backdrop-blur-sm"
        style={{
          left: activeStyles.left,
          width: activeStyles.width,
          height: "42px",
        }}
      />
      <button
        className={`w-full max-w-[380px] pb-[3px] text-center text-2xl font-medium cursor-pointer`}
        onClick={() => setTab("login")}
        data-active={isLoginForm}
      >
        Login
      </button>
    </div>
  );
}
