import * as Device from "expo-device";
import {
    GoogleSignin,
    isSuccessResponse,
} from "@react-native-google-signin/google-signin";
import { useRouter } from "expo-router";

import { environment } from "@/environment/environment";

import { UserAuthOption, useLogin } from "@/hooks/use-login";

export function useGoogleAuth() {
  const router = useRouter();
  const {
    mutateAsync: login,
    isPending,
    error,
  } = useLogin(UserAuthOption.GOOGLE);

  const handlerSingIn = async (onSuccess?: Function, onError?: Function) => {
    try {
      GoogleSignin.configure({
        webClientId: environment.googleAuthWebId,
      });
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        try {
          const result = await login({
            token: response.data.idToken as string,
            device: {
              model: Device.modelName,
              os: Device.osName,
              osVersion: Device.osVersion,
            },
          });

          // Check if user needs onboarding (new Google user)
          if (result?.needsOnboarding) {
            // Redirect to difficulty selection for new Google users
            router.replace({
              pathname: "/auth/difficulty-selection",
              params: {
                name: response.data.user.name,
                email: response.data.user.email,
              },
            });
          } else {
            // Existing user, proceed normally
            if (onSuccess) {
              onSuccess();
            }
          }
        } catch (error) {
          console.log(error);
          if (onError) onError("Erro ao entrar com o Google");
        }
      }
    } catch (err) {
      console.log(err);
      if (onError) onError("Erro ao entrar com o Google");
    }
  };

  return { handlerSingIn, isPending, error };
}
