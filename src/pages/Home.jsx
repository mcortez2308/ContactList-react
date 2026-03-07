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
		<div className="row justify-content-center">
			<div className="col-8 mt-5 justify-content-center">

				<div className="d-flex justify-content-end mb-5">
					<Link className="btn btn-primary" to="/AddContact">
						Add Contact
					</Link>
				</div>

				<ul className="list-unstyled">
					{
						store.listacontactos.map((contact, index) => (
							<li key={index}>
								<CardContact contacto={contact} />
							</li>

						))
					}
				</ul>
			</div>
		</div>
	);
}; 