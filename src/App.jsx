import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import AppRouter from '@routes/AppRouter.jsx';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
        <AppRouter />

        <ToastContainer
            position="top-right"
            autoClose={3000}
            pauseOnHover
            theme="colored"
        />
    </>
  )
}

export default App
