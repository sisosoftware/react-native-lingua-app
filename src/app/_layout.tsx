import "../../global.css";
import { useEffect } from "react";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [familyLoaded, familyError] = useFonts([
    {
      fontFamily: "Poppins",
      fontDefinitions: [
        {
          path: require("../../assets/fonts/Poppins-Regular.ttf"),
          weight: 400,
        },
        {
          path: require("../../assets/fonts/Poppins-Medium.ttf"),
          weight: 500,
        },
        {
          path: require("../../assets/fonts/Poppins-SemiBold.ttf"),
          weight: 600,
        },
        {
          path: require("../../assets/fonts/Poppins-Bold.ttf"),
          weight: 700,
        },
      ],
    },
  ]);

  const [facesLoaded, facesError] = useFonts({
    "Poppins-Regular": require("../../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
  });

  const fontsReady = (familyLoaded || !!familyError) && (facesLoaded || !!facesError);

  useEffect(() => {
    if (fontsReady) {
      SplashScreen.hideAsync();
    }
  }, [fontsReady]);

  if (!fontsReady) {
    return null;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
