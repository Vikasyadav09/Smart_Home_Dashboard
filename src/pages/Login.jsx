import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [data, setData] = useState({
    email: "",
    pass: "",
    remember: false,
  });

  const [err, setErr] = useState("");
  const [showPass, setShowPass] = useState(false); // 👁 state

  const change = (e) => {
    const { name, value, checked, type } = e.target;

    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!data.email || !data.pass) return setErr("All fields are required");

    if (!/\S+@\S+\.\S+/.test(data.email)) return setErr("Invalid Email");

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return setErr("Please Register First");

    if (data.email !== user.email || data.pass !== user.pass)
      return setErr("Wrong Email or Password");

    localStorage.setItem("auth", true);

    nav("/dashboard");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white font-['Poppins',_sans-serif]">
      {/* LEFT */}
      <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
        <h2 className="text-[48px] font-bold text-[#03CFD3] mb-10 font-['Ubuntu']">
          Smartdwelling
        </h2>

        <h1 className="text-[36px] text-black mb-8 leading-tight font-poppins">
          Logout the past, Login <br />
          to the <span className="text-[#16a6b8]">new!</span>
        </h1>

        {err && <p className="text-red-500 mb-4">{err}</p>}

        <form onSubmit={submit} className="max-w-[420px] w-full">
          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-[#333] mb-1">
              E-mail Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={change}
              className="w-full h-[42px] px-1 border-b border-[#bbb] text-[14px] text-[#333] placeholder-[#CECECE] focus:outline-none focus:border-[#03CFD3] transition-colors"
            />
          </div>

          {/* Password with Icon */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-[#333] mb-1">
              Password
            </label>

            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="pass"
                placeholder="Enter password"
                onChange={change}
                className="w-full h-[42px] px-1 border-b border-[#bbb] text-[14px] text-[#333] placeholder-[#CECECE] focus:outline-none focus:border-[#03CFD3] transition-colors"
              />

              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg opacity-70 hover:opacity-100"
                onClick={() => setShowPass(!showPass)}
              >
                {/* {showPass ? "🙈" : "👁️"} */}
              </span>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center my-4 text-sm">
            <label className="flex items-center gap-2 text-[#333] cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                onChange={change}
                className="w-5 h-5 rounded-[5px]"
              />
              Remember my password
            </label>

            <span className="text-[#16a6b8] font-medium cursor-pointer hover:underline">
              Forgot Password?
            </span>
          </div>

          <button className="w-full md:w-[200px] h-12 bg-[#16a6b8] text-white rounded-[6px] text-base font-semibold mt-2 hover:bg-[#138a99] transition-colors">
            Login
          </button>
        </form>

        <p className="mt-6 text-base text-black">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[#16a6b8] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-[#16a6b8] to-[#4fc3cf] text-white flex flex-col justify-center items-center text-center p-8 min-h-[500px] md:min-h-screen">
        <div className="w-full flex flex-col items-center">
          <div className="w-[90px] h-[90px] bg-white/20 rounded-[15px] flex items-center justify-center text-[35px] mb-6 backdrop-blur-sm">
            🖼
          </div>

          <h1 className="text-[48px] leading-tight mb-5 font-poppins">
            Where{" "}
            <span className="whitespace-nowrap inline-block relative">
              remote
              <span className="absolute bottom-0 left-0 w-full h-[5px] bg-[#F2C94C] top-[55px]"></span>
            </span>{" "}
            teams
            <br />
            get work done
          </h1>

          <p className="text-base opacity-90 leading-relaxed font-poppins">
            The online collaborative whiteboard platform to bring teams
            <br />
            together, anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}
