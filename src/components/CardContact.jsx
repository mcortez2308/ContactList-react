export const CardContact = ({contacto}) => {
    return (        
        <div className="card mb-3" style={{maxWidth: "540px"}}>
            <div className="row g-0">
                <div className="col-md-3">
                    <img src="..." className="img-fluid rounded-start" alt="..."/>
                </div>
                <div className="col-md-6">
                    <div className="card-body">
                        <h5 className="card-title">{contacto.name}</h5>
                        <p className="card-text">{contacto.address}</p>
                        <p className="card-text"><small className="text-body-secondary">{contacto.phone}</small></p>
                        <p className="card-text"><small className="text-body-secondary">{contacto.email}</small></p>
                    </div>
                </div>
                <div className="col-md-3">
                    <button>Editar</button>
                    <button>Borrar</button>
                </div>                
            </div>
        </div>
    )
}