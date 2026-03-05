import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { CardContact } from "../components/CardContact.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useState, useEffect } from "react";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	//const [contacts, setContacts] = useState([])

	async function getAllContacts() {
		try {
			const response = await fetch("https://playground.4geeks.com/contact/agendas/Dayloc");
			const data = await response.json();
			//setContacts(data.contacts);
			dispatch({type:"set_contacts",payload:data.contacts})

		} catch (error) {
			throw new Error("No hay contactos disponibles");
		}

	}

	useEffect(() => {
		getAllContacts();
	}, [])

	return (
		<div className="text-center mt-5">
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