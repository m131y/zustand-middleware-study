import useUserStore from "../store/userStore";

const UserAge = () => {
  const age = useUserStore((state) => state.user.age);
  const setAge = useUserStore((state) => state.setAge);

  return (
    <>
      <p>나이: {age}</p>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(+e.target.value)}
      />
    </>
  );
};

export default UserAge;
