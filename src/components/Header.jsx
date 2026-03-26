import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import {auth} from '../Firebase/config.js'
import {useDispatch} from 'react-redux';
import {setUser} from '../store/usersSlice.js';


function Header({pageTitle}) {

    const dispatch = useDispatch();

    function handleSignout(){
      if(confirm('You sure mate?')){
        signOut(auth).then(() => {
          dispatch(setUser(null));
          window.location.reload(); 
        }).catch((error) => {
          console.log(error);
        });

      }

    }
    return (
      <>

            <h1>{pageTitle}</h1>

            <div className="header-btns">

                    <NavLink to="/">
                      <button className="btn">
                          Books
                      </button>
                    </NavLink>

                    <NavLink to="/add-book">
                      <button className="btn">
                          Add Book +
                      </button>
                    </NavLink>

                    <button onClick={handleSignout} className="btn transparent">
                      Logout
                    </button>

               
            </div>
    
      </>
    )
  }
  
  export default Header
  