"use client";

export default function Header() {
  return (
    <header className="flex justify-between items-center h-[80px]">
      <h2>LOGO</h2>

      <div className="">
        <button className="px-5 py-2 bg-white/5 rounded-[15px] border border-white/10">
          Logout
        </button>
      </div> 
    </header>
  );
}
