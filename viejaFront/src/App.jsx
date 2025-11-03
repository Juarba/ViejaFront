import AdminCocinaPage from "./components/admin/AdminCocinaPage";
import AdminMapPage from "./components/admin/AdminMapPage";
import StockManager from "./components/admin/StockManager";
import DetalleCaja from "./components/caja/DetalleCaja";
import ResumenCaja from "./components/caja/ResumenCaja";
import CocinaPage from "./components/cocinaPage/CocinaPage";
import CuentaCorrienteAdmin from "./components/cuantaCorriente/CuentaCorrienteAdmin";
import LoginPage from "./components/pages/LoginPage";
import MainPage from "./components/pages/MainPage";
import PresentationPage from "./components/pages/PresentationPage";
import ForgotPassword from "./components/password/ForgotPassword";
import Pedidos from "./components/pedidos/Pedidos";
import CrearProveedor from "./components/proovedores/CrearProovedor";
import EditarProveedor from "./components/proovedores/EditarProovedor";
import ProveedorComprasPage from "./components/proovedores/ProovedorComprasPage";
import ProveedoresPage from "./components/proovedores/ProovedoresPage";
import ChangePassword from "./components/password/ChangePassword";
import ComprasProveedorPage from "./components/proovedores/ComprasProovedorPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout/Layout";
import EmailVerification from "./components/emailVerification/EmailVerification";
import DeliveryPedidosPage from "./components/delivery/DeliveryPedidosPage";
import CuentaCorrienteCliente from "./components/cuantaCorriente/CuentaCorrienteCliente";


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout>
          <PresentationPage />
        </Layout>
      )
    },
    {
      path: '/login',
      element: 
      (
        <Layout>
          <LoginPage/>
        </Layout>
      )
    },
    {
      path: '/main',
      element: 
      (
        <Layout>
          <MainPage/>
        </Layout>
      )
    },
    {path: "/forgot-password",
    element: <ForgotPassword/>
      },
       {path: "/email-verification",
    element: <EmailVerification/>
      },
       {path: "/change-password",
    element: <ChangePassword/>
      },
    { path: "admin/pedidos",
      element: 
      (
        <Layout>
          <Pedidos/>
        </Layout>
      )
      },
            {
        path: "/delivery/pedidos",
        element: (
          <Layout>
            <DeliveryPedidosPage/>
          </Layout>
        )
      },
      {
      path: "/admin/mapa",
      element: (
        <Layout>
          <AdminMapPage />
        </Layout>
      )
    },
    {
      path: "/admin/caja",
      element: (
        <Layout>
          <ResumenCaja />
        </Layout>
      )
    },
    {
      path: "/proveedores",
      element: (
        <Layout>
          <ProveedoresPage />
        </Layout>
      )
    },
    
    {
      path: "/proveedores/crear",
      element: (
        <Layout>
          <CrearProveedor />
        </Layout>
      )
    },
    {
      path: "/proveedores/editar/:id",
      element: (
        <Layout>
          <EditarProveedor />
        </Layout>
      )
    },
    {
      path: "/admin/caja/detalle",
      element: (
        <Layout>
          <DetalleCaja />
        </Layout>
      )
    },
    {
      path: "/admin/compras",
      element: (
        <Layout>
          <ComprasProveedorPage />
        </Layout>
      )
    },
    {
      path: "/cuenta-corriente",
      element: (
        <Layout>
          <CuentaCorrienteCliente/>
        </Layout>
      )
    },
    {
      path: "/admin/cuenta-corriente",
      element: (
        <Layout>
          <CuentaCorrienteAdmin/>
        </Layout>
      )
    },
    {
      path: "/admin/stock",
      element: (
        <Layout>
          <StockManager />
        </Layout>
      )
    },
    {
      path:"/proveedor/detalles/:idProveedor" ,
      element: (
      <Layout>
        <ProveedorComprasPage />
      </Layout>
      )
    },
    { path: "admin/cocina",
      element: 
      (
        <Layout>
          <CocinaPage/>
        </Layout>
      )
      },
      {
      path: "admin/Admincocina",
      element: 
      (
        <Layout>
          <AdminCocinaPage/>
        </Layout>
      )
      }



  ]);

  return <RouterProvider router={router} />;
}

export default App;
