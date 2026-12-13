import { useTheme } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { Skeleton } from "@/components/ui/skeleton.component";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useGoogleAuth } from "@/hooks/use-google-auth";

interface ButtonProps {
  onPress?: () => void;
  onSuccess?: () => void;
  onBeforeSignIn?: () => boolean | Promise<boolean>;
  variant?: "default" | "dark";
}

export function GoogleButtonComponent(props: ButtonProps) {
  const { handlerSingIn, isPending } = useGoogleAuth();
  const { colors } = useTheme();
  const styles = getStyles(colors, props.variant);
  const { showAlert, AlertComponent } = useCustomAlert();

  const onGoogleSignIn = async () => {
    if (props.onBeforeSignIn) {
      const canProceed = await props.onBeforeSignIn();
      if (!canProceed) return;
    }

    await handlerSingIn(props.onSuccess, (message: string) => {
      showAlert({
        title: "Erro",
        message,
      });
    });
  };

  return (
    <TouchableOpacity
      disabled={isPending}
      onPress={props.onPress ?? onGoogleSignIn}
      style={styles.googleButton}
    >
      {isPending ? (
        <Skeleton 
          width="70%" 
          height={20} 
          borderRadius={10} 
          style={{ backgroundColor: "transparent", opacity: 0.5 }} 
        />
      ) : (
        <>
          <GoogleIconComponent />
          <Text style={styles.googleText}>Entrar com Google</Text>
        </>
      )}
      <AlertComponent />
    </TouchableOpacity>
  );
}

const getStyles = (colors: any, variant: ButtonProps["variant"] = "default") => {
  const isDark = variant === "dark";

  return StyleSheet.create({
    googleText: {
      color: colors.text,
      fontSize: 16,
    },
    googleButton: {
      backgroundColor: colors.card,
      borderRadius: isDark ? 8 : 12,
      height: 48,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
      gap: 8,
      borderWidth: 1,
      elevation: isDark ? 0 : 1,
      borderColor: colors.border,
    },
  });
};
