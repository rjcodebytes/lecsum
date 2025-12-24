
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, LogIn, Brain, } from "lucide-react";

const Header = () => {
	const [open, setOpen] = useState(false);

	return (
		<header className="bg-white shadow-sm">
			<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
				<Link to="/" className="flex items-center gap-3">
					<div className="w-10 h-10 rounded-lg bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white">
						<Brain size={24} />
					</div>
					<span className="font-semibold text-lg text-slate-900">LectureAI</span>
				</Link>

				<nav className="hidden md:flex items-center gap-8 text-slate-600">
					<Link to="/features" className="hover:text-slate-900">Features</Link>
					<Link to="/how" className="hover:text-slate-900">How It Works</Link>
					<Link to="/testimonials" className="hover:text-slate-900">Testimonials</Link>
				</nav>

				<div className="flex items-center gap-3">
					<div className="hidden md:flex items-center gap-3">
						<Link to="/login" className="flex items-center gap-2 px-3 py-2 rounded-md text-slate-700 hover:bg-slate-50">
							<LogIn size={16} />
							<span>Login</span>
						</Link>

						<Link to="/signup" className="inline-flex items-center gap-2 bg-linear-to-r from-indigo-500 to-violet-600 text-white px-4 py-2 rounded-lg shadow-sm">
							Get Started
						</Link>
					</div>

					<button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
						<Menu size={20} />
					</button>
				</div>
			</div>

			{/* Mobile menu */}
			{open && (
				<div className="md:hidden bg-white border-t">
					<div className="px-6 py-4 flex flex-col gap-3">
						<Link to="/features" className="py-2 text-slate-700">Features</Link>
						<Link to="/how" className="py-2 text-slate-700">How It Works</Link>
						<Link to="/testimonials" className="py-2 text-slate-700">Testimonials</Link>
						<Link to="/login" className="py-2 flex items-center gap-2 text-slate-700"><LogIn size={16}/> Login</Link>
						<Link to="/signup" className="mt-2 inline-flex items-center justify-center gap-2 bg-teal-500 text-white py-2 rounded-md">Get Started</Link>
					</div>
				</div>
			)}
		</header>
	);
};

export default Header;
