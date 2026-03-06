export const initialStore=()=>{
  return{
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    listacontactos: [],
    ocontacto:{
      name: "",      
      phone: "",
      email: "",
      address: "" 
    }
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };

    case 'set_contacts':

      return{
        ...store,
        listacontactos: action.payload
      }

    case 'add_contact':

      return{
        ...store,
        listacontactos: [...store.listacontactos, action.payload]
      }

    case 'DELETE_CONTACT':

      return{
        ...store,
        listacontactos: store.listacontactos.filter(contact => contact.id !== action.payload)
      }

    case 'EDIT_CONTACT':
      
      return{
        ...store,
        ocontacto: action.payload        
      }     

    default:
      throw Error('Unknown action.');
  }    
}
