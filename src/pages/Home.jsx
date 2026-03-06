import { CardContact } from "../components/CardContact.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	//const [contacts, setContacts] = useState([])

	async function getAllContacts() {
		try {
			const response = await fetch("https://playground.4geeks.com/contact/agendas/mcortez");
			const data = await response.json();
			//setContacts(data.contacts);
			dispatch({ type: "set_contacts", payload: data.contacts })

		} catch (error) {
			throw new Error("No hay contactos disponibles");
		}

	}

	useEffect(() => {
		getAllContacts();
	}, [])

	return (
		<div className="text-center mt-5">
			<div className="ml-auto">
				<Link to="/AddContact">
					<button className="btn btn-primary">Add Contact</button>
				</Link>
			</div>
			<ul>
				{
					store.listacontactos.map((contact, index) => (
						<li key={index}>
							<CardContact contacto={contact} />
						</li>

					))
				}
			</ul>
		</div>
	);
}; 