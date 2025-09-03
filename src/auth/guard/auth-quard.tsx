import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useRouter } from "../../hooks/useRouter";

interface Props {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: Props) {
  const [checked, setChecked] = useState<boolean>(false);
  const router = useRouter();
  const { pathname } = useLocation();
  const check = useCallback(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
    } else {
      setChecked(true);

      if (pathname === "/") router.push("/dashboard");
    }
  }, [router, pathname]);

  useEffect(() => {
    check();
  }, []);

  if (!checked) {
    return null;
  }

  return children;
}
