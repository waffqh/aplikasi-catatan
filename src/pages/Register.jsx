import React, { useState } from "react";
import { Input } from "../components/Input";
import { register } from "../utils/network-data";
import { useNavigate } from "react-router-dom";

export const Register = () => {
    const navigate=useNavigate()
    const [fromData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFromData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await register({ ...fromData });
    if (res.error) return
    alert('Pendaftaran Berhasil! Silakan Login')
    navigate('/login')  
};

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4 p-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold ">Aplikasi Catatan</h1>
        <span className="text-2xl font-medium ">
          Yuk, daftar untuk menggunakan aplikasi!
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full">
        <Input
          value={fromData.name}
          type="text"
          placeholder="Masukkan nama"
          name="name"
          onChange={handleChange}
        />
        <Input
          value={fromData.email}
          type="text"
          placeholder="Masukkan email"
          name="email"
          onChange={handleChange}
        />
        <Input
          value={fromData.password}
          type="password"
          placeholder="Masukkan password"
          name="password"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit
        </button>
      </form>
      <p className="text-lg font-medium ">
        Sudah punya akun?{" "}
        <a href="/login" className="text-blue-500 hover:text-blue-700">
          Login di sini.
        </a>
      </p>
    </div>
  );
};
