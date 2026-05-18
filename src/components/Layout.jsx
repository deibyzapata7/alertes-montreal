import { Outlet } from 'react-router-dom';
import Entete from './Entete'; 


function Layout() {
  return (
    <>
      <Entete />
      <main>
        
        <Outlet />
      </main>
    </>
  );
}

export default Layout;