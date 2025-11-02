import {
  GoogleSignin,
  isSuccessResponse,
} from "@react-native-google-signin/google-signin";
import { Alert } from "react-native";

import { environment } from "@/environment/environment";

import { useLogin } from "@/hooks/use-login";

export function useGoogleAuth() {
  const { mutateAsync: login, isPending, error } = useLogin();

  const handlerSingIn = async (onSuccess?: Function) => {
    try {
      GoogleSignin.configure({
        webClientId: environment.googleAuthWebId,
      });
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        try {
          await login({
            token: response.data.idToken as string,
          });

          if (onSuccess) {
            onSuccess();
          }
        } catch (error) {
          Alert.alert("Erro ao entrar com o Google");
        }
      }
    } catch (err) {
      Alert.alert("Erro ao entrar com o Google");
    }
  };

  return { handlerSingIn, isPending, error };
}
