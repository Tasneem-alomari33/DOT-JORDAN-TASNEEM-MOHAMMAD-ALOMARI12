"use client";

import { useDispatch, useSelector } from "react-redux";
import { increment } from "../../../store/counterSlice";

export default function Login() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      <h1>Login Page</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        Increase
      </button>
    </div>
  );
}