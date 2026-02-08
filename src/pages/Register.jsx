import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiGalleryFill } from "react-icons/ri";

export default function Register() {
  const nav = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    pass: "",
    cpass: "",
    agree: false,
  });

  const [err, setErr] = useState("");

  const change = (e) => {
    const { name, value, checked, type } = e.target;

    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.pass || !data.cpass)
      return setErr("All fields are required");

    if (!/\S+@\S+\.\S+/.test(data.email)) return setErr("Invalid Email");

    if (data.pass.length < 6) return setErr("Min 6 characters password");

    if (data.pass !== data.cpass) return setErr("Password not match");

    if (!data.agree) return setErr("Accept Terms & Conditions");

    localStorage.setItem("user", JSON.stringify(data));

    alert("Registered Successfully");
    nav("/login");
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen font-['Segoe_UI',_sans-serif]">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 p-10 md:p-[40px_70px] flex flex-col justify-center">
        <h2 className="text-[48px] font-bold text-[#03CFD3] mb-[18px]">
          Smartdwelling
        </h2>

        <h1 className="text-[36px] text-black mb-[12px] font-poppins leading-none">
          If opportunity doesn't <br />
          knock, build a <span className="text-[#1bb1c9] font-bold">door</span>.
        </h1>

        <p className="text-[#7C7C7C] text-[16px] font-poppins leading-none mb-8">
          A designer knows he has achieved perfection not when
          <br /> there is nothing left to add, but when there is nothing left
          <br />
          to take away.
        </p>

        {err && <p className="text-red-500 mb-4">{err}</p>}

        <form onSubmit={submit} className="max-w-[420px] w-full">
          {[
            { label: "Full Name", name: "name", type: "text" },
            { label: "Email Address", name: "email", type: "email" },
            { label: "Password", name: "pass", type: "password" },
            { label: "Confirm Password", name: "cpass", type: "password" },
          ].map((field) => (
            <div className="mb-[14px]" key={field.name}>
              <label className="block text-[14px] text-[#333] mb-[4px] font-poppins leading-none">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                onChange={change}
                className="w-full h-[42px] px-1 border-b border-[#bbb] text-[14px] text-[#333] placeholder-[#CECECE] focus:outline-none focus:border-[#03CFD3] transition-colors"
              />
            </div>
          ))}

          <div className="flex items-center gap-[6px] my-[14px] text-[12px] whitespace-nowrap">
            <input
              type="checkbox"
              name="agree"
              onChange={change}
              className="w-auto h-auto cursor-pointer"
            />
            <span className="text-[14px] text-black font-poppins">
              I agree to the Terms{" "}
              <b className="text-[#1bb1c9] font-medium cursor-pointer hover:underline">
                Conditions & Privacy Policy
              </b>
            </span>
          </div>

          <button className="w-[200px] h-[48px] bg-[#03CFD3] text-white rounded-[5px] mt-[10px] font-poppins text-[16px] flex items-center justify-center hover:bg-[#02b3b6] transition-colors">
            <span>Create Account</span>
          </button>
        </form>

        <p className="mt-[10px] text-[16px] text-black font-poppins font-medium">
          Already have an account?
          <Link to="/login" className="text-[#03CFD3] hover:underline ml-1">
            Log in
          </Link>
        </p>
      </div>

      {/* RIGHT SIDE */}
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

          <p className="text-[16px] text-white/70 font-poppins leading-none">
            The online collaborative whiteboard platform to bring teams
            <br />
            together, anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}
