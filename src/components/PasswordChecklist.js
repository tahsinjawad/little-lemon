import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useThemedStyles } from '../context/ThemeContext';
import { getPasswordChecks } from '../utils/validation';
import { typography } from '../theme/typography';

export default function PasswordChecklist({ password }) {
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} accessibilityLabel="Password requirements">
      {getPasswordChecks(password).map((check) => (
        <View key={check.id} style={styles.row}>
          <Ionicons
            name={check.met ? 'checkmark-circle' : 'ellipse-outline'}
            size={18}
            color={check.met ? colors.success : colors.textMuted}
          />
          <Text style={[styles.text, check.met && styles.textMet]}>{check.label}</Text>
        </View>
      ))}
    </View>
  );
}

const createStyles = (colors) => ({
  container: {
    marginTop: -8,
    marginBottom: 16,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    ...typography.caption,
    color: colors.textMuted,
  },
  textMet: {
    color: colors.success,
  },
});
