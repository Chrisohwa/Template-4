"use client";
import { ReactNode } from "react";

interface AppLayoutProps {
	children: ReactNode;
	className?: string;
}

const AppLayout = ({ children, className }: AppLayoutProps) => {
	return (
		<div className={`relative ${className || ''}`}>
			{children}
		</div>
	);
};

export default AppLayout;
