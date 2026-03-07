import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { Link } from "react-router-dom";

export const CardContact = ({contacto}) => {

    const { store, dispatch } = useGlobalReducer()

    async function deletecontact(id) {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/mcortez/contacts/${id}`, {
                method: "DELETE"
            });
            if (response.ok) {
                alert("Contact deleted successfully!");
                dispatch({ type: "DELETE_CONTACT", payload: id });
            }              
        } catch (error) {
            console.error("Error deleting contact:", error);
        }
    }

    function editcontact(contacto) {        
        dispatch({ type: "EDIT_CONTACT", payload: contacto });        
    }   

    return (        
        <div className="card mb-2" style={{maxWidth: "540px"}}>
            <div className="row g-0">
                <div className="col-md-3 d-flex align-items-center justify-content-center">
                    <img
                        src={rigoImageUrl}
                        className="img-fluid rounded-circle"
                        alt="Rigo baby"
                        style={{
                            width: "120px",
                            height: "120px",
                            objectFit: "contain",
                            border: "2px solid #dee2e6",
                            backgroundColor: "#fff"
                        }}
                    />
                </div>
                <div className="col-md-6 d-flex align-items-center">
                    <div className="card-body d-flex flex-column text-start">
                        <h5 className="card-title mb-1">{contacto.name}</h5>
                        <p className="card-text mb-1">{contacto.address}</p>
                        <p className="card-text mb-1"><small className="text-body-secondary">{contacto.phone}</small></p>
                        <p className="card-text mb-1"><small className="text-body-secondary">{contacto.email}</small></p>
                    </div>
                </div>
                <div className="col-md-3 d-flex align-items-center justify-content-center">
                    <Link to={`/AddContact/${contacto.id}`}>
						<button className="button m-3"><i class="fa-solid fa-pencil"></i></button>
					</Link>                    
                    <button onClick={() => deletecontact(contacto.id)}><i class="fa-solid fa-trash"></i></button>
                </div>                
            </div>
        </div>
    )
}