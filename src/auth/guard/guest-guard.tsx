import { useCallback, useEffect, useState } from "react";
import { useRouter } from "../../hooks/useRouter";

interface Props {
  children: React.ReactNode;
}

export default function GuestGuard({ children }: Props) {
  const [checked, setChecked] = useState<boolean>(false);
  const router = useRouter();

  const check = useCallback(() => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      router.push("/");
    } else {
      setChecked(true);
    }
  }, [router]);

  useEffect(() => {
    check();
  }, []);

  if (!checked) {
    return null;
  }

  return children;
}
