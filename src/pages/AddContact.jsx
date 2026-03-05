import React, { useState } from "react";

export const AddContact = () => {
	const [contacto, setContacto] = useState({
		name: "",
		email: "",
		phone: "",
		address: ""
	});
    
    async function addcontactfunction() {
        try {
            const response = await fetch("https://playground.4geeks.com/contact/agendas/mcortez/contacts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contacto)
            });
            const data = await response.json();
            if (response.ok) {
                alert("Contact added successfully!");
                setContacto({
                    name: "",
                    email: "",
                    phone: "",
                    address: ""
                });
            }              
        } catch (error) {
            console.error("Error adding contact:", error);
        }
    }   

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
                        onClick={addcontactfunction}>
                            Add Contact
                </button>
            </div>
        </div>
    )
}