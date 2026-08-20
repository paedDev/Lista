import { AuthView } from "@clerk/expo/native";
import { useSession } from "@clerk/expo";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";

export default function SignInScreen() {
  const { session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session?.status === "active") {
      router.back();
    }
  }, [session?.status, router]);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthView isDismissible={false} onHostBack={() => router.back()} />
    </>
  );
}
