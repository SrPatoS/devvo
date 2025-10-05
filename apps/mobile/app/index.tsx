import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";

export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text>Oiii</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}