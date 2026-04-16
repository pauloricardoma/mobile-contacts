import { LanguageProvider } from "@/context/language";
import { makeServer } from "@/mocks/server";
import '@/i18n';
import { Stack } from "expo-router";
import QueryClientContext from "../context/query-client.context";

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/assets/styles/global.css';

if (__DEV__) {
  makeServer();
}

export default function RootLayout() {

  return (
    <LanguageProvider>
      <GluestackUIProvider mode="system">
        <QueryClientContext>
          <RootNavigator />
        </QueryClientContext>
      </GluestackUIProvider>
    </LanguageProvider>
  );
};

function RootNavigator() {

  return (
    <Stack>
      <Stack.Screen name="(schools)" options={{ headerShown: false }} />
    </Stack>
  );
};
