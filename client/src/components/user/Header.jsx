import React, { useEffect, useState } from "react";
import { Bell, Search } from "lucide-react";

const Header = () => {
	const [user, setUser] = useState(null);

	useEffect(() => {
		try {
			const raw = localStorage.getItem("user");
			if (raw) {
				const parsed = JSON.parse(raw);
				setUser(parsed);
				return;
			}

			// fallback: try to decode token payload if only token is stored
			const token = localStorage.getItem("token");
			if (token) {
				const payload = token.split(".")[1];
				if (payload) {
					const json = JSON.parse(decodeURIComponent(escape(window.atob(payload.replace(/-/g, "+").replace(/_/g, "/")))));
					// token in this app contains only `id`, so we only set id if present
					setUser(json || null);
				}
			}
		} catch (e) {
			// ignore parse errors
			setUser(null);
		}
	}, []);

	const getInitials = (name) => {
		if (!name) return "--";
		const parts = name.trim().split(/\s+/);
		const initials = parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0];
		return initials.toUpperCase();
	};

	return (
		<header className="bg-white shadow-md px-4 py-3 flex items-center justify-between">
			<div className="flex items-center gap-4">
				<div className="hidden md:block">
					<div className="w-full max-w-md">
						<label className="relative block">
							<span className="sr-only">Search</span>
							<span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
								<Search size={18} />
							</span>
							<input
								className="placeholder:text-slate-400 block bg-slate-50 w-full border border-slate-100 rounded-xl py-2 pl-10 pr-3 text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-300"
								placeholder="Search lectures, notes..."
								type="search"
								name="search"
							/>
						</label>
					</div>
				</div>
			</div>

			<div className="flex items-center gap-4">
				<button className="relative p-2 rounded-md text-slate-600 hover:bg-slate-50">
					<Bell size={18} />
					<span className="absolute top-0 right-0 inline-flex h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
				</button>

				<div className="flex items-center gap-3">
					<div className="w-9 h-9 rounded-full bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white">
						{user?.name ? getInitials(user.name) : "--"}
					</div>
					<div className="hidden sm:block text-sm">
						<div className="font-semibold text-slate-900">{user?.name || "Guest"}</div>
						<div className="text-xs text-slate-500">{user?.email || ""}</div>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;

