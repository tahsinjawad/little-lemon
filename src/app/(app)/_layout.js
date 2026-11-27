import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { useTheme } from '../../context/ThemeContext';
import { DATABASE_NAME, initDatabase } from '../../database/menuDatabase';

export default function AppLayout() {
  const { colors } = useTheme();

  return (
    <SQLiteProvider databaseName={DATABASE_NAME} onInit={initDatabase}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="menu/[id]" />
      </Stack>
    </SQLiteProvider>
  );
}
