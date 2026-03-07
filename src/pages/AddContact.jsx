import React, { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useParams, Link, useNavigate } from "react-router-dom";



export const AddContact = () => {
    const [contacto, setContacto] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const { store, dispatch } = useGlobalReducer();
    const { id } = useParams();
    const navigate = useNavigate();

    async function addContactFunction(id) {

        let routefecth = "";
        let methodaction = "";

        if (id && id > 0 && id != "") {
            routefecth = `https://playground.4geeks.com/contact/agendas/mcortez/contacts/${id}`;
            methodaction = "PUT";
        } else {
            routefecth = "https://playground.4geeks.com/contact/agendas/mcortez/contacts";
            methodaction = "POST";
        }

        try {
            const response = await fetch(routefecth, {
                method: methodaction,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contacto)
            });

            const data = await response.json();
            if (response.ok) {
                if (methodaction === "POST") {
                    alert("Contact saved successfully!");
                    setContacto({
                        name: "",
                        email: "",
                        phone: "",
                        address: ""
                    });
                } else {
                    navigate("/");
                }
            }
        } catch (error) {
            console.error("Error adding contact:", error);
        }
    }

    function findContactFunction(id) {
        const result = store.listacontactos.find((item) => item.id == id);
        if (result) { setContacto(result) };
    }

    useEffect(() => { findContactFunction(id) }, []

    );

    return (
        <div className="row justify-content-center mt-5">
            <div className="col-6">
                <input className="form-control mb-3"
                    type="text"
                    placeholder="Full Name"
                    value={contacto.name}
                    onChange={(e) => setContacto({ ...contacto, name: e.target.value })}
                />
                <input className="form-control mb-3"
                    type="email"
                    placeholder="Email"
                    value={contacto.email}
                    onChange={(e) => setContacto({ ...contacto, email: e.target.value })}
                />
                <input className="form-control mb-3"
                    type="text"
                    placeholder="Phone"
                    value={contacto.phone}
                    onChange={(e) => setContacto({ ...contacto, phone: e.target.value })}
                />
                <input className="form-control mb-3"
                    type="text"
                    placeholder="Address"
                    value={contacto.address}
                    onChange={(e) => setContacto({ ...contacto, address: e.target.value })}
                />
                <button className="btn btn-primary form-control"
                    onClick={() => { addContactFunction(contacto.id) }}>
                    Save Info
                </button>
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">Inicio</span>
                </Link>
            </div>
        </div>
    )
}