import { AlertButton, CustomAlert } from "@/components/ui/custom-alert.component";
import React, { useCallback, useState } from "react";

interface ShowAlertOptions {
  title: string;
  message: string;
  buttons?: AlertButton[];
}

export function useCustomAlert() {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<ShowAlertOptions>({
    title: "",
    message: "",
    buttons: [],
  });

  const showAlert = useCallback((options: ShowAlertOptions) => {
    setConfig(options);
    setVisible(true);
  }, []);

  const hideAlert = useCallback(() => {
    setVisible(false);
  }, []);

  const AlertComponent = useCallback(
    () => (
      <CustomAlert
        visible={visible}
        title={config.title}
        message={config.message}
        buttons={config.buttons}
        onClose={hideAlert}
      />
    ),
    [visible, config, hideAlert]
  );

  return {
    showAlert,
    hideAlert,
    AlertComponent,
  };
}
