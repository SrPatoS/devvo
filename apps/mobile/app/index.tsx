import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Animated.View
          entering={FadeIn.duration(5000)}
          style={{
            width: 100,
            height: 100,
            backgroundColor: 'tomato',
            alignSelf: 'center',
            marginTop: 100,
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}