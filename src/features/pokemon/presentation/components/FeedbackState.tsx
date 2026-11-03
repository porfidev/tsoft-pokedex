import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { styles } from './FeedbackState.styles';

export type FeedbackStateProps = {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  loading?: boolean;
};

export function FeedbackState({
  title,
  message,
  actionLabel,
  onAction,
  loading,
}: FeedbackStateProps) {
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      {loading ? (
        <ActivityIndicator size="large" color="#CE4339" />
      ) : (
        <Text style={styles.symbol}>◉</Text>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onAction && actionLabel ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
