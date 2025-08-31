import { useState } from "react";
import { Link } from "react-router-dom";
import InputIcon from "../Forms/InputIcon.jsx";
import Input from "./Input.jsx";
import SecondaryButton from "../Buttons/SecondaryButton.jsx";
import TertiaryButton from "../Buttons/TertiaryButton.jsx";
import LogoChill from "../../assets/chill-logo.png";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form className="max-w-md mx-auto m-6">
      <div className="flex flex-col items-center gap-2 mb-8">
        <Link to="/">
          <img src={LogoChill} alt="Chill Movie" className="mb-6" />
        </Link>
        <h1 className="text-white text-4xl font-medium font-myfont">Masuk</h1>
        <span className="text-white text-lg font-normal font-myfont">Silahkan Masuk</span>
      </div>

      <Input
        label="Username"
        id="username"
        name="username"
        type="text"
        placeholder="Masukan Username"
        value={username}
        onChange={setUsername}
      />

      <InputIcon
        label="Password"
        id="password"
        name="password"
        type="password"
        placeholder="Masukan Password"
        value={password}
        onChange={setPassword}
      />

      <div className="flex justify-between items-center mt-3">
        <span className="text-gray-400 text-base font-normal font-myfont">
          Belum Punya Akun?
          <Link to="/Register" className="text-white text-base font-bold font-myfont"> Daftar</Link>
        </span>
        <Link to="/forgotPassword" className="text-white text-base font-medium font-myfont">
          Lupa Kata Sandi?
        </Link>
      </div>

      <div className="flex flex-col items-center gap-3">
        <SecondaryButton
          className="flex w-full justify-center items-center gap-2 text-white px-4 py-3 rounded-full bg-gray-600 cursor-pointer text-sm font-medium font-myfont mt-12"
          label="Masuk"
          type="submit"
        />
        <span className="text-gray-400 text-base font-normal">Atau</span>
        <TertiaryButton
          className="flex w-full justify-center items-center gap-2 text-white px-4 py-3 rounded-full border border-gray-700 cursor-pointer text-sm font-medium font-myfont"
          label="Masuk Dengan Google"
          type="button"
        />
      </div>
    </form>
  );
}
