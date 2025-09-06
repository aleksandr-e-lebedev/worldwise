import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useUser } from "@/contexts/UserContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  /* Global State */
  const { user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) void navigate("/", { replace: true });
  }, [user, navigate]);

  return user ? children : null;
}
