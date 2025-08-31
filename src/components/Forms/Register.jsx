import { useState } from "react";
import { Link } from "react-router-dom";
import InputIcon from "../Forms/InputIcon.jsx";
import Input from "../Forms/Input.jsx";
import SecondaryButton from "../Buttons/SecondaryButton.jsx";
import TertiaryButton from "../Buttons/TertiaryButton.jsx";
import LogoChill from "../../assets/chill-logo.png";

export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasiPassword, setKonfirmasiPassword] = useState("");
  const [errorUsername, setErrorUsername] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorKonfirmasiPassword, setErrorKonfirmasiPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = { username, password, konfirmasiPassword };
    const user = JSON.parse(localStorage.getItem("user") || "[]");

    if (!username && !password && !konfirmasiPassword) {
      setErrorUsername("Silahkan isi username.");
      setErrorPassword("Silahkan isi password.");
      setErrorKonfirmasiPassword("Silahkan isi konfirmasi password.");
      return;
    } else if (user.some((u) => u.username === username)) {
      setErrorUsername("Username sudah digunakan.");
      return;
    } else if (!password) {
      setErrorPassword("Silahkan isi password.");
      return;
    } else if (password.length < 6) {
      setErrorPassword("Password kurang dari 6 karakter.");
      return;
    } else if (password !== konfirmasiPassword) {
      setErrorKonfirmasiPassword("Konfirmasi password dan password harus sama.");
      return;
    } else {
      user.push(userData);
      localStorage.setItem("user", JSON.stringify(user));
      window.alert("Pendaftaran Berhasil");
    }

    setUsername("");
    setPassword("");
    setKonfirmasiPassword("");
    setErrorUsername("");
    setErrorPassword("");
    setErrorKonfirmasiPassword("");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto m-4">
      <div className="flex flex-col items-center gap-2 mb-4">
        <Link to="/">
          <img src={LogoChill} alt="Chill Movie" className="mb-4" />
        </Link>
        <h1 className="text-white text-4xl font-medium font-myfont">Daftar</h1>
        <span className="text-white text-lg font-normal font-myfont">Selamat Datang!</span>
      </div>

      <div className="mb-4">
        <Input
          label="Username"
          id="username"
          name="username"
          type="text"
          placeholder="Masukan Username"
          value={username}
          onChange={setUsername}
        />
        {errorUsername && <small className="text-red-500 text-sm font-normal">{errorUsername}</small>}
      </div>

      <div className="mb-4">
        <InputIcon
          label="Password"
          id="password"
          name="password"
          type="password"
          placeholder="Masukan Password"
          value={password}
          onChange={setPassword}
        />
        {errorPassword && <small className="text-red-500 text-sm font-normal">{errorPassword}</small>}
      </div>

      <div className="mb-4">
        <InputIcon
          label="Konfirmasi Password"
          id="konfirmasi-password"
          name="konfirmasi-password"
          type="password"
          placeholder="Konfirmasi Password"
          value={konfirmasiPassword}
          onChange={setKonfirmasiPassword}
        />
        {errorKonfirmasiPassword && (
          <small className="text-red-500 text-sm font-normal">{errorKonfirmasiPassword}</small>
        )}
      </div>

      <div className="flex items-center">
        <span className="text-gray-400 text-base font-normal font-myfont">
          Sudah Punya Akun?
          <Link to="/Login" className="text-white text-base font-bold font-myfont"> Masuk</Link>
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <SecondaryButton
          className="flex w-full justify-center items-center gap-2 text-white px-4 py-3 rounded-full bg-gray-700 cursor-pointer text-sm font-medium font-myfont mt-4"
          label="Daftar"
          type="submit"
        />
        <span className="text-gray-400 text-base font-normal">Atau</span>
        <TertiaryButton
          className="flex w-full justify-center items-center gap-2 text-white px-4 py-3 rounded-full border border-gray-700 cursor-pointer text-sm font-medium font-myfont"
          label="Daftar Dengan Google"
          type="button"
        />
      </div>
    </form>
  );
}
