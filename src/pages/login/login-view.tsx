import { useForm, FormProvider } from "react-hook-form";
import { useAuth } from "../../auth/auth-provider";
import AuthApiService from "../../services/auth.service";
import FormInput from "../../components/form-input";
import { useToast } from "../../components/toast";
import { useRouter } from "../../hooks/useRouter";
import "./styles/style.css";

type LoginForm = { username: string; password: string };

const LoginView = () => {
  const { showToast } = useToast();
  const { login } = useAuth();
  const methods = useForm<LoginForm>({
    defaultValues: { username: "", password: "" },
  });
  const router = useRouter();

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await AuthApiService.login(data);
      login(data.username, res.data.token);
      router.push("/quotes");
    } catch {
      showToast("Invalid Username or Password", "error");
    }
  };

  return (
    <div className="auth-container">
      <div
        className="auth-left"
        style={{
          background: "#395087",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1 className="auth-title">FAZI QUOTES</h1>
      </div>

      <div
        className="auth-right"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f9f9f9",
        }}
      >
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <h2 style={{ color: "#395087", margin: 0 }}>Sign In</h2>

            <FormInput
              name="username"
              placeholder="Username"
              rules={{ required: "Username is required" }}
            />
            <FormInput
              name="password"
              type="password"
              placeholder="Password"
              rules={{ required: "Password is required" }}
            />

            <button type="submit" disabled={isSubmitting} className="auth-btn">
              {isSubmitting ? "Logging in..." : "Continue"}
            </button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default LoginView;
