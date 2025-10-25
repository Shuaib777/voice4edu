import React, { useState } from "react";
import SignupCard from "../components/SignupCard";
import LoginCard from "../components/LoginCard";

const Register = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      {isLogin ? (
        <LoginCard setIsLogin={setIsLogin} />
      ) : (
        <SignupCard setIsLogin={setIsLogin} />
      )}
    </>
  );
};

export default Register;
