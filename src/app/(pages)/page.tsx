import { Button } from "@/components/buttons";
import { cn } from "@/utils";

export default function Home() {
	console.log(cn)
	return (
		<div className={cn(
			"text-red-500"
		)}>
			hi
			<div></div>
			<Button
				variant={"destructive"}
				className={cn(
					"text-black",
					"!text-scarlett-wh"
				)}
			>5555</Button>
			<button className="
			text-scarlett-wh
			">222</button>
		</div>
	);
}
