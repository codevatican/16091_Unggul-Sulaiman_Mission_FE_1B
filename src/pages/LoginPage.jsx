import LoginForm from "../components/Forms/Login.jsx";
import BgMasuk from "../assets/masuk.jpg";

export default function Login() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url('${BgMasuk}')` }}
    >
      <div className="bg-prime/80 px-6 py-4 rounded-lg w-full max-w-md m-4">
        <LoginForm />
      </div>
    </div>
  );
}
