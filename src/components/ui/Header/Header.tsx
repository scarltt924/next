"use client";

import Link from "next/link";
import { cn } from "@/utils";

export default function Header() {
	return (
		<header className={cn(
			"w-[200px]",
			// "h-dvh"
		)}>
			<nav>
				<div className="px-5 py-[25px] p-layout">
					<div className="flex items-center">
						<div className="border border-black w-[100px] h-[30px]"></div>
						<div className="flex ml-auto  flex-col gap-[2px]">
							<span
								className={cn("block",
									"w-4.5",
									"h-[1px]",
									"bg-white")}
							></span>
							<span
								className="block
                w-4.5
                h-[1px]
                bg-white"
							></span>
							<span
								className="block
                w-4.5
                h-[1px]
                bg-white"
							></span>
						</div>
					</div>
					<Link className="text-scarlett-wh" href="javascript:;">unit1</Link>
					<Link href="javascript:;">unit2</Link>
					<Link href="javascript:;">unit3</Link>
				</div>
			</nav>
		</header>
	);
}
