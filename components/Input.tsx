import React from "react";

const Input = () => {
  return (
    <>
      <div className="relative">
        <input
          //   onChange={onChange}
          //   value={value}
          //   type={type}
          //   id={id}
          className="
        block
        rounded-md
        px-6
        pb-1
        w-full
        text-md
        text-white
        bg-neutral-700
        appearance-none
        focus:outline-none
        focus:ring-0
        peer
        invalid:border-b
        "
          placeholder=" "
        />
      </div>
    </>
  );
};

export default Input;
