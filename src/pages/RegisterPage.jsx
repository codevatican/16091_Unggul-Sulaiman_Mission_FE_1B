import RegisterForm from "../components/Forms/Register.jsx";
import BgRegister from "../assets/register.jpg";

export default function Register() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url('${BgRegister}')` }}
    >
      <div className="bg-prime/80 px-6 py-4 rounded-lg w-full max-w-md m-4">
        <RegisterForm />
      </div>
    </div>
  );
}
