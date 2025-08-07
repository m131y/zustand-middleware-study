import { useState } from "react";
import useUserStore from "../store/userStore";

const UserName = () => {
  const name = useUserStore((state) => state.user.name);
  const setName = useUserStore((state) => state.setName);

  return (
    <>
      <p>이름: {name}</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
    </>
  );
};

export default UserName;
