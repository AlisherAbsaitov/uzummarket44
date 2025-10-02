import React from "react";
import { FaSearch, FaHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UzumNavbar() {
  return (
    <header className="border-b shadow-sm">
      {/* Top bar */}
      <div className="bg-gray-50 text-sm flex justify-between px-6 py-2 text-gray-600">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1 cursor-pointer">
            📍 Toshkent
          </span>
          <a href="#" className="hover:text-purple-600">
            Topshirish punktlari
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-purple-600">
            Sotuvchi bo‘lish
          </a>
          <a href="#" className="hover:text-purple-600">
            Topshirish punktini ochish
          </a>
          <a href="#" className="hover:text-purple-600">
            Savol-javob
          </a>
          <a href="#" className="hover:text-purple-600">
            Buyurtmalarim
          </a>
          <a href="#" className="hover:text-purple-600">
            O‘zbekcha
          </a>
        </div>
      </div>

      {/* Main header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white">
        {/* Logo & Katalog */}
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold text-purple-700">
            uzum <span className="text-black">market</span>
          </div>
          <button className="bg-purple-100 text-purple-700 px-4 py-2 rounded-md font-medium">
            📂 Katalog
          </button>
        </div>

        {/* Search bar */}
        <div className="flex items-center w-1/2">
          <input
            type="text"
            placeholder="Mahsulotlar va turkumlar izlash"
            className="w-full border border-gray-300 rounded-l-md px-4 py-2 outline-none"
          />
          <button className="bg-gray-100 border border-gray-300 rounded-r-md px-3">
            <FaSearch className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-700">
          <div className="flex items-center gap-1 cursor-pointer">
            <FaUser /> <span>Kirish</span>
          </div>
          <Link to={"/likeproducts"} className="flex items-center gap-1 cursor-pointer">
            <FaHeart /> <span>Saralangan</span>
          </Link>
          <div className="flex items-center gap-1 cursor-pointer">
            <FaShoppingBag /> <span>Savat</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <nav className="flex items-center gap-6 px-6 py-2 text-gray-700 text-sm border-t overflow-x-auto">
        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-md font-semibold">
          ⭐ Hafta tovarlari
        </span>
        <a href="#" className="hover:text-purple-600">
          Elektronika
        </a>
        <a href="#" className="hover:text-purple-600">
          Maishiy texnika
        </a>
        <a href="#" className="hover:text-purple-600">
          Kiyim
        </a>
        <a href="#" className="hover:text-purple-600">
          Poyabzallar
        </a>
        <a href="#" className="hover:text-purple-600">
          Aksessuarlar
        </a>
        <a href="#" className="hover:text-purple-600">
          Go‘zallik va parvarish
        </a>
        <a href="#" className="hover:text-purple-600">
          Salomatlik
        </a>
        <a href="#" className="hover:text-purple-600">
          Uy-ro‘zg‘or buyumlari
        </a>
        <a href="#" className="hover:text-purple-600">
          Qurilish va ta’mirlash
        </a>
        <a href="#" className="hover:text-purple-600">
          Yana ▼
        </a>
      </nav>
    </header>
  );
}
