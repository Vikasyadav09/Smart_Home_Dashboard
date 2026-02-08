import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import lamp from "../assets/Smart lighting.jpg";
import TV from "../assets/smart tv.jpg";
import Camera from "../assets/camera.jpg";
import Aircondisner from "../assets/Air condisner.jpg";
import room from "../assets/Room.jpg";
import tlamp from "../assets/lamp.jpg";
import blamp from "../assets/blamp.jpg";
import curtain from "../assets/curtains.jpg";
import heater from "../assets/heater.jpg";
import purifier from "../assets/purifier.jpg";
import coffee from "../assets/coffee.jpg";
import microwave from "../assets/mircrowave.jpg";
import fridze from "../assets/fredze.jpg";
import dishwasher from "../assets/dishw.jpg";

// Icons using simple SVG components for zero dependencies
const Icons = {
  Home: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  ),
  Layout: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="3" y1="9" x2="21" y2="9"></line>
      <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>
  ),
  Stats: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path>
      <path d="M22 12A10 10 0 0 0 12 2v10z"></path>
    </svg>
  ),
  Shield: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  ),
  Settings: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
  ),
  Logout: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
  ),
  Search: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  ),
  Bell: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  ),
  ChevronDown: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  ),
  ChevronLeft: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  ),
  ChevronRight: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  ),
  ArrowRight: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  ),
  Zap: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  ),
  Cloud: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
    </svg>
  ),
  Lock: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  ),
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Home");

  const menuItems = [
    { name: "Home", icon: Icons.Home },
    { name: "Layout", icon: Icons.Layout },
    { name: "Stats", icon: Icons.Stats },
    { name: "Shield", icon: Icons.Shield },
    { name: "Settings", icon: Icons.Settings },
  ];

  const [activeCategory, setActiveCategory] = useState("All Devices");

  // Data for different categories
  const deviceData = {
    "All Devices": [
      {
        id: 1,
        name: "Smart Lighting",
        image: lamp,
        count: "4 Lamps",
        status: "On",
        color: "bg-blue-100 text-blue-600",
      },
      {
        id: 2,
        name: "Smart TV",
        image: TV,
        count: "1 Device",
        status: "Off",
        color: "bg-indigo-100 text-indigo-600",
      },
      {
        id: 3,
        name: "CCTV Camera",
        image: Camera,
        count: "2 Devices",
        status: "On",
        color: "bg-emerald-100 text-emerald-600",
      },
      {
        id: 4,
        name: "Air Conditioner",
        image: Aircondisner,
        count: "1 Device",
        status: "On",
        color: "bg-purple-100 text-purple-600",
      },
    ],
    "Living Room": [
      {
        id: 11,
        name: "Main Chandelier",
        image: room,
        count: "1 Device",
        status: "On",
        color: "bg-yellow-100 text-yellow-600",
      },
      {
        id: 12,
        name: "Table Lamp",
        image: tlamp,
        count: "2 Lamps",
        status: "Off",
        color: "bg-orange-100 text-orange-600",
      },
      {
        id: 13,
        name: "Smart TV",
        image: lamp,
        count: "1 Device",
        status: "Off",
        color: "bg-indigo-100 text-indigo-600",
      },
      {
        id: 14,
        name: "Air Conditioner",
        image: lamp,
        count: "1 Device",
        status: "On",
        color: "bg-purple-100 text-purple-600",
      },
    ],
    Bedroom: [
      {
        id: 21,
        name: "Bedside Lamp",
        image: blamp,
        count: "2 Lamps",
        status: "Off",
        color: "bg-pink-100 text-pink-600",
      },
      {
        id: 22,
        name: "Heater",
        image: heater,
        count: "1 Device",
        status: "On",
        color: "bg-red-100 text-red-600",
      },
      {
        id: 23,
        name: "Curtains",
        image: curtain,
        count: "2 Units",
        status: "Closed",
        color: "bg-teal-100 text-teal-600",
      },
      {
        id: 24,
        name: "Purifier",
        image: purifier,
        count: "1 Device",
        status: "On",
        color: "bg-cyan-100 text-cyan-600",
      },
    ],
    Kitchen: [
      {
        id: 31,
        name: "Coffee Maker",
        image: coffee,
        count: "1 Device",
        status: "Off",
        color: "bg-amber-100 text-amber-600",
      },
      {
        id: 32,
        name: "Microwave",
        image: microwave,
        count: "1 Device",
        status: "On",
        color: "bg-slate-200 text-slate-600",
      },
      {
        id: 33,
        name: "Fridge",
        image: fridze,
        count: "1 Device",
        status: "On",
        color: "bg-lime-100 text-lime-600",
      },
      {
        id: 34,
        name: "Dishwasher",
        image: dishwasher,
        count: "1 Device",
        status: "Off",
        color: "bg-blue-100 text-blue-600",
      },
    ],
  };

  // State for devices (initialized with All Devices)
  // We use a key-based lookup or just raw state.
  // Since we need to toggle 'status' on the active view, we'll store the current list in state.
  // When category changes, we load new list. Ideally we'd have a master state, but for this mock:
  const [devices, setDevices] = useState(deviceData["All Devices"]);

  // Handler to switch category
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setDevices(deviceData[category] || []);
  };

  const toggleDevice = (id) => {
    setDevices(
      devices.map((device) =>
        device.id === id
          ? { ...device, status: device.status === "On" ? "Off" : "On" }
          : device,
      ),
    );
  };

  // State for AC
  const [acTemp, setAcTemp] = useState(24);
  const [acOn, setAcOn] = useState(true);
  const [acMode, setAcMode] = useState("Automatic");

  const toggleAc = () => setAcOn(!acOn);

  // Room navigation logic
  const rooms = ["Living Room", "Kitchen", "Bedroom", "All Devices"];
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);

  const nextRoom = () => {
    setCurrentRoomIndex((prevIndex) => (prevIndex + 1) % rooms.length);
  };

  const prevRoom = () => {
    setCurrentRoomIndex(
      (prevIndex) => (prevIndex - 1 + rooms.length) % rooms.length,
    );
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user ? user.name : "Guest User";

  return (
    <div className="flex flex-col h-screen w-screen bg-gray-50 text-slate-800 font-sans overflow-hidden">
      {/* Topbar (Full Width) */}
      <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-30 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-slate-800">SmartDwelling</h1>
        </div>

        <div className="flex items-center gap-0">
          <div className="relative group hidden md:block">
            <input
              type="text"
              placeholder="Search Something"
              className="pl-5 pr-4 py-2 w-64 rounded-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Icons.Search className="w-5 h-5 text-slate-400" />
            </div>
          </div>

          <button className="relative w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-all">
            <Icons.Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>

          <button className="flex items-center gap-3 pl-1 pr-2 py-1 rounded-full hover:bg-slate-100 transition-all">
            <span className="text-sm font-medium text-slate-700 hidden sm:block">
              {userName}
            </span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center font-semibold text-xs">
              {userName.charAt(0).toUpperCase()}
            </div>
            <Icons.ChevronDown className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </header>

      {/* Main Layout Container (Sidebar + Content) */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar */}
        <aside className="w-20 bg-white border-r border-slate-200 flex flex-col py-6 z-20 items-center justify-start transition-all duration-300">
          <nav className="flex flex-col gap-4 px-2 w-full items-center">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all duration-200 group relative
                    ${
                      activeTab === item.name
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                        : "text-slate-400 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                title={item.name}
              >
                <item.icon className="w-6 h-6" />
              </button>
            ))}

            <button
              onClick={handleLogout}
              className="flex items-center justify-center w-12 h-12 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
              title="Logout"
            >
              <Icons.Logout className="w-6 h-6" />
            </button>
          </nav>
        </aside>

        {/* Scrollable Dashboard Content */}
        <main className="flex-1 overflow-hidden bg-slate-50/50 p-8">
          <div className="grid grid-cols-12 gap-6 max-w-[1600px] mx-auto h-full">
            {activeTab === "Home" ? (
              <>
                {/* LEFT PANEL (Col 1-3) */}
                <div className="col-span-12 xl:col-span-3 flex flex-col gap-6 p-4 overflow-y-auto h-full pr-2 custom-scrollbar">
                  <style>{`
                                        .scrollbar-hide::-webkit-scrollbar { display: none; }
                                        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
                                        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
                                        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                                        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
                                        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
                                    `}</style>
                  <div className="flex flex-col gap-1 shrink-0">
                    <h2 className="text-3xl font-bold text-slate-800 leading-tight">
                      Smart home,
                    </h2>
                    <h2 className="text-3xl font-bold text-slate-800 leading-tight">
                      simple life.
                    </h2>
                  </div>

                  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col gap-4 items-center shrink-0">
                    {/* Image Placeholder */}
                    <div className="w-full aspect-[4/3] bg-slate-200 rounded-2xl overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        <Icons.Layout className="w-12 h-12 opacity-50" />
                      </div>
                    </div>

                    <div className="w-full flex justify-between items-center px-1">
                      <h3 className="text-lg font-semibold text-slate-800">
                        {rooms[currentRoomIndex]}
                      </h3>
                      <div className="flex gap-2">
                        <button
                          onClick={prevRoom}
                          className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
                        >
                          <Icons.ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={nextRoom}
                          className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
                        >
                          <Icons.ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col gap-4 shrink-0 transition-all">
                    <div className="flex justify-between items-center w-full">
                      <h3 className="text-lg font-semibold text-slate-800">
                        Air Conditioner
                      </h3>
                      {/* Toggle Switch */}
                      <div
                        onClick={toggleAc}
                        className={`w-12 h-7 rounded-full relative cursor-pointer transition-colors duration-300 ${acOn ? "bg-blue-500" : "bg-slate-200"}`}
                      >
                        <div
                          className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${acOn ? "translate-x-5" : "translate-x-0"}`}
                        ></div>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1 py-2">
                      <div className="text-5xl font-bold text-slate-800 tracking-tighter">
                        {acTemp}°
                      </div>
                      <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
                        Temp
                      </span>
                    </div>

                    <div className="w-full flex items-center justify-between gap-3 pt-2">
                      <span className="text-xs font-bold text-slate-300">
                        16
                      </span>
                      <input
                        type="range"
                        min="16"
                        max="32"
                        value={acTemp}
                        onChange={(e) => setAcTemp(e.target.value)}
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-600 transition-all"
                      />
                      <span className="text-xs font-bold text-slate-300">
                        32
                      </span>
                    </div>
                    <div className="flex w-full gap-2 mt-2">
                      <button
                        onClick={() => setAcMode("Automatic")}
                        className={`flex-1 text-[10px] font-bold py-2 rounded-full uppercase tracking-wide transition-colors ${acMode === "Automatic" ? "bg-blue-500 text-white" : "bg-slate-100 text-slate-400 hover:bg-slate-200"}`}
                      >
                        Automatic
                      </button>
                      <button
                        onClick={() => setAcMode("Swing")}
                        className={`flex-1 text-[10px] font-bold py-2 rounded-full uppercase tracking-wide transition-colors ${acMode === "Swing" ? "bg-blue-500 text-white" : "bg-slate-100 text-slate-400 hover:bg-slate-200"}`}
                      >
                        Swing
                      </button>
                    </div>
                  </div>
                </div>

                {/* CENTER PANEL (Col 4-9) - Devices */}
                <div className="col-span-12 xl:col-span-6 flex flex-col h-full bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 overflow-y-auto scrollbar-hide">
                  {/* Category Pills */}
                  <div className="flex items-center gap-3 mb-6 overflow-x-auto scrollbar-hide shrink-0 pb-1">
                    {Object.keys(deviceData).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${activeCategory === cat ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* 2x2 Grid */}
                  <div className="grid grid-cols-2 gap-4 pb-4">
                    {devices.map((device) => (
                      <div
                        key={device.id}
                        className="p-4 rounded-3xl border border-slate-100 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex flex-col items-center text-center gap-3 justify-between"
                      >
                        <div className="w-full flex flex-col items-start">
                          <h4 className="font-bold text-slate-800 text-sm">
                            {device.name}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">
                            {device.count}
                          </p>
                        </div>

                        {/* Device Image */}
                        <img
                          src={device.image}
                          alt={device.name}
                          className={`w-full aspect-square rounded-2xl object-cover transition-opacity ${device.status === "Off" ? "opacity-50 grayscale" : ""}`}
                        />

                        <div className="w-full flex items-center justify-between px-1">
                          <span
                            className={`text-xs font-bold ${device.status === "On" ? "text-slate-700" : "text-slate-700"}`}
                          >
                            {device.status}
                          </span>

                          {/* IOS Style Toggle */}
                          <div
                            onClick={() => toggleDevice(device.id)}
                            className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${device.status === "On" ? "bg-green-500" : "bg-slate-200"}`}
                          >
                            <div
                              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${device.status === "On" ? "translate-x-4" : "translate-x-0"}`}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT PANEL (Col 10-12) - Stats */}
                <div className="col-span-12 xl:col-span-3 flex flex-col gap-6 h-full overflow-y-auto scrollbar-hide pb-4">
                  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col shrink-0">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-slate-800">
                        Power Consumption
                      </h3>
                      <span className="text-[10px] font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-wide">
                        This Month
                      </span>
                    </div>

                    <div className="flex items-end gap-2 mb-8">
                      <h1 className="text-5xl font-bold text-slate-800 tracking-tight">
                        309
                      </h1>
                      <span className="text-lg font-medium text-slate-500 mb-2">
                        kWh
                      </span>
                    </div>

                    {/* Chart Area with Y-Axis */}
                    <div className="flex gap-2">
                      {/* Bars */}
                      <div className="flex-1 flex items-end justify-between gap-3">
                        <div className="flex flex-col justify-between text-[10px] text-slate-400 font-bold h-[120px] mb-7">
                          <span>400</span>
                          <span>300</span>
                          <span>200</span>
                          <span>100</span>
                          <span>0</span>
                        </div>
                        {[40, 65, 35, 80, 55].map((h, i) => (
                          <div
                            key={i}
                            className="flex flex-col items-center gap-3 w-full h-full justify-end group cursor-pointer"
                          >
                            <div className="w-3 bg-slate-50 rounded-lg relative h-full max-h-[120px] overflow-hidden group-hover:bg-slate-100 transition-colors">
                              <div
                                className="absolute bottom-0 w-3 bg-blue-500 rounded-lg transition-all duration-500 group-hover:bg-blue-600 group-hover:shadow-lg group-hover:shadow-blue-500/20"
                                style={{ height: `${h}%` }}
                              ></div>
                            </div>
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider group-hover:text-blue-500">
                              {["jan", "feb", "mar", "apr", "may"][i]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Device Power Consumption List */}
                  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col gap-4 shrink-0">
                    <h3 className="text-lg font-bold text-slate-800">
                      Device Power Consumption
                    </h3>
                    <div className="flex flex-col gap-4">
                      {[
                        {
                          name: "Air Conditioner",
                          location: "Living Room",
                          usage: "1.2 kWh",
                        },
                        {
                          name: "Smart TV",
                          location: "Bedroom",
                          usage: "0.4 kWh",
                        },
                        {
                          name: "Refrigerator",
                          location: "Kitchen",
                          usage: "0.8 kWh",
                        },
                        {
                          name: "Washing Machine",
                          location: "Utility",
                          usage: "0.6 kWh",
                        },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                              <Icons.Zap className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-800">
                                {item.name}
                              </span>
                              <span className="text-xs text-slate-400">
                                {item.location}
                              </span>
                            </div>
                          </div>
                          <span className="font-bold text-slate-800 text-sm">
                            {item.usage}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="col-span-12 flex flex-col items-center justify-center h-full text-center">
                <div className="bg-slate-100 p-8 rounded-full mb-6 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-500/10 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>
                  {menuItems
                    .find((item) => item.name === activeTab)
                    ?.icon({
                      className:
                        "w-16 h-16 text-slate-400 group-hover:text-blue-500 transition-colors duration-300",
                    })}
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">
                  Coming Soon
                </h2>
                <p className="text-slate-500 max-w-sm">
                  The{" "}
                  <span className="font-semibold text-blue-600">
                    {activeTab}
                  </span>{" "}
                  feature is currently under development. Stay tuned for
                  updates!
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
export default Dashboard;
