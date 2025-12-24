import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, UploadCloud, FileText, BookOpen, Zap, Map, Settings, Brain } from "lucide-react";

const navItems = [
	{ to: "/dashboard", label: "Dashboard", icon: Home },
	{ to: "/upload", label: "Upload Lecture", icon: UploadCloud },
	{ to: "/notes", label: "My Notes", icon: FileText },
	{ to: "/summaries", label: "Summaries", icon: BookOpen },
	{ to: "/quizzes", label: "Quizzes", icon: Zap },
	{ to: "/mindmaps", label: "Mind Maps", icon: Map },
	{ to: "/settings", label: "Settings", icon: Settings },
];

const Sidebar = () => {
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.removeItem('token');
		localStorage.removeItem('user');
		navigate('/');
	};

	return (
		<aside className="hidden md:flex md:flex-col w-72 bg-white shadow-md px-4 py-6">
			<div className="flex items-center gap-3 mb-5">
				<div className="w-10 h-10 rounded-lg bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white">
					<Brain size={24} />
				</div>
				<span className="font-semibold text-lg text-slate-900">LectureAI</span>
			</div>

			<nav className="flex-1">
				<ul className="space-y-1">
					{navItems.map((item) => {
						const Icon = item.icon;
						return (
							<li key={item.to}>
								<NavLink
									to={item.to}
									className={({ isActive }) =>
										`flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-50 ${isActive ? "bg-slate-100 font-medium text-slate-900" : ""
										}`
									}
								>
									<Icon size={18} className="text-indigo-500" />
									<span className="ml-1">{item.label}</span>
								</NavLink>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className="mt-6">
				<button className="w-full inline-flex items-center justify-center gap-2 bg-inear-to-r from-indigo-600 to-violet-600 text-white px-4 py-2 rounded-lg shadow">+ New Lecture</button>
				<button onClick={handleLogout} className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg">Logout</button>
			</div>
		</aside>
	);
};

export default Sidebar;

