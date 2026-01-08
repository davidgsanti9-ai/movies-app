import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import "../global.css";

import {
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query';


const queryClient = new QueryClient();

export default function RootLayout() {
    return (
        <GestureHandlerRootView>

            <QueryClientProvider client={queryClient}>
                <Stack
                    screenOptions={{
                        headerShown: false
                    }}
                />
            </QueryClientProvider>

        </GestureHandlerRootView>
    );
}
