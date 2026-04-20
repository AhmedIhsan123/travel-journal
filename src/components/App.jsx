import { useState } from "react";
import Header from "./Header.jsx";
import Entry from "./Entry.jsx";
import data from "../data.js";

export default function App() {
	const entryElements = data.map((el) => {
		return <Entry key={el.id} {...el} />;
	});

	return (
		<>
			<Header />
			<main className="container">{entryElements}</main>
		</>
	);
}
