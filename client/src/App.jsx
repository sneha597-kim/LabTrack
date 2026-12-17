import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/layout/MainLayout";
import Equipment from "./pages/Equipment";
import Borrowings from "./pages/Borrowings";
import Maintenance from "./pages/Maintenance";
import History from "./pages/History";
import Users from "./pages/Users";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="equipment" element={<Equipment />} />
                    <Route path="borrowings" element={<Borrowings />} />
                    <Route path="maintenance" element={<Maintenance />} />
                    <Route path="history" element={<History />} />
                    <Route path="users" element={<Users />} />
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;