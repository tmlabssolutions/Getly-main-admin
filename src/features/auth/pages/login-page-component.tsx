import { useState } from "react";
import {
  Paper,
  Text,
  Group,
  TextInput,
  PasswordInput,
  Button,
  Stack,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useRouter } from "next/navigation";
import { showNotification } from "@mantine/notifications";
import { signIn } from "next-auth/react";

export default function LoginPageComponent() {
  const router = useRouter();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: { email: "", password: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length < 5 ? "You must be at least 18 to register" : null,
    },
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    setLoading(true);
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/dashboard",
    });
    setLoading(false);
    console.log(res);

    if (res?.error) {
      showNotification({
        title: "Login failed",
        message: res.error,
        color: "red",
      });
    } else {
      showNotification({
        title: "Login Successful",
        message: "Session saved successfully",
        color: "green",
      });
      // Only redirect on successful login
      router.push("/dashboard");
    }
  };
  
  return (
    <Group
      className="w-[50vw] h-screen flex items-center justify-center"
      align="center"
      justify="center"
    >
      <Paper
        radius={12}
        className="w-[50%] h-[60%] bg-white rounded-[12px] flex flex-col items-center p-8 "
      >
        <Text size="xl" fw={700} mb={50} ta="center">
          Dashboard Portal
        </Text>
        <form
          onSubmit={form.onSubmit(handleSubmit)}
          className="w-full gap-5 flex flex-col"
        >
          <TextInput
            label="Email"
            placeholder="you@email.com"
            key={form.key("email")}
            {...form.getInputProps("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            key={form.key("password")}
            {...form.getInputProps("password")}
          />
          <Button type="submit" loading={loading} fullWidth>
            Login
          </Button>
        </form>
      </Paper>
    </Group>
  );
}
